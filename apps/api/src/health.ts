import { describeRoute } from "hono-openapi";
import type { Hono } from "hono";

/**
 * Route `/health` — cek layanan hidup.
 *
 * Tidak memverifikasi database; cukup mengembalikan JSON sederhana.
 * Cek kesiapan database (`/ready`) ditambahkan nanti ketika skema sudah
 * diterapkan, agar status 200 hanya saat db benar-benar siap.
 */
export function healthRoute(app: Hono) {
  app.get(
    "/health",
    describeRoute({
      summary: "Cek layanan hidup",
      tags: ["System"],
    }),
    (c) => c.json({ ok: true }, 200),
  );
}
