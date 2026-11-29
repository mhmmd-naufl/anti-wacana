import { randomBytes } from "node:crypto";
import { SLUG_LENGTH } from "../config.js";

/**
 * Karakter URL-safe yang bisa muncul di slug: A-Z a-z 0-9.
 * Tidak pakai underscore, dash, atau karakter special karena slug
 * dipakai langsung di URL dan harus mudah dibaca & diketik ulang.
 */
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

/**
 * Generate slug event: `SLUG_LENGTH` karakter acak dari `ALPHABET`.
 *
 * Slug disimpan di tabel `events` dan dipakai di URL (`/e/{slug}`).
 * Tidak ada endpoint yang mem-list semua event, jadi slug acak +
 * tidak ter-guess adalah proteksi utama.
 */
export function generateSlug(): string {
  const bytes = randomBytes(SLUG_LENGTH);
  let out = "";
  for (let i = 0; i < SLUG_LENGTH; i++) {
    const byte = bytes[i]!;
    const idx = byte % ALPHABET.length;
    out += ALPHABET[idx]!;
  }
  return out;
}
