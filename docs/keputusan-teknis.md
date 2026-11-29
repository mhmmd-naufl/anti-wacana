# Keputusan Teknis: anti-wacana

Catatan keputusan stack & arsitektur backend. Keputusan terkunci dari
Working Agreement & PRD sudah ada di dokumen acuan; di sini kita catat
hal yang baru diputuskan selama implementasi.

## 29 November 2026

### Bahasa & framework backend

| Item | Keputusan | Alasan |
| --- | --- | --- |
| Bahasa | **TypeScript** | Sesuai usulan Working Agreement; satu bahasa dengan frontend, tipe request/response bisa dibagikan. |
| Framework HTTP | **Hono** | Ringan, type-safe, jalan di Node & serverless (Cocktail, Cloudflare Workers, Vercel, dsb.). Sesuai usulan "framework HTTP ringan". |
| Server runner | **@hono/node-server** | Untuk development & Node. Kalau pindah ke serverless, ganti runner saja; kode Hono-nya tidak berubah. |
| DB layer | **Drizzle ORM + Node Postgres** | Skema type-safe, migrasi otomatis dari skema TS, dan bisa dipakai di backend sekaligus (nanti) di frontend kalau dibutuhkan. |
| Koneksi | `pg.Pool` | Node Postgres dengan pooling, sesuai usulan Neon. |
| Monorepo tooling | **npm workspaces** | `pnpm` belum terpasang di environment; `npm` sudah ada. Struktur folder sama: `apps/api`, `apps/web`. |
| Nama package root | `anti-wacana` | Sesuai nama produk. |

### Konfigurasi

Semua konstanta aturan bisnis ada di `apps/api/src/config.ts`
(`MAX_CANDIDATE_DATES`, `MAX_PARTICIPANTS`, dll.) — satu tempat, tidak
disebar ke file lain. Sesuai aturan AGENTS.md.

### Struktur repo aktual

```
/
  package.json          npm workspaces
  apps/api              backend (Hono + Drizzle + pg)
  apps/web              frontend (belum dibuat; milik Haikal)
  docs/
    keputusan-teknis.md
  README.md             update menyusul saat frontend sudah ada
```

### Backend skeleton

- `GET /health` → `{ "ok": true }`
- `POST /api/v1/events` (TODO: BE-3)
- `GET /api/v1/events/{slug}` (TODO: BE-4)
- `POST /api/v1/events/{slug}/participants` (TODO: BE-5)
- `GET /api/v1/events/{slug}/participants/me` (TODO: BE-6)
- `PUT /api/v1/events/{slug}/participants/me` (TODO: BE-6)
- `GET /api/v1/events/{slug}/results` (TODO: BE-7)
- `POST /api/v1/events/{slug}/close` (TODO: BE-9)
- `POST /api/v1/events/{slug}/reopen` (TODO: BE-9)
- `POST /api/v1/events/{slug}/finalize` (TODO: BE-9)

## Struktur backend (`apps/api/src`)

| Path | Isi |
| --- | --- |
| `index.ts` | App Hono, mount middleware & route, `serve()` |
| `health.ts` | `GET /health` (tanpa DB) |
| `config.ts` | Konstanta aturan bisnis terpusat |
| `db/schema.ts` | Skema Drizzle (4 tabel + 2 enum) |
| `db/client.ts` | Proxy `db` & `pool` (lazy init, cold-start friendly) |
| `middleware/cors.ts` | CORS dari `ALLOWED_ORIGIN` |
| `middleware/error.ts` | `ApiError` + global error handler (format kontrak) |
| `types/api.ts` | Tipe request/response sesuai kontrak |
| `types/error.ts` | Kode error API |
| `utils/token.ts` | Generate, hash, perbandingan timing-safe |
| `utils/slug.ts` | Generate slug acak 10 karakter |
