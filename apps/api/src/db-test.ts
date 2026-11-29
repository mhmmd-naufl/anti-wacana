// Script test koneksi DB (sekali pakai, jalankan: npx tsx src/db-test.ts)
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
  console.log("Tabel di schema public:");
  for (const row of tables.rows) console.log(" -", row.table_name);

  process.exit(0);
} catch (err) {
  console.error("DB FAIL:", (err as Error).message);
  process.exit(1);
} finally {
  await pool.end();
}
