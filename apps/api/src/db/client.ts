import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

/**
 * Koneksi Drizzle ke Neon Postgres.
 *
 * Untuk lingkungan serverless gunakan connection string ber-pooling
 * (Neon "pooled" endpoint) agar tidak membuka koneksi baru per request.
 *
 * `db` dibuat sekali dan di-export; Drizzle + Node Postgres mengelola
 * pooling lewat `pg.Pool`.
 */

export function createDb(connectionString: string) {
  const pool = new pg.Pool({ connectionString });
  const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });
  return { db, pool };
}

/**
 * Instance `db` yang sudah siap pakai.
 *
 * Saat ini membaca `DATABASE_URL` langsung saat modul di-load. Ini cocok
 * untuk development dan server Node yang hidup lama. Untuk serverless
 * (Cloudflare Workers / Vercel) yang bisa cold-start, pertimbangkan lazy
 * init per request di PR terpisah.
 */
const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error(
    "DATABASE_URL tidak terdefinisi. Salin apps/api/.env.example ke .env dan isi nilainya.",
  );
}

export const { db, pool } = createDb(url);
