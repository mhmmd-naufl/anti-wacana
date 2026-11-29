import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { openAPIRouteHandler } from "hono-openapi";
import type { Context, Hono, MiddlewareHandler, Next } from "hono";

/**
 * Setup Swagger UI untuk API anti-wacana.
 *
 * Swagger UI di-serve dari `node_modules/swagger-ui-dist` (sudah terpasang
 * sebagai dependensi transitif `hono-openapi`), bukan dari CDN — jadi
 * tidak butuh internet dan bebas masalah CSP / CORS.
 *
 * URL:
 *   /swagger            → Swagger UI (HTML)
 *   /swagger.json       → spec OpenAPI (JSON)
 *   /swagger/assets/*   → CSS/JS Swagger UI (static assets dari node_modules)
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** Cari folder swagger-ui-dist (di node_modules workspace root). */
function swaggerDistDir(): string {
  return path.resolve(__dirname, "../../../node_modules/swagger-ui-dist");
}

const SWAGGER_DIST = swaggerDistDir();

const SWAGGER_UI_HTML = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>anti-wacana API — Swagger UI</title>
  <link rel="stylesheet" href="/swagger/assets/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="/swagger/assets/swagger-ui-bundle.js"></script>
  <script src="/swagger/assets/swagger-ui-standalone-preset.js"></script>
  <script>
    window.ui = SwaggerUIBundle({
      url: "/swagger.json",
      dom_id: "#swagger-ui",
      deepLinking: true,
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
      layout: "StandaloneLayout",
    });
  </script>
</body>
</html>`;

const ASSET_CONTENT_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".map": "application/json; charset=utf-8",
};

/** CORS permissive untuk endpoint Swagger (bisa diakses dari mana saja). */
function permissiveCORS(): MiddlewareHandler {
  return async (c: Context, next: Next) => {
    c.header("Access-Control-Allow-Origin", "*");
    c.header("Access-Control-Allow-Methods", "GET, OPTIONS");
    c.header("Access-Control-Allow-Headers", "*");
    if (c.req.method === "OPTIONS") {
      return c.body(null, 204);
    }
    await next();
  };
}

export function setupSwagger(app: Hono) {
  // CORS permissive untuk /swagger & /swagger.json.
  app.use("/swagger", permissiveCORS());
  app.use("/swagger.json", permissiveCORS());

  // Spec OpenAPI.
  app.get(
    "/swagger.json",
    openAPIRouteHandler(app, {
      documentation: {
        info: {
          title: "anti-wacana API",
          description:
            "API untuk menentukan tanggal acara bersama di grup WA. " +
            "Tanpa login — peserta diidentifikasi lewat token di perangkat.",
          version: "1.0.0",
        },
        openapi: "3.1.0",
        components: {
          schemas: {
            ErrorResponse: {
              type: "object",
              properties: {
                error: {
                  type: "object",
                  properties: {
                    code: { type: "string" },
                    message: { type: "string" },
                    details: { type: "object" },
                  },
                },
              },
            },
          },
        },
        tags: [
          { name: "System", description: "Health check" },
          { name: "Events", description: "CRUD event" },
          { name: "Participants", description: "Jawaban peserta" },
          { name: "Results", description: "Hasil & heatmap" },
          { name: "Admin", description: "Tutup / tetapkan / buka lagi" },
        ],
      },
      exclude: ["/health", "/swagger.json", "/swagger"],
      excludeMethods: ["OPTIONS", "HEAD"],
    }),
  );

  // HTML Swagger UI.
  app.get("/swagger", (c) => {
    c.header("Content-Type", "text/html; charset=utf-8");
    return c.body(SWAGGER_UI_HTML);
  });

  // Static assets (CSS/JS) dari node_modules/swagger-ui-dist.
  app.get("/swagger/assets/:file", async (c) => {
    const file = c.req.param("file");
    if (!file || file.includes("..") || file.includes("/")) {
      return c.text("Not found", 404);
    }
    const filePath = path.join(SWAGGER_DIST, file);
    try {
      const content = await readFile(filePath);
      const ext = path.extname(file);
      const contentType = ASSET_CONTENT_TYPES[ext] ?? "application/octet-stream";
      c.header("Content-Type", contentType);
      c.header("Cache-Control", "public, max-age=3600");
      return c.body(content);
    } catch {
      return c.text(`Asset not found: ${file}`, 404);
    }
  });
}
