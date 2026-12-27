import { requireAdmin } from "./_lib/auth.js";
import { removePhoto } from "./_lib/store.js";
import { allowMethods, readJson, requireJson, sendJson, withErrors } from "./_lib/http.js";

// POST /api/delete  { id: "<photo id from the gallery list>" }   (admin only)
export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["POST"]) || !requireJson(req, res)) return;
  if (!requireAdmin(req, res)) return;

  const body = (await readJson(req)) || {};
  const id = typeof body.id === "string" ? body.id : "";
  if (!id || id.length > 300 || !/^[\w\-./]+$/.test(id)) {
    return sendJson(res, 400, { error: "invalid_id" });
  }

  await removePhoto(id);
  sendJson(res, 200, { ok: true }, { "Cache-Control": "no-store" });
});
