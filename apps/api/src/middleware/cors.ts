import type { Context, Env, MiddlewareHandler, Next } from "hono";

/**
 * Middleware CORS yang hanya mengizinkan origin yang terdaftar di
 * `ALLOWED_ORIGIN`. Jika header `Origin` tidak ada (contoh: request dari
 * server-to-server), tidak ada response header CORS yang dikirim.
 *
 * `ALLOWED_ORIGIN` boleh berisi beberapa origin yang dipisah dengan koma.
 * Jika kosong, CORS dibuang sama sekali (untuk development, isi dengan
 * `http://localhost:5173`).
 */
export const corsMiddleware: MiddlewareHandler = async (c: Context<Env, string, {}>, next: Next) => {
  const allowed = new Set(
    (process.env.ALLOWED_ORIGIN ?? "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );

  const origin = c.req.header("Origin");
  if (origin && allowed.has(origin)) {
    c.header("Access-Control-Allow-Origin", origin);
    c.header("Access-Control-Allow-Headers", "Content-Type, X-Admin-Token, X-Participant-Token");
    c.header("Access-Control-Allow-Methods", "GET, POST, PUT, OPTIONS");
    c.header("Access-Control-Max-Age", "86400");
  }
  if (c.req.method === "OPTIONS") {
    // Preflight: balas 204 langsung, tidak perlu lanjut ke route.
    return c.body(null, 204);
  }
  // Non-CORS request atau request dengan origin yang tidak terdaftar:
  // tidak ada response header CORS, lanjut ke handler berikutnya.
  await next();
};
