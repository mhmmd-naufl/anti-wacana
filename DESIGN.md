# DESIGN.md — Desain anti-wacana (hasil Stitch)

Status: **Final, 29 November 2026**

Dokumen ini adalah acuan implementasi frontend untuk anti-wacana, disusun dari output Stitch (`Design Brief anti-wacana untuk Stitch.md`).

## 1. Daftar layar

| No | Layar | File referensi | Shell | Fungsi |
| --- | --- | --- | --- | --- |
| 1 | Tab Peserta & Respons | `design-stitch/peserta.html` | mobile_tab | Lihat siapa sudah/masih belum voting, breakdown 3 state, colek via WA |
| 2 | Salin Template & Rekap WA | *(Stitch, belum disimpan)* | mobile_stack | Siapkan teks pengumuman hasil voting / nudge / final, salin atau kirim langsung ke WA |
| 3 | Layar Sukses Voting Peserta | *(Stitch, belum disimpan)* | mobile_stack | Konfirmasi setelah peserta submit jawaban + pantauan hasil sementara |
| 4 | Kunci Tanggal & Pengumuman Final | *(Stitch, belum disimpan)* | mobile_stack | Halaman admin: tetapkan tanggal final, tutup voting, generate banner + ICS |

> File HTML layar 2–4 berasal dari output Stitch. Saat dibutuhkan sebagai referensi visual, buka ulang output Stitch atau minta ke owner. File `design-stitch/peserta.html` sudah tersimpan utuh di repo.

## 2. Sistem desain

### 2.1 Tipografi
- Font: **Plus Jakarta Sans** (400, 500, 600, 700)
- Skala ukuran:

| Token | Ukuran | Line-height | Weight | Pakai |
| --- | --- | --- | --- | --- |
| display-lg | 40px | 48px | 700 | Judul besar |
| headline-lg | 28px | 36px | 600 | Judul layar |
| headline-md | 22px | 30px | 600 | Judul kartu |
| headline-sm | 18px | 26px | 600 | Sub-judul, nama peserta |
| body-lg | 16px | 26px | 400 | Teks primer |
| body-md | 14px | 22px | 400 | Teks deskriptif |
| body-sm | 12px | 18px | 400 | Teks sekunder, label kecil |
| label-lg | 14px | 20px | 600 | Label seksi |
| label-md | 12px | 16px | 600 | Label chip, badge |
| label-sm | 11px | 14px | 500 | Label mikro, counter |

### 2.2 Token warna

| Token | Nilai | Pakai |
| --- | --- | --- |
| primary | `#005c55` | Aksi utama, state "bisa" |
| primary-container | `#0f766e` | Background CTA primer |
| on-primary | `#ffffff` | Teks di atas primary |
| on-primary-container | `#a3faef` | Teks di atas primary-container |
| secondary | `#006c4e` | Teks sukses, state "bisa" |
| secondary-container | `#97f5cc` | Chip/badge sukses |
| on-secondary | `#ffffff` | Teks di atas secondary |
| on-secondary-container | `#007353` | Teks di atas secondary-container |
| tertiary | `#445267` | State "mungkin" (abu-abu) |
| tertiary-container | `#5c6a80` | |
| tertiary-fixed | `#d5e3fd` | |
| error | `#ba1a1a` | State "nggak bisa", peringatan |
| error-container | `#ffdad6` | Chip error |
| on-error-container | `#93000a` | Teks di atas error-container |
| surface | `#f8f9ff` | Background utama |
| surface-container-lowest | `#ffffff` | Kartu |
| surface-container-low | `#eff4ff` | Inner card, highlight |
| surface-container | `#e5eeff` | Pill non-aktif |
| surface-container-high | `#dce9ff` | Avatar, chip, segmented control |
| on-surface | `#0b1c30` | Teks utama |
| on-surface-variant | `#3e4947` | Teks sekunder |
| outline | `#6e7977` | Ikon non-aktif, border |
| inverse-surface | `#213145` | Toast, snackbar |
| inverse-on-surface | `#eaf1ff` | Teks di atas inverse-surface |

### 2.3 Ikon
- **Material Symbols Outlined**
- Ukuran: 24px (nav & aksi utama), 18–20px (aksi sekunder), 13–16px (chip & badge)
- `font-variation-settings: 'FILL' 1` untuk state aktif / berhasil

### 2.4 Spasi & radius
- Radius kartu: `rounded-2xl` (16px), chip/badge: `rounded-full`
- Spasi standar: `space-xs` 4px, `space-sm` 8px, `space-md` 14px, `space-lg` 20px, `space-xl` 32px
- Margin horizontal layar: `px-margin` (1.25rem / 20px)

## 3. Komponen yang muncul berulang

| Komponen | Implementasi |
| --- | --- |
| Chip / badge | `rounded-full`, `font-label-sm`, background container (secondary-container, error-container, dll) |
| Kartu peserta | `rounded-2xl`, `bg-surface-container-lowest`, `shadow-sm`, `p-4`, aksen warna di kiri (`w-1` absolute) |
| Micro-matrix tanggal | Grid 6 kolom, sel `h-6 rounded`, warna sesuai state (bisa = secondary-container/80, mungkin = tertiary-fixed, nggak = error-container) |
| Avatar stack | `-space-x-2`, `ring-2 ring-surface-container-lowest`, inisial font-bold |
| Toast / snackbar | `fixed bottom-20`, `rounded-xl`, `bg-inverse-surface`, auto-hide 4 detik |
| Progress bar | `h-2 rounded-full`, fill `bg-primary`, transisi 700ms |
| Confetti | 16 partikel, CSS transition (bukan canvas), warna dari palet, top -10px → 60–160px, fade out — hanya di layar sukses |
| Segmented control | `p-1 rounded-xl bg-surface-container-high`, item aktif `bg-surface-container-lowest text-primary shadow-sm` |
| Filter pill | `rounded-full px-3 py-1.5`, aktif = `bg-primary text-on-primary`, non-aktif = `bg-surface-container text-on-surface-variant` |
| Input search | `h-11 rounded-xl bg-surface-container-lowest`, ikon search di kiri, tombol clear di kanan |
| Info box | `bg-surface-container-low rounded-xl p-3.5`, ikon di kiri, teks label-md + body-sm |
| CTA primer | `h-12 rounded-xl bg-primary-container text-on-primary font-label-lg`, `active:scale-[0.98]` |
| CTA sekunder | `h-12 rounded-xl bg-secondary text-on-secondary font-label-lg` |
| Tombul teks | `py-2 text-center font-label-md text-on-surface-variant hover:text-primary` |
| Radio card (admin) | `rounded-xl p-space-md`, checked = `bg-surface-container-lowest shadow-sm`, unchecked = `bg-surface-container-low` |
| Danger notice | `bg-error-container/40 rounded-xl p-space-md`, ikon `lock_clock`, judul "Tindakan Permanen" |
| Banner pasca-kunci | `bg-surface-container-low rounded-xl`, ikon `auto_awesome`, label "Aktif" / toggle |

## 4. Shell

### 4.1 mobile_tab (Tab Peserta, Tab Rekap WA)
- **Tab bar bawah**: fixed, `h-16` (64px), `pb-safe`, `bg-surface/85 backdrop-blur-xl`, shadow atas
- 4 tab: **Vote** (`how_to_vote`) · **Peserta** (`group`) · **Rekap WA** (`chat`) · **Kunci** (`lock_clock`)
- Ikon 24px + label-sm; tab aktif = `text-primary font-bold`, non-aktif = `text-on-surface-variant`
- **Header atas**: fixed `h-16`, `pt-safe`, `bg-surface/80 backdrop-blur-xl`, ikon event + judul dinamis + avatar

### 4.2 mobile_stack (Layar Sukses Voting, Kunci Tanggal, Rekap WA sebagai halaman)
- **Header fixed `h-16`**: tombol kembali (`arrow_back`, `w-11 h-11 rounded-xl`), judul truncate, `backdrop-blur-xl`
- Konten scroll biasa, `pb-safe` di bawah
- Tanpa tab bar

## 5. Detail per layar

### 5.1 Tab Peserta & Respons
- **Context bar**: chip konteks (ikon + label, mis. "Ramadhan 1445 H") + judul event + tombol kalender
- **Segmented control**: "Heatmap Tanggal" vs "Peserta (x/y)"
- **Search & filter**: input cari nama + filter pills (Semua / Bisa Semua / Ada Kendala / Ada Catatan)
- **Kartu peserta utama** (Host + Kamu): avatar, badge Host/Kamu, ringkasan 3 state, catatan, micro-matrix
- **Kartu peserta lainnya**: list kompak, inisial + preferensi + ringkasan jumlah
- **Belum mengisi**: grid avatar inisial + tombol "Colek di WA" → toast konfirmasi
- **JS**: filter logic, search real-time, WA nudge micro-interaction

### 5.2 Salin Template & Rekap WA
- **3 tab template**: "Hasil Terkini" / "Colek Nudge" / "Tanggal Fix"
- **Textarea readonly**: pratinjau format WhatsApp, char counter di kanan atas
- **2 CTA**: "Salin Teks Pesan" (clipboard, fallback `execCommand`) dan "Buka WhatsApp Langsung" (deep link `api.whatsapp.com/send?text=`)
- **Statistik**: Respon masuk (14/20) + Tingkat kuorum (70%)
- **Info box**: penjelasan format tebal (`*...*`) dan miring (`_..._`) otomatis di WA
- **JS**: `switchTemplate`, `copyWAContent`, `updateLinksAndCount`, `resetTemplate`

### 5.3 Layar Sukses Voting Peserta
- **Hero perayaan**: confetti halus (16 partikel CSS) + ikon `check_circle` berdenyut + badge "Tersimpan Otomatis" + headline personal "Pilihanmu Udah Masuk, [nama]!"
- **Kartu ringkasan pilihanmu**: 3 pill (Bisa / Mungkin / Nggak Bisa) + banner "Cocok dengan Mayoritas" + kotak catatan tambahan
- **Kartu pantauan hasil sementara**: live indicator (ping) + progress bar + preview kandidat terkuat (#1, tanggal, jumlah) + avatar stack social proof
- **CTA**:
  1. "Lihat Peringkat & Heatmap Tanggal" (primer, primary-container)
  2. "Ajak Teman Lain Nyoblos via WA" (sekunder, secondary) — deep link WA
  3. "Ubah Pilihan Tanggal Saya" (text button)
- **Reassurance footer**: "Tersimpan otomatis di browser HP kamu. Bebas spam, aman, tanpa registrasi."
- **JS**: `createSubtleConfetti`, WA share handler

### 5.4 Kunci Tanggal & Pengumuman Final (admin)
- **Badge**: "Langkah Terakhir Penyelenggara" + headline "Kunci Tanggal & Tetapkan Jadwal Resmi"
- **Kartu quick stats**: tingkat partisipasi + avatar stack
- **Section 1 — Pilih Tanggal Final**: radio button 3 opsi (Rekomendasi Terbanyak / Alternatif 1 / Pilih tanggal lain manual), tiap opsi menampilkan breakdown x Bisa / y Mungkin / z Berhalangan
- **Section 2 — Konfirmasi Detail Acara**: waktu & sesi, lokasi, preview image (placeholder), catatan tambahan panitia (opsional)
- **Danger notice**: "Tindakan Permanen — Voting akan dikunci."
- **Banner pasca-kunci**: "Otomatisasi Pasca-Kunci — Banner pengumuman WA & tautan ICS akan dibuat secara instan." (toggle, default aktif)
- **CTA**: "Kunci Jadwal & Buat Banner" (primer) + "Kembali ke Hasil Polling" (ghost)
- **JS**: `updateSelectionUI`, `handleLockCommit` (loading → sukses)

## 6. Mapping layar ke alur produk & endpoint API

| Layar | Alur (User Flow) | Endpoint |
| --- | --- | --- |
| Peserta | Bagian 4 (hasil, mode terbuka) | `GET /events/{slug}/results` |
| Rekap WA | Bagian 4 langkah 5 (Should: teks pengumuman) | `GET /events/{slug}/results` (generate teks di server) |
| Sukses Voting | Bagian 3 langkah 6 | `POST /events/{slug}/participants`, `GET /events/{slug}/results` |
| Kunci Tanggal | Bagian 4 langkah 3 (admin) | `PUT /events/{slug}/finalize` |

## 7. Catatan implementasi

1. Semua nama, angka, dan tanggal di HTML adalah **data contoh** — ganti dengan data dari API.
2. `sukses-voting` dan `peserta` hanya tampil setelah peserta submit (token di localStorage perangkat).
3. **Mode sembunyi**: di layar Peserta, jika event aktif mode sembunyi, kartu peserta tidak menampilkan breakdown per orang — hanya agregat + daftar nama yang sudah mengisi.
4. **Confetti** hanya di layar sukses, bukan di layar lain.
5. **Deep link WA**: gunakan `https://api.whatsapp.com/send?text=` (mobile) atau `https://wa.me/?text=` (fallback). Teks harus di-encodeURIComponent, dibuat dinamis dari data API — jangan hardcode.
6. **Date picker** di `kunci-tanggal`: opsi "tanggal lain secara manual" harus dibatasi ke rentang tanggal kandidat event (tidak boleh di luar 60 hari yang sudah ditetapkan penyelenggara).
7. **Preview image** di `kunci-tanggal` adalah placeholder; di produksi bisa upload oleh penyelenggara atau diambil dari OG.
8. **Rate limit & akses admin**: halaman admin hanya bisa diakses via link admin (token). Jika token salah atau tidak ada → tampilkan error, bukan halaman kosong.
9. **Tailwind CDN** di file HTML ini hanya untuk prototipe; implementasi produksi harus pakai build setup (bukan CDN).
10. **Avatar mock** di `peserta.html` menggunakan inisial (bukan gambar eksternal); di produksi, peserta tanpa foto menampilkan inisial dari nama.

## 8. Pertanyaan terbuka (untuk diputuskan Naufal + Haikal)

- [ ] "Otomatisasi Pasca-Kunci" di layar Kunci Tanggal: masuk MVP (Must) atau Should? Saat ini ditandai sebagai toggle opsional (default aktif).
- [ ] Preview image di layar Kunci Tanggal: wajib ada sebelum bisa kunci, atau opsional?
- [ ] Confetti di layar Sukses Voting: perlu opsi untuk non-aktif (aksesibilitas / preferensi motion reduced)?
- [ ] Warna state "Mungkin" di micro-matrix: `tertiary` (`#445267`, abu-abu gelap) atau `tertiary-fixed` (`#d5e3fd`, biru muda)? Harus konsisten dengan heatmap.
- [ ] Tab "Rekap WA" di shell mobile_tab: halaman permanen (selalu muncul) atau hanya muncul setelah voting dimulai / selesai?
- [ ] Apakah layar "Kunci Tanggal" juga menampilkan slot waktu dan lokasi voting (fitur Should/Could), atau cukup tanggal saja sesuai scope MVP?
