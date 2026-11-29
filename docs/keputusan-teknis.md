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

### Endpoint yang sudah berjalan

- `GET /health` → `{ "ok": true }`

### Endpoint yang masih TODO (lihat roadmap BE)

- BE-2: stub semua endpoint dengan contoh response dari kontrak.
- BE-3: `POST /events` (slug, token admin, validasi, rate limit).
- BE-4: `GET /events/{slug}`.
- BE-5: `POST /events/{slug}/participants`.
- BE-6: `GET` & `PUT /events/{slug}/participants/me`.
- BE-7: `GET /events/{slug}/results` (logika tanggal terbaik).
- BE-8: mode sembunyi di results (penyaringan server).
- BE-9: `close`, `reopen`, `finalize` (admin).
- BE-10: rate limiting, CORS, format error konsisten (sudah mulai:
  middleware CORS + errorHandler ada, rate limit per IP belum).
- BE-11: OG preview.
- BE-12: job harian hapus event kadaluarsa.
