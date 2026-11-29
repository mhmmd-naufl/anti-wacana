# anti-wacana

Web app mobile-first untuk menentukan tanggal acara bersama (bukber, nongkrong, rapat kecil) di grup WhatsApp. Satu orang membuat event, share link, peserta tap tanggal yang cocok, hasil berupa heatmap + tanggal terbaik. Tanpa login.

## Dokumen

| File | Isi |
| --- | --- |
| `PRD.md` | Sumber kebenaran fitur, alur, aturan, metrik |
| `AGENTS.md` | Petunjuk untuk AI coding agent di repo ini |
| `Product Brief Event Bukber Coordinator.md` | Latar belakang dan value prop |
| `User Flow & User Stories Event Bukber Coordinator.md` | Alur dan user stories per prioritas |
| `Data Model & API Contract Event Bukber Coordinator.md` | Skema database dan kontrak endpoint |
| `Roadmap & Task Breakdown Event Bukber Coordinator.md` | Milestone dan rencana per minggu |
| `Working Agreement & Dev Setup Event Bukber Coordinator.md` | Cara kerja berdua, konvensi, git flow |
| `Design Brief anti-wacana untuk Stitch.md` | Brief desain untuk Stitch |
| `DESIGN.md` | Hasil desain dari Stitch (acuan frontend) |
| `design-stitch/peserta.html` | HTML prototipe Tab Peserta & Respons dari Stitch |
| `WORKFLOW.md` | Alur kerja: mingguan, harian, deploy, vibe coding |
| `panduan-git-praktis.md` | Panduan praktis git untuk berdua |

## Tim

- Naufal — backend
- Haikal — frontend

## Alur Git (ringkas)

- Branch kerja: `feat/<singkat>`, `fix/<singkat>`, `docs/<singkat>`
- Merge ke `main` lewat PR, squash
- Setiap PR direview oleh orang satunya sebelum merge
- Pesan commit: `feat:`, `fix:`, `docs:`, `chore:`
- Perubahan kontrak API: Haikal reviewer wajib
- Detail lengkap: `Working Agreement & Dev Setup Event Bukber Coordinator.md`

## Struktur (planned, monorepo)

```
/
  apps/api        backend
  apps/web        frontend
  docs/           api-contract.md, keputusan-teknis.md
```

## Setup lokal

```bash
cp .env.example .env
# isi nilai sesuai environment
```

Lihat bagian environment di Working Agreement untuk daftar variabel.
