import { del, get, list, put } from "@vercel/blob";
import { ConfigError } from "./http.js";

// Storage layout in Vercel Blob (100% immutable blobs — no overwritten index.json!):
//   event/<random>.jpg          event photos (listed directly via list({ prefix: "event/" }))
//   news/<random>.jpg           news photos
//   news-meta/<random>.json     immutable { id, url, photoPath, title, date, createdAt }
//
// Why immutable blobs + list()?
// Vercel Blob's public CDN caches overwritten files for >= 60s (even with useCache: false),
// which causes stale reads and lost updates. `list()` always reads strongly-consistent origin
// state, so uploads and deletes show up immediately with zero race conditions.

export const TYPES = ["event", "news"];
export const LIMITS = { event: 200, news: 100 };

function requireToken() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new ConfigError(
      "BLOB_READ_WRITE_TOKEN is not set (create a Blob store and connect it to the project).",
    );
  }
}

async function listAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, limit: 1000, cursor });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

const byNewest = (a, b) => b.createdAt.localeCompare(a.createdAt);

export async function countPhotos(type) {
  requireToken();
  const prefix = type === "news" ? "news-meta/" : "event/";
  const blobs = await listAll(prefix);
  return blobs.length;
}

export async function listPhotos(type) {
  requireToken();

  if (type === "event") {
    const blobs = await listAll("event/");
    return blobs
      .map((blob) => ({
        id: blob.pathname,
        url: blob.url,
        thumb: blob.url,
        title: "",
        date: "",
        createdAt: new Date(blob.uploadedAt).toISOString(),
      }))
      .sort(byNewest);
  }

  // News: list immutable metadata files and fetch them in parallel (each file is cached forever)
  const metaBlobs = await listAll("news-meta/");
  const items = await Promise.all(
    metaBlobs.map(async (blob) => {
      try {
        const res = await fetch(blob.url);
        if (!res.ok) return null;
        const data = await res.json();
        return {
          id: blob.pathname,
          url: data.url,
          thumb: data.url,
          title: data.title || "",
          date: data.date || "",
          createdAt: data.createdAt || new Date(blob.uploadedAt).toISOString(),
        };
      } catch {
        return null;
      }
    }),
  );

  return items
    .filter(Boolean)
    .sort((a, b) => (b.date || "").localeCompare(a.date || "") || byNewest(a, b));
}

export async function addPhoto({ type, bytes, extension, contentType, title, date }) {
  requireToken();

  const photoBlob = await put(`${type}/photo.${extension}`, bytes, {
    access: "public",
    addRandomSuffix: true,
    contentType,
  });

  const createdAt = new Date().toISOString();

  if (type === "event") {
    return {
      id: photoBlob.pathname,
      url: photoBlob.url,
      thumb: photoBlob.url,
      title: "",
      date: "",
      createdAt,
    };
  }

  const meta = {
    url: photoBlob.url,
    photoPath: photoBlob.pathname,
    title: title || "",
    date: date || "",
    createdAt,
  };

  const metaBlob = await put("news-meta/item.json", JSON.stringify(meta), {
    access: "public",
    addRandomSuffix: true,
    contentType: "application/json",
  });

  return {
    id: metaBlob.pathname,
    url: photoBlob.url,
    thumb: photoBlob.url,
    title: meta.title,
    date: meta.date,
    createdAt,
  };
}

export async function removePhoto(id) {
  requireToken();

  if (id.startsWith("news-meta/")) {
    const targets = [id];
    try {
      const result = await get(id, { access: "public" });
      if (result && result.statusCode === 200) {
        const meta = await new Response(result.stream).json();
        if (meta.photoPath) targets.push(meta.photoPath);
        else if (meta.url) targets.push(meta.url);
      }
    } catch {
      // Even if metadata read fails, still remove the metadata blob itself
    }
    await del(targets);
    return true;
  }

  if (id.startsWith("event/")) {
    await del(id);
    return true;
  }

  return false;
}
