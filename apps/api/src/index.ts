import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { corsMiddleware } from "./middleware/cors.js";
import { errorHandler } from "./middleware/error.js";
import { healthRoute } from "./health.js";

/**
 * App Hono utama.
 *
 * Ini skeleton awal untuk BE-1 (setup repo + skema + migrasi).
 * Endpoint `/health` sudah jalan. Endpoint `/events`, `/participants`,
 * `/results`, dan admin akan ditambahkan di PR BE-2 dst.
 */

const app = new Hono();

app.use("*", corsMiddleware);
errorHandler(app);

healthRoute(app);

// TODO(BE-2): stub endpoint sesuai kontrak, supaya frontend bisa mulai.
// TODO(BE-3): POST /events (slug, token admin, validasi).
// TODO(BE-4): GET /events/{slug}.

const port = Number(process.env.PORT ?? 3000);
console.log(`[api] anti-wacana API listening on :${port}`);

serve({ fetch: app.fetch, port });
