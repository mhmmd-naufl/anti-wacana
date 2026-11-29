/**
 * Ekspor agregat modul database:
 * - `db` instance Drizzle (Node Postgres).
 * - `schema` semua tabel dan tipe relasional.
 */
export { db, pool, createDb } from "./client.js";
export * as schema from "./schema.js";
