# AGENTS.md

Petunjuk untuk AI coding agent yang bekerja di repo ini. Repo ini berisi dokumen perencanaan dan (nanti) kode untuk **anti-wacana**.

## Konteks singkat

anti-wacana = web app mobile-first untuk menentukan tanggal acara bersama (bukber) di grup WA. Tanpa login, peserta tap tanggal dengan 3 state (bisa / mungkin / tidak bisa), hasil berupa heatmap + tanggal terbaik, link admin untuk menutup voting dan menetapkan final. Target rilis 24 Januari 2027, sebelum Ramadan 2027.

## Dokumen acuan (baca dulu sebelum mengerjakan fitur)

| File | Isi |
| --- | --- |
| `PRD.md` | Sumber kebenaran fitur, alur, aturan bisnis, batasan, metrik |
| `Product Brief Event Bukber Coordinator.md` | Latar belakang masalah, value prop, keputusan terkunci |
| `User Flow & User Stories Event Bukber Coordinator.md` | Alur per aktor, user stories M1-M12 / S1-S5 |
| `Data Model & API Contract Event Bukber Coordinator.md` | Skema database, kontrak endpoint, kode error |
| `Roadmap & Task Breakdown Event Bukber Coordinator.md` | Milestone M0-M6, rencana per minggu, titik potong scope |
| `Working Agreement & Dev Setup Event Bukber Coordinator.md` | Struktur repo, konvensi, git flow, keputusan terbuka |
| `WORKFLOW.md` | Semua alur kerja: mingguan, harian, deploy, kontrak API, vibe coding |
| `panduan-git-praktis.md` | Panduan praktis git untuk berdua, langkah per langkah |
| `Design Brief anti-wacana untuk Stitch.md` | Brief desain yang diberikan ke Stitch |
| `DESIGN.md` | Hasil desain dari Stitch (output) — acuan untuk implementasi frontend |
| `design-stitch/peserta.html` | Prototipe HTML Tab Peserta & Respons dari Stitch |

Jika dokumen bertentangan dengan kode, **PRD.md dan kontrak API menang** — lalu update dokumen lain, bukan sebaliknya.

## Keputusan terkunci (jangan diulang)

- Database: Neon (Postgres).
- Tanpa login; identitas peserta lewat token di perangkat.
- 3 state jawaban: bisa / mungkin / tidak bisa.
- Tanggal kandidat hanya ditetapkan penyelenggara; tidak bisa diubah setelah event dibuat.
- Default visibilitas: terbuka; opsi sembunyi per event; penyaringan data sembunyi dilakukan di server.
- Penentu tanggal final: penyelenggara, via link admin.
- Bahasa UI: Indonesia.

## Batas konfigurasi (satu tempat, jangan hardcode)

- Rentang tanggal kandidat: maks 60 hari
- Peserta per event: maks 50
- Nama peserta: maks 30 karakter
- Judul / deskripsi: maks 80 / 300 karakter
- Rate limit pembuatan event: ~10 per jam per IP
- Masa hidup event: dihapus 30 hari setelah tanggal kandidat terakhir

Simpan sebagai konstanta konfigurasi terpusat agar mudah diubah.

## Struktur repo (planned, monorepo)

Ikuti struktur di `Working Agreement & Dev Setup Event Bukber Coordinator.md`. Saat membuat kode, letakkan:

- Backend dan frontend dalam satu repo (monorepo)
- Nama folder: kebab-case
- Bahasa: TypeScript untuk backend dan frontend
- Kontrak API: satu sumber kebenaran yang bisa diimport kedua sisi

## Konvensi git

- Branch dari `main`, merge dengan **squash**
- Pesan commit: prefix jenis perubahan, singkat: `feat:`, `fix:`, `docs:`, `chore:`
- Perubahan yang menyentuh kontrak API harus menandai **Haikal** sebagai reviewer wajib
- Jangan commit identitas AI agent sebagai committer; pakai identitas git pemilik repo
- Jangan menambah AI agent sebagai collaborator repo

## Aturan kerja untuk agent

1. **Baca PRD.md dulu** sebelum implementasi fitur apa pun.
2. Satu PR = satu scope kecil; jangan campur fitur Should/Could dengan Must.
3. Setiap endpoint baru harus mengikuti `Data Model & API Contract` — jika kontrak harus berubah, update dokumen itu di PR yang sama.
4. Validasi server-side untuk semua batas di atas; jangan andalkan frontend.
5. State kosong, error, loading, dan event penuh harus selalu ada di halaman.
6. Tidak ada fitur login/akun — jangan menambahkannya.
7. Kalau tidak yakin dengan keputusan desain, lihat `DESIGN.md` (hasil Stitch); kalau belum ada, tanyakan ke owner, jangan mengarang bebas.
8. Dokumentasi baru mengikuti konvensi kebab-case; dokumen lama berbahasa Indonesia, tetap bahasa Indonesia.
9. Ikuti aturan vibe coding di `WORKFLOW.md` bagian 6 — satu task = satu fokus, tidak mengubah kontrak tanpa PR khusus, output AI harus di-review manusia sebelum PR.

## Yang tidak boleh dilakukan

- Menambah login, email, atau akun
- Memindahkan data peserta ke layanan pihak ketiga
- Mengubah tanggal kandidat setelah event dibuat
- Hardcode batas konfigurasi di banyak tempat
- Menambah kolaborator AI agent ke repo
