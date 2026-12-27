import { del, get, put } from "@vercel/blob";
import { ConfigError } from "./http.js";

// Storage layout in the Vercel Blob store:
//   event/<time>-<random>.jpg   event photos
//   news/<time>-<random>.jpg    news photos
//   index.json                  { event: [...], news: [...] } - the "database"
//
// Why an index file? On the free plan Blob's `list` call counts against a small monthly quota
// (2,000), so we never list. Only admin actions (upload/delete) write the index; visitors read it.

export const TYPES = ["event", "news"];
const INDEX_PATH = "index.json";

function requireToken() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    throw new ConfigError("BLOB_READ_WRITE_TOKEN is not set (create a Blob store and connect it to the project).");
  }
}

export async function readIndex({ fresh = false } = {}) {
  requireToken();
  const result = await get(INDEX_PATH, { access: "public", useCache: !fresh });
  if (!result || result.statusCode !== 200) return { event: [], news: [] };
  const data = await new Response(result.stream).json();
  return { event: data.event || [], news: data.news || [] };
}

async function writeIndex(index) {
  await put(INDEX_PATH, JSON.stringify(index), {
    access: "public",
    allowOverwrite: true,
    addRandomSuffix: false,
    contentType: "application/json",
    cacheControlMaxAge: 60, // keep the public copy fresh (minimum allowed is 60s)
  });
}

const byNewest = (a, b) => b.createdAt.localeCompare(a.createdAt);
const sortItems = (type, items) =>
  [...items].sort(
    type === "news" ? (a, b) => (b.date || "").localeCompare(a.date || "") || byNewest(a, b) : byNewest,
  );

export async function listPhotos(type, options) {
  const index = await readIndex(options);
  return sortItems(type, index[type]).map((item) => ({ ...item, thumb: item.url }));
}

export async function addPhoto({ type, bytes, extension, contentType, title, date }) {
  requireToken();
  const blob = await put(`${type}/photo.${extension}`, bytes, {
    access: "public",
    addRandomSuffix: true,
    contentType,
  });
  const item = {
    id: blob.pathname,
    url: blob.url,
    title: title || "",
    date: date || "",
    createdAt: new Date().toISOString(),
  };
  const index = await readIndex({ fresh: true });
  index[type].push(item);
  await writeIndex(index);
  return { ...item, thumb: item.url };
}

export async function removePhoto(id) {
  requireToken();
  const index = await readIndex({ fresh: true });
  let found = null;
  for (const type of TYPES) {
    const match = index[type].find((item) => item.id === id);
    if (match) {
      found = match;
      index[type] = index[type].filter((item) => item.id !== id);
    }
  }
  if (!found) return false;
  await writeIndex(index); // update the list first so it never points at a missing file
  await del(found.url);
  return true;
}
