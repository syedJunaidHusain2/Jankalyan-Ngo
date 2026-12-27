import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

// In production Vercel serves everything in /api as serverless functions.
// This tiny plugin does the same during `npm run dev`, so a single command runs the whole site.
function devApi(env) {
  return {
    name: "dev-api",
    apply: "serve",
    configureServer(server) {
      Object.assign(process.env, env);
      server.middlewares.use(async (req, res, next) => {
        const match = req.url?.match(/^\/api\/([a-z-]+)(?:\?.*)?$/);
        if (!match) return next();
        try {
          const module = await server.ssrLoadModule(`/api/${match[1]}.js`);
          await module.default(req, res);
        } catch (error) {
          console.error("[dev-api]", error);
          res.statusCode = 500;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ error: "dev_api_error" }));
        }
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), devApi(env)],
  };
});
