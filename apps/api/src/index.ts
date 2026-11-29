// LOAD .env FIRST — semua env var (DATABASE_URL, ALLOWED_ORIGIN, PORT, dsb.)
// harus terisi sebelum modul lain membaca process.env.
import "./env.js";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { corsMiddleware } from "./middleware/cors.js";
import { errorHandler } from "./middleware/error.js";
import { healthRoute } from "./health.js";
import { eventRoutes } from "./routes/events.js";
import { setupSwagger } from "./swagger.js";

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
eventRoutes(app);
setupSwagger(app);

const port = Number(process.env.PORT ?? 3000);
console.log(`[api] anti-wacana API listening on :${port}`);

serve({ fetch: app.fetch, port });
