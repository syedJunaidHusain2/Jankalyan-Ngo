import { hasValidSession } from "./_lib/auth.js";
import { allowMethods, sendJson, withErrors } from "./_lib/http.js";

export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["GET"])) return;
  sendJson(res, 200, { authenticated: hasValidSession(req) }, { "Cache-Control": "no-store" });
});
