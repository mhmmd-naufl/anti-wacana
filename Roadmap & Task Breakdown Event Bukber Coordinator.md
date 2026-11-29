# Roadmap & Task Breakdown: Event / Bukber Coordinator

Nov 29, 2026 · @Muhammad Naufal Aulia

Rilis publik ditargetkan paling lambat 24 Januari 2027, dengan beta di satu grup nyata sekitar 10 Januari. Alasannya, 1 Ramadan 1448 H diperkirakan jatuh pada 8 Februari 2027 menurut KHGT Muhammadiyah, BRIN, dan kriteria lain ([ANTARA](https://www.antaranews.com/berita/5748000/muhammadiyah-tetapkan-1-ramadan-1448-h-pada-8-februari-2027)); pemerintah baru menetapkannya lewat Sidang Isbat. Orang merencanakan bukber sebelum Ramadan mulai, jadi produk harus sudah bisa dipakai beberapa minggu sebelum tanggal itu.

## 1. Milestone

| Milestone | Target | Kriteria selesai |
| --- | --- | --- |
| M0 Dokumen pre-dev disepakati | 6 Desember 2026 | Brief, User Flow, Data Model & API Contract, Working Agreement disetujui berdua; keputusan stack terbuka sudah diisi |
| M1 Kerangka berjalan | 13 Desember 2026 | Repo dan database dev siap; backend membuat dan membaca event; frontend punya halaman buat event |
| M2 Alur inti di dev | 27 Desember 2026 | Buat event, isi jawaban, lihat hasil berjalan end-to-end |
| M3 Semua Must selesai | 3 Januari 2027 | Admin (tutup, tetapkan tanggal), mode sembunyi, dan state error lengkap |
| M4 Beta | 10 Januari 2027 | Dipakai satu grup nyata; OG preview dan rate limiting aktif |
| M5 Rilis publik | 24 Januari 2027 | Deploy production, domain, dan nama produk final |
| M6 Siap Ramadan | 7 Februari 2027 | Buffer perbaikan dan penyebaran ke grup-grup pertama |

## 2. Rencana per minggu

| Minggu | Tanggal | Backend (Naufal) | Frontend (Haikal) | Bersama |
| --- | --- | --- | --- | --- |
| 1 | 30 Nov - 6 Des | Pilih stack, setup Neon dev, rancang skema | Pilih framework, wireframe lo-fi | Finalkan dokumen, isi keputusan terbuka (M0) |
| 2 | 7 - 13 Des | Stub endpoint dari kontrak, POST dan GET event | Setup proyek, halaman buat event dengan kalender tap | Deploy pertama (M1) |
| 3 | 14 - 20 Des | Kirim dan ubah jawaban peserta | Grid voting 3 state dan drag-select | Uji coba bersama |
| 4 | 21 - 27 Des | Endpoint hasil dan tanggal terbaik | Token peserta, heatmap hasil | Alur inti end-to-end (M2); libur Natal, bebannya ringan |
| 5 | 28 Des - 3 Jan | Tutup, tetapkan tanggal, mode sembunyi | Halaman admin, state kosong dan error | Semua Must selesai (M3) |
| 6 | 4 - 10 Jan | OG preview, rate limiting, CORS, cleanup | Uji di HP nyata, perbaikan UI | Beta di satu grup nyata (M4) |
| 7 | 11 - 17 Jan | Perbaikan dari beta; item Should bila sempat | Perbaikan dari beta; item Should bila sempat | Rencana peluncuran |
| 8 | 18 - 24 Jan | Deploy production | Polish akhir | Domain, nama final, rilis (M5) |
| 9 | 25 Jan - 7 Feb | Pantau dan perbaiki | Pantau dan perbaiki | Bagikan ke grup pertama (M6) |

## 3. Breakdown task

Ukuran: S sekitar setengah hari, M sekitar 1-2 hari, L sekitar 3 hari atau lebih. Tabel ini bisa langsung diimpor ke database Task Board di Notion.

| ID | Task | Owner | Story | Ukuran | Minggu |
| --- | --- | --- | --- | --- | --- |
| BE-1 | Setup repo, Neon dev, skema dan migrasi | Backend | - | M | 1-2 |
| BE-2 | Stub endpoint sesuai kontrak untuk frontend | Backend | - | S | 2 |
| BE-3 | POST /events (slug, token admin, validasi) | Backend | M1, M2, M4 | M | 2 |
| BE-4 | GET /events/{slug} | Backend | M6 | S | 2 |
| BE-5 | POST participants (validasi nama, batas 50, tanggal) | Backend | M6, M12 | M | 3 |
| BE-6 | GET dan PUT participants/me | Backend | M7 | M | 3 |
| BE-7 | GET results dan logika tanggal terbaik | Backend | M8, M9 | M | 4 |
| BE-8 | Mode sembunyi di results (disaring di server) | Backend | M5 | S | 5 |
| BE-9 | close, reopen, finalize | Backend | M10, M11 | M | 5 |
| BE-10 | Rate limiting, CORS, format error konsisten | Backend | M12 | M | 5-6 |
| BE-11 | OG preview (metadata dan gambar) | Backend | M3 | L | 6 |
| BE-12 | Job harian hapus event kadaluarsa | Backend | S5 | S | 6 |
| FE-1 | Wireframe lo-fi: buat event, voting, hasil | Frontend | - | M | 1-2 |
| FE-2 | Setup proyek, routing, klien API dari kontrak | Frontend | - | M | 2 |
| FE-3 | Halaman buat event dan kalender tap atau drag | Frontend | M1, M2 | L | 2-3 |
| FE-4 | Layar sukses dan tombol share WhatsApp | Frontend | M3, M4 | S | 3 |
| FE-5 | Halaman voting: grid 3 state dan drag-select | Frontend | M6 | L | 3-4 |
| FE-6 | Token peserta di perangkat, isi ulang dan ubah jawaban | Frontend | M7 | M | 4 |
| FE-7 | Halaman hasil: heatmap, highlight, daftar yang sudah mengisi | Frontend | M8, M9 | L | 4-5 |
| FE-8 | Halaman admin: tutup dan tetapkan tanggal | Frontend | M10, M11 | M | 5 |
| FE-9 | State loading, kosong, dan error semua halaman | Frontend | semua | M | 5-6 |
| FE-10 | Responsif dan uji di HP nyata | Frontend | semua | M | 6 |
| B-1 | Sesi beta dengan satu grup nyata dan catat temuan | Bersama | - | M | 6 |
| B-2 | Rencana peluncuran (grup pertama, pesan pembuka) | Bersama | - | S | 7 |
| B-3 | Deploy production, domain, nama final | Bersama | - | M | 8 |
| S-1 | Teks pengumuman tanggal final dengan tombol salin | Frontend | S1 | S | 7 |
| S-2 | Tambah ke kalender (.ics atau Google Calendar) | Frontend | S2 | M | 7 |
| S-3 | Deadline voting dan auto-tutup | Backend | S3 | M | 7 |
| S-4 | Preset rentang Ramadan | Frontend | S4 | S | 7 |

## 4. Titik cek dan aturan potong scope

Di tiga titik ini kalian memeriksa apakah jadwal masih aman. Jika belum, scope dipotong, bukan tenggatnya digeser, karena tenggat ditentukan oleh Ramadan.

| Titik cek | Syarat lolos | Jika belum lolos |
| --- | --- | --- |
| 27 Desember (M2) | Alur buat, isi, hasil berjalan di dev | Hentikan semua item Should; fokus selesaikan Must |
| 10 Januari (M4) | Beta berjalan di satu grup nyata | Pakai OG preview sederhana (judul statis tanpa gambar dinamis); tunda penyempurnaan UI |
| 24 Januari (M5) | Rilis publik | Rilis dengan Must yang sudah selesai; sisanya masuk versi berikutnya |

Urutan item yang dibuang lebih dulu jika waktu mepet: S-4, S-3, S-2, S-1, lalu gambar OG dinamis.

## 5. Risiko jadwal

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Grid tap dan drag di HP lebih sulit dari perkiraan | Frontend terlambat dan menahan semua | Mulai prototipe grid di minggu 2; backend siap membantu review dan uji |
| Backend selesai lebih awal dari frontend | Kapasitas backend menganggur | Ambil item Should, bantu uji di HP, siapkan deploy dan README |
| OG preview bergantung pada framework frontend | BE-11 tertunda | Putuskan framework dan cara OG di minggu 1; fallback judul statis |
| Libur Natal dan Tahun Baru memperlambat minggu 4 dan 5 | Mundur dari M2 atau M3 | Minggu 4 sengaja dibuat ringan; titik cek 27 Desember |
| Tanggal awal Ramadan bergeser sehari | Tidak signifikan | Buffer 2 minggu setelah rilis sudah mencukupi |
