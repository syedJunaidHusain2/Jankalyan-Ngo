// Shrinks a phone photo (often 3-8 MB) to ~150-300 KB before uploading.
// This keeps the free storage going much further and makes uploads fast on mobile data.
export async function compressImage(file, { maxSize = 1400, quality = 0.8 } = {}) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file); // respects the photo's EXIF rotation
  } catch {
    if (file.size <= 9 * 1024 * 1024) return file; // can't decode here: upload as-is if small enough
    throw new Error("unreadable_image");
  }

  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff"; // JPEG has no transparency
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close?.();

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
  if (!blob) throw new Error("compress_failed");
  return blob;
}
