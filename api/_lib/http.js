// Small helpers shared by all /api functions.
// Written against plain Node (req, res) so the same code runs on Vercel and in `npm run dev`.

export class ConfigError extends Error {}

export function sendJson(res, status, data, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  for (const [key, value] of Object.entries(headers)) res.setHeader(key, value);
  res.end(JSON.stringify(data));
}

export async function readJson(req) {
  let body = req.body;
  if (body === undefined) {
    const chunks = [];
    for await (const chunk of req) chunks.push(chunk);
    body = Buffer.concat(chunks).toString("utf8");
  }
  if (Buffer.isBuffer(body)) body = body.toString("utf8");
  if (typeof body === "string") {
    if (!body) return {};
    try {
      return JSON.parse(body);
    } catch {
      return null;
    }
  }
  return body && typeof body === "object" ? body : {};
}

// Reads a raw request body (e.g. a photo). Returns null if it is larger than maxBytes.
export async function readBuffer(req, maxBytes) {
  if (req.body !== undefined && req.body !== null) {
    const body = Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.body);
    return body.length > maxBytes ? null : body;
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > maxBytes) return null;
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

export function getQuery(req) {
  return new URL(req.url, "http://localhost").searchParams;
}

export function parseCookies(req) {
  const out = {};
  for (const part of (req.headers.cookie || "").split(";")) {
    const index = part.indexOf("=");
    if (index === -1) continue;
    out[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return out;
}

export function allowMethods(req, res, methods) {
  if (methods.includes(req.method)) return true;
  res.setHeader("Allow", methods.join(", "));
  sendJson(res, 405, { error: "method_not_allowed" });
  return false;
}

// State-changing requests must be JSON. A cross-site <form> cannot send this content type,
// which (together with SameSite=Strict cookies) blocks CSRF.
export function requireJson(req, res) {
  if ((req.headers["content-type"] || "").includes("application/json")) return true;
  sendJson(res, 415, { error: "json_required" });
  return false;
}

export function withErrors(handler) {
  return async (req, res) => {
    try {
      await handler(req, res);
    } catch (error) {
      console.error("[api]", error);
      if (error instanceof ConfigError) {
        sendJson(res, 500, { error: "server_not_configured", detail: error.message });
      } else {
        sendJson(res, 500, { error: "server_error" });
      }
    }
  };
}
