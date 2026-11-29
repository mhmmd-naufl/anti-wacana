import { openAPIRouteHandler } from "hono-openapi";
import type { Hono } from "hono";

/**
 * Setup Swagger UI untuk API anti-wacana.
 *
 * - `/swagger.json` → spec OpenAPI (JSON).
 * - `/swagger`      → Swagger UI (HTML yang load spec dari /swagger.json).
 *
 * Dua-duanya di-hide dari dokumentasi (tidak perlu didokumentasikan
 * di dokumentasi sendiri).
 */

const SWAGGER_UI_HTML = `
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="utf-8" />
  <title>anti-wacana API — Swagger UI</title>
  <style>
    html { box-sizing: border-box; overflow: scroll; }
    body { margin: 0; padding: 0; }
    #swagger-ui_container { max-width: 100%; }
    .swagger-ui .info { margin-bottom: 24px; }
  </style>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui.css" />
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5.17.14/swagger-ui-bundle.js"></script>
  <script>
    const ui = window.ui = SwaggerUIBundle({
      url: "/swagger.json",
      dom_id: "#swagger-ui",
      deepLinking: true,
      presets: [SwaggerUIBundle.presets.apis, SwaggerUIStandalonePreset],
      layout: "StandaloneLayout",
    });
  </script>
</body>
</html>`;

export function setupSwagger(app: Hono) {
  // Handler yang generate spec OpenAPI dari semua route yang terdaftar.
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

  // Swagger UI HTML.
  app.get("/swagger", (c) => {
    c.header("Content-Type", "text/html; charset=utf-8");
    return c.body(SWAGGER_UI_HTML);
  });
}
