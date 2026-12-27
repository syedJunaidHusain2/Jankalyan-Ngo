// Tiny client for our /api/* routes (see /api in the project root).

export class ApiError extends Error {
  constructor(status, code) {
    super(code || `HTTP ${status}`);
    this.status = status;
    this.code = code;
  }
}

async function request(path, { method = "GET", body } = {}) {
  const response = await fetch(path, {
    method,
    credentials: "same-origin",
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    // non-JSON response (e.g. the API isn't running)
  }
  if (!response.ok) throw new ApiError(response.status, data?.error);
  return data;
}

export const getSession = () => request("/api/session");
export const login = (password) => request("/api/login", { method: "POST", body: { password } });
export const logout = () => request("/api/logout", { method: "POST" });

// type: "event" | "news"
export async function fetchGallery(type, { fresh = false } = {}) {
  const data = await request(`/api/gallery?type=${type}${fresh ? "&fresh=1" : ""}`);
  return data.items;
}

export const deletePhoto = (id) => request("/api/delete", { method: "POST", body: { id } });

// Upload one already-compressed photo (sent to our /api/upload, which stores it in Vercel Blob).
export async function uploadPhoto(type, blob, { title, date } = {}) {
  const query = new URLSearchParams({ type });
  if (type === "news") {
    query.set("title", title);
    query.set("date", date);
  }
  const response = await fetch(`/api/upload?${query}`, {
    method: "POST",
    credentials: "same-origin",
    headers: { "Content-Type": "application/octet-stream", "X-JK-Admin": "1" },
    body: blob,
  });
  let data = null;
  try {
    data = await response.json();
  } catch {
    // ignore
  }
  if (!response.ok) throw new ApiError(response.status, data?.error || "upload_failed");
  return data.item;
}
