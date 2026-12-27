import { hasValidSession } from "./_lib/auth.js";
import { listPhotos, TYPES } from "./_lib/store.js";
import { allowMethods, getQuery, sendJson, withErrors } from "./_lib/http.js";

// GET /api/gallery?type=event|news
// Public. Cached on Vercel's CDN for 5 minutes (keeps free-plan Blob usage tiny).
// The admin page adds &fresh=1 (only honoured for a logged-in admin) to skip the cache.
export default withErrors(async (req, res) => {
  if (!allowMethods(req, res, ["GET"])) return;

  const query = getQuery(req);
  const type = query.get("type");
  if (!TYPES.includes(type)) {
    return sendJson(res, 400, { error: "invalid_type" });
  }

  const fresh = query.get("fresh") === "1" && hasValidSession(req);
  const items = await listPhotos(type, { fresh });

  sendJson(res, 200, { items }, {
    "Cache-Control": fresh
      ? "no-store"
      : "public, max-age=0, s-maxage=300, stale-while-revalidate=3600",
  });
});
