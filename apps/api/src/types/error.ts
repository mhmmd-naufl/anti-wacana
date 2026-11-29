/**
 * Tipe kode error API. Daftar lengkap & status HTTP-nya ada di dokumen
 * "Data Model & API Contract Event Bukber Coordinator.md", bagian 6.
 */

export type ApiErrorCode =
  | "VALIDATION_ERROR"
  | "DATE_NOT_ALLOWED"
  | "DATE_RANGE_TOO_LARGE"
  | "UNAUTHORIZED"
  | "EVENT_NOT_FOUND"
  | "EVENT_CLOSED"
  | "EVENT_FULL"
  | "NAME_TAKEN"
  | "RATE_LIMITED"
  | "INTERNAL_ERROR";

export interface ApiErrorBody {
  code: ApiErrorCode;
  message: string;
  details?: Record<string, unknown>;
}

/** Membina body error standar sesuai kontrak. */
export function apiError(
  code: ApiErrorCode,
  message: string,
  details?: Record<string, unknown>,
): ApiErrorBody {
  return { code, message, details: details ?? {} };
}
