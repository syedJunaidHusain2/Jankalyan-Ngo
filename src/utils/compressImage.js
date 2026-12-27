// Automatically optimizes large phone/camera photos (3–15 MB) down to ~100–200 KB
// BEFORE uploading to Vercel Blob, using WebP (with JPEG fallback) and adaptive quality.

const TARGET_BYTES = 200 * 1024; // aim for <= 200 KB per photo
const HARD_MAX_BYTES = 550 * 1024; // must stay under server's 600 KB limit

function encodeCanvas(canvas, mimeType, quality) {
  return new Promise((resolve) => canvas.toBlob(resolve, mimeType, quality));
}

function drawResized(bitmap, maxSize) {
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas;
}

export async function compressImage(file, { maxSize = 1280 } = {}) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file); // respects EXIF orientation
  } catch {
    if (file.size <= HARD_MAX_BYTES) return file;
    throw new Error("unreadable_image");
  }

  try {
    const canvas = drawResized(bitmap, maxSize);

    // Prefer WebP (25–35% smaller than JPEG), fall back to JPEG if unsupported
    let mime = "image/webp";
    let blob = await encodeCanvas(canvas, mime, 0.8);
    if (!blob || blob.type !== "image/webp") {
      mime = "image/jpeg";
      blob = await encodeCanvas(canvas, mime, 0.8);
    }

    // Step down quality gently until <= 200 KB
    for (const q of [0.68, 0.56]) {
      if (blob && blob.size <= TARGET_BYTES) break;
      const next = await encodeCanvas(canvas, mime, q);
      if (next) blob = next;
    }

    // Extra safety pass for very detailed/noisy images so we stay well under server limit
    if (blob && blob.size > HARD_MAX_BYTES) {
      const smallerCanvas = drawResized(bitmap, 960);
      const smaller = await encodeCanvas(smallerCanvas, mime, 0.62);
      if (smaller) blob = smaller;
    }

    if (!blob) throw new Error("compress_failed");
    return blob;
  } finally {
    bitmap.close?.();
  }
}
