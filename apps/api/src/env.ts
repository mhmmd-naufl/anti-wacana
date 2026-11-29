import { config } from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Load .env SEBELUM modul lain di-import.
 *
 * `config()` dipanggil saat modul ini di-eval (top-level), jadi:
 *   - Cari apps/api/.env (relatif dari file ini: src/env.ts → ../.env).
 *   - Cari CWD/.env (fallback untuk `npm run db:migrate` dsb.).
 *
 * File ini di-import di baris PERTAMA index.ts, supaya semua env var
 * sudah terisi sebelum modul lain (db/client, middleware/cors, dll.)
 * membaca process.env.
 */
const __dirname = path.dirname(fileURLToPath(import.meta.url));
config({ path: path.resolve(__dirname, "../.env") });
config({ path: path.resolve(process.cwd(), ".env") });

export {};
