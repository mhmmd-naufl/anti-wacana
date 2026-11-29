import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { TOKEN_BYTES } from "../config.js";

/**
 * Helper token acak untuk admin & peserta.
 *
 * Token asli di-generate satu kali (saat event/participant dibuat),
 * dikembalikan ke klien, lalu disimpan di perangkat. Server menyimpan
 * hash-nya, dan membandingkan dengan `timingSafeEqual` agar tahan
 * serangan timing.
 */

/** Buat token acak base64url dari `bytes` byte entropy. */
export function generateToken(bytes: number = TOKEN_BYTES): string {
  return randomBytes(bytes).toString("base64url");
}

/** Hash token dengan SHA-256 → hex. */
export function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

/** Perbandingan timing-safe; kedua argumen harus SHA-256 hex dari token. */
export function safeEquals(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "hex");
  const bufB = Buffer.from(b, "hex");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
