// Script test koneksi DB + cek isi tabel (sekali pakai)
// Jalankan: npx tsx src/db-test.ts
import "./env.js";
import { pool } from "./db/client.js";

try {
  const r = await pool.query("SELECT 1 as ok");
  console.log("DB OK:", r.rows);
  const version = await pool.query("SELECT version()");
  console.log("Postgres version:", version.rows[0].version.slice(0, 40) + "...");

  const tables = await pool.query(
    "SELECT table_name FROM information_schema.tables WHERE table_schema='public' ORDER BY table_name",
  );
  console.log("\nTabel di schema public:");
  for (const row of tables.rows) console.log(" -", row.table_name);

  console.log("\nJumlah baris per tabel:");
  for (const row of tables.rows) {
    const cnt = await pool.query(
      `SELECT COUNT(*)::int AS n FROM public."${row.table_name}"`,
    );
    console.log(" -", row.table_name, "=", cnt.rows[0].n, "baris");
  }

  process.exit(0);
} catch (err) {
  console.error("DB FAIL:", (err as Error).message);
  process.exit(1);
} finally {
  await pool.end();
}
