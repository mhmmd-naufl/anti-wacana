import type { Context, Hono } from "hono";
import { apiError, type ApiErrorCode } from "../types/error.js";
import type { ApiErrorResponse } from "../types/api.js";

/**
 * Error API standar anti-wacana, sesuai format kontrak:
 *
 *   { "error": { "code": "EVENT_CLOSED", "message": "...", "details": {} } }
 *
 * `status` mengikuti tabel kode error di kontrak (HTTP 400/401/404/409/429/500).
 */
export class ApiError extends Error {
  readonly status: number;
  readonly code: ApiErrorCode;
  readonly details: Record<string, unknown>;

  constructor(status: number, code: ApiErrorCode, message: string, details?: Record<string, unknown>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details ?? {};
  }
}

/**
 * Error handler global untuk seluruh route.
 *
 * - `ApiError`    → pakai status & code & details-nya.
 * - Error lain   → 500 INTERNAL_ERROR (log ke console).
 *
 * Format response error selalu JSON: `{ error: { code, message, details } }`.
 */
export function errorHandler(app: Hono) {
  app.onError((err: Error, c: Context) => {
    if (err instanceof ApiError) {
      const body: ApiErrorResponse = {
        error: apiError(err.code, err.message, err.details),
      };
      return c.json(body, err.status as 200 | 201 | 400 | 401 | 403 | 404 | 409 | 429 | 500);
    }
    console.error("Uncaught error:", err);
    const body: ApiErrorResponse = {
      error: { code: "INTERNAL_ERROR", message: "Ada masalah di server" },
    };
    return c.json(body, 500);
  });
}
