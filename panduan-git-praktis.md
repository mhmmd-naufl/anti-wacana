# Panduan Git Praktis untuk anti-wacana

Panduan ini untuk Naufal dan Haikal — berdua, pertama kali pakai alur PR. Tujuan: kerja paralel tanpa bentrok.

## Prinsip utama

- `main` = kode yang selalu sehat dan bisa deploy. Tidak pernah langsung di-commit.
- Branch kerja = percobaan sementara. Dihapus setelah merge. Tidak menumpuk.
- Satu branch = satu hal kecil.
- Semua masuk ke `main` lewat Pull Request, squash merge.

## Istilah yang harus kalian pakai konsisten

| Istilah | Arti praktis |
| --- | --- |
| `main` | Cabang utama. Selalu bisa jalan. |
| Branch kerja | Cabang sementara tempat kamu mengerjakan satu hal. Contoh: `feat/event-endpoint` |
| PR (Pull Request) | Permintaan "satuin branch saya ke main, tolong review dulu". Dibuat di GitHub. |
| Squash merge | Gabungkan semua commit di branch jadi satu commit di `main`. Riwayat rapi. |
| Conflict | Dua orang mengubah baris yang sama. Jarang terjadi kalau PR kecil. |
| Rebase / pull | Mengambil perubahan terbaru dari `main` ke branch-mu, supaya kamu kerja di atas yang terkini. |

## Skenario nyata: Naufal (backend) + Haikal (frontend) barengan

Konteks: minggu ke-2 roadmap. Backend dan frontend jalan paralel, tidak saling menunggu.

### Setup awal (satu kali saja)

```bash
# di laptop Naufal
git clone https://github.com/mhmmd-naufl/anti-wacana.git
cd anti-wacana

# di laptop Haikal
git clone https://github.com/mhmmd-naufl/anti-wacana.git
cd anti-wacana
```

Kalian berdua sekarang punya `main` yang sama.

---

### Naufal mengerjakan: endpoint `POST /events`

```bash
# 1. Pastikan main-mu terbaru
git pull origin main

# 2. Buat branch kerja dari main
git checkout -b feat/event-endpoint

# 3. Kerja. Commit beberapa kali, pesan pendek dengan prefix.
git add .
git commit -m "feat: add POST /events endpoint"
# ... kerja lagi ...
git add .
git commit -m "feat: add validation for candidate dates"

# 4. Push branch-mu ke GitHub
git push -u origin feat/event-endpoint
```

Lalu di GitHub:
1. Buka https://github.com/mhmmd-naufl/anti-wacana
2. GitHub menampilkan banner "Compare & pull request" → klik.
3. Isi judul: `feat: POST /events endpoint + validasi tanggal`
4. Deskripsikan: apa yang berubah, apakah menyentuh kontrak API.
5. **Request review dari Haikal** (karena menyentuh kontrak API, Haikal reviewer wajib).
6. Klik "Create pull request".

Haikal akan melihat notifikasi di GitHub. Dia:
1. Buka PR di browser.
2. Klik tab "Files changed", baca.
3. Komentar per baris kalau ada yang perlu diperbaiki.
4. Kalau oke → klik "Approve".
5. Naufal klik "Squash and merge" (bukan "Create a merge commit"). GitHub otomatis hapus branch `feat/event-endpoint`.

Sekarang `main` punya endpoint. Naufal lokal:
```bash
git checkout main
git pull origin main
```

---

### Haikal mengerjakan: halaman "Buat event" (frontend)

Jalan sendiri, tidak menunggu Naufal selesai.

```bash
# 1. Pastikan main-mu terbaru
git pull origin main

# 2. Buat branch kerja
git checkout -b feat/create-event-page

# 3. Kerja. Frontend bisa pakai stub / mock response sementara,
#    karena kontrak API sudah ada di repo (lihat alur "kontrak dulu" di Working Agreement).
git add .
git commit -m "feat: add create-event page with date grid"
git add .
git commit -m "feat: wire date grid to POST /events (mock)"

# 4. Push
git push -u origin feat/create-event-page
```

Bikin PR di GitHub, Naufal review. Karena ini frontend murni (bukan kontrak API), review biasa — Naufal cek alur, state loading/empty/error, dan konsistensi dengan Design Brief.

Squash merge → `main` update.

**Hasil:** minggu ke-2, `main` punya dua hal baru — endpoint dan halaman buat event — tanpa kalian berdua pernah menyentuh branch satu sama lain. Tidak ada bentrok.

---

## Kalau ternyata bentrok (conflict)

Contoh: Naufal dan Haikal sama-sama mengubah file `docs/api-contract.md` di branch berbeda. Saat Haikal mau merge-nya, GitHub / git bilang ada conflict.

Cara selesaikan:

```bash
# Di laptop Haikal, di branch feat/create-event-page
git pull origin main        # ambil main terbaru ke branch-mu
# Git akan bilang: conflict di docs/api-contract.md
# Buka file tersebut di editor, cari tanda:
#   <<<<<<< HEAD
#   (versi kamu)
#   =======
#   (versi dari main / Naufal)
#   >>>>>>> main
# Pilih yang benar, hapus tanda-tandanya, simpan.
git add docs/api-contract.md
git commit -m "chore: resolve conflict in api contract"
git push
```

Aturan praktis:
- Conflict kecil = perbaiki, lanjut.
- Conflict di file yang sama, bagian yang sama = bicarakan dulu di chat siapa yang benar, baru perbaiki.
- Jangan pernah force-push ke `main`. Branch kerja sendiri boleh force-push kalau kamu yakin.

## Aturan sehari-hari yang harus kalian pegang

| Kapan | Apa |
| --- | --- |
| Awal hari, sebelum kerja | `git pull origin main` |
| Mau mulai fitur baru | `git checkout -b feat/<nama-cocok>` |
| Selesai satu bagian | commit dengan prefix `feat:/fix:/docs:/chore:` |
| Mau kasih lihat ke partner | push branch, bikin PR |
| Partner sudah approve | squash merge di GitHub |
| Setelah merge | `git checkout main && git pull origin main` di laptopmu |
| Merasa branch-mu kusut | jangan force; bikin branch baru dari main, copy kerjaanmu, lanjut di sana |

## Kenapa tidak langsung commit ke `main`?

Karena kalau `main` rusak, semua yang kerja di atasnya ikut rusak. `main` lewat PR saja, supaya:
1. Ada review (orang satunya jadi pengaman).
2. Bisa ditolak / di-revisi sebelum masuk.
3. Riwayat `main` rapi (satu commit = satu fitur, berkat squash).

## Ceklis sebelum merge PR

- [ ] `git pull main` ke branch-mu, tidak ada conflict
- [ ] Semua commit pakai prefix benar
- [ ] Tidak ada file yang tidak sengaja ikut (`.env`, `node_modules`, dsb)
- [ ] Kalau menyentuh kontrak API: Haikal sudah approve
- [ ] PR sudah di-review dan di-approve
- [ ] Klik "Squash and merge", bukan "Create a merge commit"
- [ ] Branch kerja terhapus otomatis; kalau tidak, hapus manual di GitHub
