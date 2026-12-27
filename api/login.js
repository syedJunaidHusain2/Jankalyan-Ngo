import {
  clearFailures,
  createSessionToken,
  isLockedOut,
  passwordMatches,
  recordFailure,
  sessionCookie,
} from "./_lib/auth.js";
import { allowMethods, readJson, requireJson, sendJson, withErrors } from "./_lib/http.js";

export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["POST"]) || !requireJson(req, res)) return;

  if (isLockedOut(req)) {
    return sendJson(res, 429, { error: "too_many_attempts" });
  }

  const body = await readJson(req);
  const ok = passwordMatches(typeof body?.password === "string" ? body.password : "");

  if (!ok) {
    recordFailure(req);
    await new Promise((resolve) => setTimeout(resolve, 500)); // slow down guessing
    return sendJson(res, 401, { error: "wrong_password" });
  }

  clearFailures(req);
  sendJson(res, 200, { ok: true }, { "Set-Cookie": sessionCookie(req, createSessionToken()) });
});
