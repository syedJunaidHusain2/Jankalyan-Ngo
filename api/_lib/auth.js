import crypto from "node:crypto";
import { ConfigError, parseCookies, sendJson } from "./http.js";

const COOKIE_NAME = "jk_admin";
const SESSION_SECONDS = 30 * 24 * 60 * 60; // 30 days

function sessionSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 16) {
    throw new ConfigError("SESSION_SECRET is missing or shorter than 16 characters.");
  }
  return secret;
}

function sign(payload) {
  return crypto.createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
}

function safeEqual(a, b) {
  const left = crypto.createHash("sha256").update(String(a)).digest();
  const right = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(left, right);
}

export function passwordMatches(candidate) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) throw new ConfigError("ADMIN_PASSWORD is not set.");
  return safeEqual(candidate ?? "", expected);
}

export function createSessionToken() {
  const expires = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  return `${expires}.${sign(String(expires))}`;
}

export function hasValidSession(req) {
  const token = parseCookies(req)[COOKIE_NAME];
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature) return false;
  if (!safeEqual(signature, sign(expires))) return false;
  return Number(expires) > Date.now() / 1000;
}

export function requireAdmin(req, res) {
  if (hasValidSession(req)) return true;
  sendJson(res, 401, { error: "unauthorized" });
  return false;
}

function cookie(req, value, maxAge) {
  const secure = req.headers["x-forwarded-proto"] === "https" ? "; Secure" : "";
  return `${COOKIE_NAME}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${secure}`;
}

export const sessionCookie = (req, token) => cookie(req, token, SESSION_SECONDS);
export const clearedCookie = (req) => cookie(req, "", 0);

// --- very small brute-force guard (in memory, per server instance) ---
const attempts = new Map();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_FAILURES = 8;

function clientId(req) {
  return (req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown")
    .toString()
    .split(",")[0]
    .trim();
}

export function isLockedOut(req) {
  const entry = attempts.get(clientId(req));
  if (!entry) return false;
  if (Date.now() - entry.first > WINDOW_MS) {
    attempts.delete(clientId(req));
    return false;
  }
  return entry.count >= MAX_FAILURES;
}

export function recordFailure(req) {
  const id = clientId(req);
  const entry = attempts.get(id);
  if (!entry || Date.now() - entry.first > WINDOW_MS) {
    attempts.set(id, { count: 1, first: Date.now() });
  } else {
    entry.count += 1;
  }
}

export function clearFailures(req) {
  attempts.delete(clientId(req));
}
