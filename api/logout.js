import { clearedCookie } from "./_lib/auth.js";
import { allowMethods, sendJson, withErrors } from "./_lib/http.js";

export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["POST"])) return;
  sendJson(res, 200, { ok: true }, { "Set-Cookie": clearedCookie(req) });
});
