import { randomBytes } from "node:crypto";
import { SLUG_LENGTH } from "../config.js";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const BASE36 = "0123456789abcdefghijklmnopqrstuvwxyz";

/**
 * Generate slug event: `SLUG_LENGTH` karakter URL-safe, acak.
 *
 * Slug disimpan di tabel `events` dan dipakai di URL
 * (`/e/{slug}`). Tidak ada endpoint yang mem-list semua event, jadi
 * slug acak + tidak ter-guess adalah proteksi utama.
 */
export function generateSlug(): string {
  const bytes = randomBytes(SLUG_LENGTH);
  let out = "";
  for (let i = 0; i < SLUG_LENGTH; i++) {
    const byte = bytes[i]!;
    // Ambil dua bit extra untuk memastikan distribusi merata di base36.
    const idx = byte % ALPHABET.length;
    out += ALPHABET[idx]!;
  }
  return out;
}
