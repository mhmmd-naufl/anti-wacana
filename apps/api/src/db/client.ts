import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema.js";

type Db = NodePgDatabase<typeof schema>;

/**
 * Instance `db` dan `pool` anti-wacana.
 *
 * Koneksi dibuat secara lazy — pool tidak di-instantiate sampai ada query
 * pertama. Ini mendukung cold-start (mis. Neon scale-to-zero) dan serverless.
 * Jika `DATABASE_URL` tidak terdefinisi, error baru muncul saat pool dibuat,
 * bukan saat modul di-load — supaya proses Node tetap bisa start untuk route
 * yang tidak butuh DB (mis. `/health`).
 */

let _db: Db | null = null;
let _pool: pg.Pool | null = null;

function getDb(): Db {
  if (!_db) {
    const url = process.env.DATABASE_URL;
    if (!url) {
      throw new Error(
        "DATABASE_URL tidak terdefinisi. Salin apps/api/.env.example ke .env dan isi nilainya.",
      );
    }
    _pool = new pg.Pool({
      connectionString: url,
      max: 10,
      idleTimeoutMillis: 30_000,
    });
    _db = drizzle(_pool, { schema });
  }
  return _db;
}

/** Proxy `db` — akses transparan, tapi tidak crash saat modul di-load. */
export const db: Db = new Proxy({} as Db, {
  get(_target, prop: string | symbol) {
    return (getDb() as unknown as Record<string | symbol, unknown>)[prop];
  },
});

/** Proxy `pool` — untuk operasi lifecycle (end, checkIn, dsb.). */
export const pool: pg.Pool = new Proxy({} as pg.Pool, {
  get(_target, prop: string | symbol) {
    const inst = getDb();
    // Access pool through the same proxy mechanism
    return (inst as unknown as Record<string | symbol, unknown>)[prop];
  },
});

/**
 * Buat instance `db` & `pool` secara eksplisit (untuk testing / custom pool).
 * Tidak menggunakan proxy; langsung return object yang sudah ready.
 */
export function createDb(connectionString: string) {
  const pool = new pg.Pool({
    connectionString,
    max: 10,
    idleTimeoutMillis: 30_000,
  });
  const db: Db = drizzle(pool, { schema });
  return { db, pool };
}
