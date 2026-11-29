import { defineConfig } from "drizzle-kit";

/**
 * Konfigurasi drizzle-kit untuk generate & migrate skema database.
 *
 * `dbCredentials.url` diisi dari env saat `db:generate` / `db:migrate` dijalankan.
 * Untuk generate tanpa database (hanya membuat file migrasi SQL), URL tidak
 * diperlukan; untuk migrate, isi DATABASE_URL pada apps/api/.env.
 */
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
  strict: true,
});
