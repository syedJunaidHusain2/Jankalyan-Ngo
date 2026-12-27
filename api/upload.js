import { requireAdmin } from "./_lib/auth.js";
import { addPhoto, countPhotos, LIMITS, TYPES } from "./_lib/store.js";
import { allowMethods, getQuery, readBuffer, sendJson, withErrors } from "./_lib/http.js";

const MAX_BYTES = 600 * 1024; // Browser auto-optimizes photos to ~100–200 KB; 600 KB hard ceiling protects Blob storage

// Look at the first bytes so we only ever store real images.
function sniffImage(bytes) {
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { extension: "jpg", contentType: "image/jpeg" };
  }
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { extension: "png", contentType: "image/png" };
  }
  if (bytes.subarray(0, 4).toString() === "RIFF" && bytes.subarray(8, 12).toString() === "WEBP") {
    return { extension: "webp", contentType: "image/webp" };
  }
  return null;
}

// POST /api/upload?type=event|news[&title=...&date=YYYY-MM-DD]   body: the (already compressed) image
export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["POST"])) return;
  if (req.headers["x-jk-admin"] !== "1") return sendJson(res, 400, { error: "bad_request" }); // forces a CORS preflight
  if (!requireAdmin(req, res)) return;

  const query = getQuery(req);
  const type = query.get("type");
  if (!TYPES.includes(type)) return sendJson(res, 400, { error: "invalid_type" });

  let title = "";
  let date = "";
  if (type === "news") {
    title = (query.get("title") || "").trim();
    date = query.get("date") || "";
    if (!title || title.length > 200) return sendJson(res, 400, { error: "invalid_title" });
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return sendJson(res, 400, { error: "invalid_date" });
  }

  const currentCount = await countPhotos(type);
  if (currentCount >= LIMITS[type]) {
    return sendJson(res, 409, { error: "limit_reached", limit: LIMITS[type] });
  }

  const bytes = await readBuffer(req, MAX_BYTES);
  if (!bytes) return sendJson(res, 413, { error: "too_large" });
  const image = sniffImage(bytes);
  if (!image) return sendJson(res, 415, { error: "not_an_image" });

  const item = await addPhoto({ type, bytes, title, date, ...image });
  sendJson(res, 200, { item }, { "Cache-Control": "no-store" });
});
