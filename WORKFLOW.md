# Workflow anti-wacana

Dokumentasi satu tempat untuk semua alur kerja: mingguan, harian, deploy, kontrak API, komunikasi, dan aturan khusus untuk vibe coding.

## 0. Peta keseluruhan

```
Milestone (M0-M6)
   │
   ▼
Mingguan: task dari Task Board (Notion) + sync 30'
   │
   ▼
Harian: git branch + PR + squash merge
   │
   ▼
Deploy: auto ke dev (tiap merge main), manual ke prod
   │
   ▼
Kontrak API: perubahan lewat PR khusus
```

Semua arus berakhir di `main`. `main` selalu sehat dan bisa deploy.

## 1. Workflow mingguan

### 1.1 Sumber kebenaran status

- **Task Board di Notion** = status task. Properti minimal: Owner, Minggu, Ukuran, Status.
- **Roadmap & Task Breakdown** = daftar task (BE-x, FE-x, B-x, S-x).
- **Decision Log di Notion** = keputusan + alasan.

### 1.2 Siklus mingguan

| Aktivitas | Kapan | Siapa |
| --- | --- | --- |
| Sync 30 menit | 1x/minggu, hari dan jam disepakati | Berdua |
| Ambil task untuk minggu ini | Awal minggu | Masing-masing |
| Update Task Board | Setiap task berubah status | Owner task |
| Titik cek milestone | 27 Des (M2), 10 Jan (M4), 24 Jan (M5) | Berdua |

### 1.3 Aturan potong scope

Di titik cek: **potong scope, bukan geser tenggat**. Tenggat ditentukan oleh Ramadan.

Urutan item yang dibuang dulu: S-4, S-3, S-2, S-1, lalu gambar OG dinamis.

## 2. Workflow harian (git)

### 2.1 Siklus per fitur

```
git pull origin main
   ▼
git checkout -b feat/<hal>
   ▼
kerja + commit (prefix feat:/fix:/docs:/chore:)
   ▼
git push -u origin feat/<hal>
   ▼
bikin PR di GitHub
   ▼
partner review (Haikal wajib untuk kontrak API)
   ▼
squash and merge → main
   ▼
branch kerja terhapus otomatis
```

### 2.2 Aturan anti-bentrokan

| Kapan | Lakukan |
| --- | --- |
| Awal hari, sebelum kerja | `git pull origin main` |
| Mau mulai fitur baru | `git checkout -b feat/<nama>` |
| Selesai satu bagian | commit dengan prefix benar |
| Mau kasih lihat ke partner | push branch, bikin PR |
| Partner sudah approve | squash merge di GitHub |
| Setelah merge | `git checkout main && git pull origin main` |
| Branch-mu kusut | jangan force; bikin branch baru dari main, salin kerjaanmu |

### 2.3 Kalau bentrok (conflict)

```bash
git pull origin main     # ambil main ke branch-mu
# resolve di editor: hapus tanda <<<<<<<, =======, >>>>>>>
git add <file>
git commit -m "chore: resolve conflict"
git push
```

Aturan:
- Conflict kecil → perbaiki, lanjut.
- Conflict di baris yang sama → tanyakan di chat siapa yang benar, baru perbaiki.
- **Jangan pernah force-push ke `main`.**

Detail langkah: `panduan-git-praktis.md`.

## 3. Workflow deploy

### 3.1 Lingkungan

| Lingkungan | Kapan deploy | Cara | Database |
| --- | --- | --- | --- |
| Dev | Otomatis, tiap merge ke `main` | CI/CD (GitHub Actions) | Branch Neon dev |
| Prod | Manual, di M4 (beta) dan M5 (rilis) | Push tag / klik di platform | Branch Neon prod |

### 3.2 Aturan

- `main` selalu bisa deploy. Kalau `main` rusak, tidak ada yang bisa deploy.
- `.env` dev dan `.env` prod terpisah. `DATABASE_URL` dev ≠ `DATABASE_URL` prod.
- Setelah deploy, tes di HP sungguhan (Definition of Done di Working Agreement).
- Deploy prod hanya dari `main` yang sudah lewat titik cek M4.

### 3.3 Alur deploy prod

```
main lolos titik cek M4
   ▼
bikin tag v1.0-beta dari main
   ▼
deploy tag ke prod (klik di platform / command)
   ▼
tes di HP sungguhan + satu grup nyata
   ▼
update Task Board: M4 selesai
```

Untuk M5, tag `v1.0` dari main, deploy, ganti domain final.

## 4. Workflow mengubah kontrak API

```
Pihak yang butuh perubahan
   ▼
Buat PR yang HANYA mengubah docs/api-contract.md + alasan singkat
   ▼
Partner review & approve
   ▼
Merge ke main
   ▼
Backend sesuaikan (PR terpisah)
   ▼
Frontend sesuaikan (PR terpisah)
```

Aturan:
- Haikal reviewer wajib untuk semua perubahan kontrak.
- Perubahan merusak (hapus / ubah arti field) → catat di Decision Log.
- Selama backend belum selesai, backend sediakan stub endpoint dengan contoh response dari kontrak.

## 5. Workflow komunikasi

| Hal | Di mana | Aturan |
| --- | --- | --- |
| Koordinasi cepat | Grup chat berdua | Keputusan penting dipindah ke Notion |
| Keputusan | Notion (Decision Log) | Tulis hasil + alasan, bukan cuma hasil |
| Status task | Notion (Task Board) | Update tiap berubah |
| Hambatan | Chat | Kabari maks 24 jam setelah ketahuan |
| Review kode | GitHub PR | Target respons 48 jam |
| Sync mingguan | 1x/30 menit | Apa selesai, apa menghambat, rencana depan |

## 6. Aturan khusus: vibe coding

Vibe coding (perintah ke AI agent di IDE, biar AI yang nulis kode) diperbolehkan dengan aturan ketat di bawah. Alasannya: kode yang dihasilkan AI harus tetap bisa di-review, tidak menyimpang dari kontrak, dan tidak menambah scope diam-diam.

### 6.1 Prinsip

- **AI tidak pernah commit ke `main` langsung.** Selalu lewat branch + PR, sama seperti orang.
- **AI tidak menambah fitur yang tidak diminta.** Scope = satu task dari Task Board.
- **AI tidak mengubah kontrak API** kecuali diminta eksplisit lewat PR khusus (lihat bagian 4).
- **Kode AI harus bisa di-review oleh manusia dalam waktu wajar.** Kalau PR-nya lebih dari ~200 baris, pecah jadi beberapa PR.

### 6.2 Sebelum memberi perintah ke AI

1. Buka task-nya di Task Board, catat ID dan kriteria selesai.
2. Baca bagian kontrak API yang relevan di `docs/api-contract.md`.
3. Tulis prompt dengan format:
   ```
   [Task ID] [Nama task]
   Konteks: [1-2 kalimat, merujuk file kontrak / user story]
   Batas: [apa yang TIDAK boleh diubah]
   Done: [kriteria selesai dari Task Board]
   ```
4. Jangan biarkan AI "menambahkan" hal yang tidak ada di task.

### 6.3 Sambil AI bekerja

- Jangan biarkan AI jalan bebas di banyak file sekaligus. Satu task = satu fokus.
- Kalau AI mau ubah file di luar task, hentikan dan tanyakan.
- Jangan merge output AI ke branch tanpa baca dulu.

### 6.4 Sebelum bikin PR

Checklist wajib:
- [ ] Semua baris yang di-generated sudah dibaca
- [ ] Tidak ada hardcode konfigurasi (batas 60 hari, 50 peserta, dll harus dari konstanta)
- [ ] Tidak ada perubahan kontrak API tanpa PR khusus
- [ ] State loading / kosong / error / event penuh ada
- [ ] Tes di HP sungguhan (untuk frontend)
- [ ] Commit message pakai prefix benar, bukan pesan AI generik
- [ ] Branch-mu bersih (cuma perubahan untuk task ini)

### 6.5 Yang DILARANG untuk AI

- Commit dengan identitas AI sebagai author (lihat `AGENTS.md`)
- Menambah AI agent sebagai kolaborator repo
- Push langsung ke `main`
- Force-push ke branch apa pun
- Mengubah `.env` atau konfigurasi environment
- Menambah dependensi tanpa persetujuan partner
- Menghapus atau mengubah test / validasi yang sudah ada tanpa alasan

### 6.6 Pola kerja harian dengan AI

```
09:00  git pull main
09:05  ambil task BE-5 dari Task Board
09:10  tulis prompt sesuai format 6.2
09:15  AI kerja, kamu pantau file yang diubah
10:00  AI selesai, kamu baca semua baris
10:30  fix yang kurang, jalankan test
11:00  commit + push branch
11:05  bikin PR, request review partner
11:30  lanjut task berikutnya (ulang dari 09:00)
```

Total: 1-2 task per hari per orang, tergantung ukuran S/M/L.

## 7. Ceklis mingguan (tiap akhir minggu)

- [ ] Semua task minggu ini statusnya benar di Task Board
- [ ] Tidak ada branch kerja yang menggantung > 2 hari
- [ ] `main` masih bisa deploy (tes di dev)
- [ ] Keputusan penting sudah masuk Decision Log
- [ ] Hambatan minggu ini sudah dikomunikasikan
- [ ] Rencana minggu depan sudah ada owner-nya
