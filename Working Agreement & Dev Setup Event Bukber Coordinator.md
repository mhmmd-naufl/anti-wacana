# Working Agreement & Dev Setup: Event / Bukber Coordinator

Nov 29, 2026 · @Muhammad Naufal Aulia

Dokumen ini mengatur cara kerja berdua supaya backend dan frontend berjalan paralel tanpa saling menunggu. Isinya sebagian besar usulan; hal yang terkunci ditandai jelas, dan yang belum diputuskan ada di bagian terakhir.

## 1. Prinsip

- **Kontrak dulu.** Perubahan perilaku API ditulis di Data Model & API Contract sebelum kode berubah.
- **PR kecil dan sering.** Satu PR satu hal, supaya mudah direview dan tidak saling menimpa.
- **Keputusan ditulis.** Apa pun yang diputuskan lewat chat dicatat di Decision Log di Notion, lengkap dengan alasan.
- **Scope dikunci.** Fitur di luar daftar Must tidak masuk sebelum semua Must selesai.

## 2. Tech stack

| Layer | Keputusan | Status |
| --- | --- | --- |
| Database | Neon (Postgres) | Terkunci |
| Workspace | Notion (progres, acuan, task board) | Terkunci |
| Backend: bahasa dan framework | Usulan: TypeScript dengan framework HTTP ringan, supaya satu bahasa dengan frontend dan tipe request/response bisa dibagikan. Naufal memutuskan. | Terbuka |
| Frontend: framework | Ditentukan Haikal; memengaruhi cara OG preview dibuat | Terbuka |
| Hosting backend dan frontend | Ditentukan setelah bahasa backend dan framework frontend jelas | Terbuka |
| Repo | Usulan: GitHub, satu repo | Usulan |

## 3. Struktur repo (usulan: monorepo)

```
/
  apps/api        backend
  apps/web        frontend
  docs/           api-contract.md, keputusan-teknis.md
  README.md       cara menjalankan, link ke Notion
```

Alasan: satu PR bisa memuat perubahan kontrak sekaligus implementasinya, dan contoh response di `docs/` langsung dipakai frontend sebagai mock. Alternatif dua repo terpisah boleh dipilih jika framework membuat monorepo merepotkan; konsekuensinya kontrak harus disalin atau dijadikan paket bersama.

Kontrak versi final hidup di repo, bukan di Notion. Notion hanya menyimpan link ke berkas itu.

## 4. Alur Git

- Branch `main` selalu bisa dideploy dan hanya diubah lewat PR.
- Branch kerja: `feat/<singkat>`, `fix/<singkat>`, `docs/<singkat>`.
- Setiap PR direview oleh orang satunya sebelum merge; target review maksimal 48 jam.
- Merge dengan squash supaya riwayat `main` rapi.
- Pesan commit singkat dengan awalan jenis perubahan: `feat:`, `fix:`, `docs:`, `chore:`.
- Perubahan yang menyentuh kontrak API harus menandai Haikal sebagai reviewer wajib.

## 5. Konvensi penamaan

| Hal | Konvensi |
| --- | --- |
| Field JSON | `camelCase` |
| Tabel dan kolom database | `snake_case`, tabel jamak |
| Tanggal | `YYYY-MM-DD` |
| Timestamp | ISO 8601 UTC |
| Path API | huruf kecil, jamak, di bawah `/api/v1` |
| Kode error | `UPPER_SNAKE_CASE` |
| Nama berkas | `kebab-case` untuk dokumen, mengikuti konvensi framework untuk kode |

## 6. Environment dan konfigurasi

| Variabel | Dipakai oleh | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | Backend | Connection string Neon; gunakan yang berpooling untuk lingkungan serverless |
| `ALLOWED_ORIGIN` | Backend | Origin frontend untuk CORS |
| `APP_BASE_URL` | Backend | Dipakai membuat link event dan OG preview |
| `API_BASE_URL` | Frontend | Alamat API; nama persisnya mengikuti aturan framework |

Aturan: berkas `.env` tidak pernah di-commit; setiap repo wajib punya `.env.example` yang selalu diperbarui. Gunakan branch Neon terpisah untuk development dan production; paket gratis Neon mengizinkan 10 branch per project ([Neon plans](https://neon.com/docs/introduction/limits)).

## 7. Alur mengubah kontrak API

1. Pihak yang butuh perubahan membuat PR yang hanya mengubah berkas kontrak, dengan alasan singkat.
2. Pihak satunya mereview dan menyetujui.
3. Setelah merge, backend menyesuaikan implementasi dan frontend menyesuaikan pemakaian, masing-masing dalam PR sendiri.
4. Perubahan yang merusak (menghapus atau mengubah arti field) diberi tanda di Decision Log.

Selama backend belum selesai, backend menyediakan endpoint stub yang mengembalikan contoh response dari kontrak, supaya frontend tidak menunggu.

## 8. Definition of Done

Sebuah task dianggap selesai jika:

- [ ] Perilakunya sesuai kriteria penerimaan di user story
- [ ] Sesuai kontrak API (tidak ada field tambahan atau berbeda)
- [ ] Kondisi error dan kosong sudah ditangani
- [ ] PR sudah direview dan di-merge ke `main`
- [ ] Untuk frontend: sudah dicoba di HP sungguhan, bukan hanya emulator
- [ ] Status di Task Board diperbarui

## 9. Komunikasi dan ritme

- **Grup chat berdua** untuk koordinasi cepat; keputusan penting dipindahkan ke Decision Log di Notion.
- **Sync mingguan 30 menit** (hari dan jam disepakati bersama): apa yang selesai, apa yang menghambat, rencana minggu depan.
- **Hambatan dikabari maksimal 24 jam** setelah ketahuan, bukan menunggu sync berikutnya.
- **Task Board di Notion** adalah sumber kebenaran status; properti minimal: Owner, Minggu, Ukuran, Status.

## 10. Yang perlu diputuskan bersama

| Keputusan | Siapa | Dibutuhkan sebelum |
| --- | --- | --- |
| Bahasa dan framework backend | Naufal | Minggu 1 selesai |
| Framework frontend | Haikal | Minggu 1 selesai |
| Monorepo atau dua repo | Berdua | Pembuatan repo |
| Platform hosting | Berdua | Deploy pertama (minggu 2) |
| Nama produk dan domain | Berdua | Beta (sekitar 10 Januari 2027) |
| Hari dan jam sync mingguan | Berdua | Minggu 1 |
