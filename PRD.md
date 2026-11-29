# PRD: anti-wacana

Versi 1.0 · 29 November 2026 · Owner: Naufal (backend) & Haikal (frontend)

anti-wacana adalah web app mobile-first untuk menentukan tanggal acara bersama (bukber, nongkrong, rapat kecil) di grup WhatsApp. Satu orang membuat event, membagikan link, lalu sekitar 10 orang membuka link dan mengetuk tanggal yang cocok. Tanpa login, tanpa ketik banyak, dan nyaman di HP.

## 1. Latar belakang dan masalah

Menentukan tanggal di grup WA berantakan: pesan menumpuk, orang menjawab "gas" tanpa tanggal jelas, dan penyelenggara merekap manual. Tools yang ada (When2meet, Doodle, dan sejenisnya) berbahasa Inggris, UI berat di HP, atau meminta akun. Poll bawaan WhatsApp sudah cukup untuk 3-5 tanggal di grup kecil, tetapi opsinya diketik satu per satu, jumlahnya terbatas, jawabannya hanya ya/tidak, dan hasilnya tanpa heatmap. anti-wacana mengisi celah saat tanggal kandidat banyak dan belum jelas (misalnya "kapan bulan Ramadan ini?").

## 2. Tujuan dan metrik sukses

### Tujuan produk

- Membuat event dan mendapat link siap dibagikan dalam < 1 menit.
- 70% peserta yang membuka link menyelesaikan voting.
- Jumlah event dengan tanggal final yang ditetapkan selama Ramadan 2027 (target angka disepakati bersama).

### Metrik

| Metrik | Target | Cara ukur |
| --- | --- | --- |
| Waktu dari buka web sampai link siap dibagikan | < 1 menit | Timing di halaman sukses |
| % peserta yang membuka link lalu menyelesaikan voting | 70% | Peserta submit / peserta buka |
| Event dengan tanggal final ditetapkan | TBD (disepakati berdua) | Hitung event dengan `final_date` tidak null |

## 3. Pengguna dan persona

| Persona | Deskripsi | Kebutuhan utama |
| --- | --- | --- |
| Penyelenggara | Orang yang "ketiban" mengatur acara di sebuah grup | Buat event cepat, lihat tanggal terbaik, tetapkan final, share ke WA 1 ketukan |
| Peserta | Anggota grup yang membuka link dari WA | Menjawab dalam beberapa ketukan, ubah jawaban nanti, lihat hasil |
| Peserta yang ingin privasi | Tidak nyaman namanya terlihat dengan jawabannya | Hasil agregat saja (mode sembunyi), tetap bisa menjawab jujur |

Pasar awal: pengguna Indonesia, puncak kebutuhan saat Ramadan 2027.

## 4. Ruang lingkup MVP

### Must have

| ID | Fitur | Kriteria selesai |
| --- | --- | --- |
| F1 | Buat event: nama, deskripsi opsional, tanggal kandidat | Penyelenggara memilih tanggal tunggal atau range; range dipecah jadi tanggal harian; maks 60 hari |
| F2 | Share ke WhatsApp 1 ketukan | Teks pembuka siap pakai + link; OG preview menampilkan nama event |
| F3 | Halaman voting | Peserta mengisi nama (maks 30 karakter), memilih per tanggal dengan 3 state (bisa / mungkin / tidak bisa) via tap atau drag-select |
| F4 | Edit jawaban sendiri | Identitas peserta lewat token di perangkat, tanpa akun; hanya selama voting terbuka |
| F5 | Halaman hasil | Heatmap per tanggal, daftar sudah/belum mengisi, tanggal terbaik di-highlight |
| F6 | Link admin | Penyelenggara menutup voting dan menetapkan tanggal final; link acak tidak bisa ditebak |
| F7 | Privasi per event | Default terbuka; toggle "sembunyikan pilihan peserta"; jika aktif, peserta hanya melihat agregat (disaring di server) |
| F8 | Batas & proteksi | Maks 50 peserta per event; rate limit pembuatan event ~10 per jam per IP; event terhapus 30 hari setelah tanggal kandidat terakhir |

### Should have (jika waktu cukup)

- Konfirmasi tanggal final: tombol salin teks pengumuman untuk grup
- Tombol "Tambah ke kalender" (.ics / Google Calendar)
- Deadline voting dan auto-tutup
- Preset rentang tanggal Ramadan
- Pembersihan otomatis event kadaluarsa

### Could have (setelah rilis)

Slot waktu per tanggal, voting lokasi, pengingat peserta, dark mode, bahasa Inggris.

### Won't have (sengaja ditunda)

Login/akun, notifikasi push, chat, split bill/pembayaran, integrasi langsung ke WhatsApp API, peserta menambah tanggal kandidat sendiri.

## 5. Alur utama

### 5.1 Penyelenggara membuat dan membagikan event

1. Membuka halaman utama → "Buat event".
2. Mengisi nama (maks 80) dan deskripsi opsional (maks 300).
3. Memilih tanggal kandidat: tap (satu hari) atau drag (range); range dipecah per hari; maks 60 hari.
4. Memilih mode privasi (default: terbuka).
5. Mengetuk "Buat". Sistem membuat event dengan slug acak + link admin rahasia.
6. Layar sukses: tombol "Bagikan ke WhatsApp" (teks sudah terisi), tombol salin link, link admin dengan peringatan untuk menyimpannya.

Cabang: tanggal kosong / > 60 hari → validasi in-place; rate limit tercapai → "coba lagi nanti".

### 5.2 Peserta mengisi ketersediaan

1. Membuka link dari grup WA (preview menampilkan nama event).
2. Event tertutup / kadaluarsa → langsung halaman status.
3. Mengisi nama (maks 30 karakter).
4. Mengetuk tanggal: tiap ketukan berputar kosong → bisa → mungkin → tidak bisa → kosong. Drag memilih banyak tanggal sekaligus.
5. Mengetuk "Kirim". Jawaban + token peserta disimpan di perangkat.
6. Berpindah ke halaman hasil.

Cabang: peserta ke-51 → event penuh; nama kembar → minta pembeda; tidak memilih apa pun → konfirmasi "Kamu belum memilih tanggal apa pun, tetap kirim?".

### 5.3 Hasil dan penetapan tanggal

1. Peserta / penyelenggara membuka halaman hasil.
2. Mode terbuka: heatmap, daftar nama + jawaban, tanggal terbaik di-highlight. Mode sembunyi: agregat per tanggal + daftar siapa yang sudah mengisi, tanpa jawaban per orang.
3. Penyelenggara membuka link admin, memilih tanggal final, "Tetapkan" → voting tertutup otomatis, tanggal final tampil jelas.
4. (Should) Menyalin teks pengumuman dan mengirim ke grup.

### 5.4 Kondisi khusus

| Situasi | Perilaku |
| --- | --- |
| Peserta buka link lagi di perangkat sama | Jawaban terisi otomatis; bisa diubah selama voting terbuka |
| Buka dari perangkat lain | Dianggap peserta baru; jawaban lama tidak bisa diubah |
| Voting ditutup | Hasil + tanggal final tampil; tidak bisa mengisi/ubah |
| Event kadaluarsa / terhapus / link salah | Halaman "event tidak ditemukan" + CTA buat event baru |

## 6. Aturan bisnis dan batas

| Aturan | Nilai |
| --- | --- |
| Rentang tanggal kandidat | Maks 60 hari |
| Peserta per event | Maks 50 |
| Nama peserta | Maks 30 karakter |
| Judul / deskripsi event | Maks 80 / 300 karakter |
| Rate limit pembuatan event | ~10 per jam per IP |
| Masa hidup event | Dihapus 30 hari setelah tanggal kandidat terakhir |
| Jenis jawaban | 3 state: bisa / mungkin / tidak bisa |
| Penentu tanggal final | Penyelenggara |
| Tanggal kandidat setelah event dibuat | Tidak bisa diubah; buat event baru |
| Penyelenggara kehilangan link admin | Tidak ada pemulihan (MVP); peringatan jelas saat link pertama muncul, disimpan di perangkat yang sama |
| Buka lagi voting setelah ditutup | Boleh, via link admin |

Semua angka disimpan sebagai konstanta konfigurasi, bukan hardcode tersebar.

## 7. Keputusan yang sudah terkunci

| Topik | Keputusan |
| --- | --- |
| Database | Neon (Postgres) |
| Workspace | Notion (progres, acuan, dokumen) |
| Visibilitas pilihan | Transparan default, opsi sembunyi per event |
| Bahasa UI | Indonesia |
| Login | Tidak ada (token perangkat) |
| Nama produk | anti-wacana |

## 8. Non-functional requirements

- Mobile-first: semua keputusan layout dari layar 360px ke atas.
- Performa: cold start database (Neon scale-to-zero) ditangani dengan loading state yang baik.
- Privasi: data pribadi hanya nama yang diketik peserta; tanpa email, telepon, atau akun.
- Proteksi: rate limit pembuatan event, validasi server-side untuk semua batas.
- OG preview: meta tag dinamis per event (fallback: judul statis).
- Aksesibilitas: state jawaban ditunjukkan lewat warna + label, bukan warna saja.

## 9. Risiko

| Risiko | Mitigasi |
| --- | --- |
| Kompetitor sudah ada | Diferensiasi harus terasa dalam 10 detik pertama |
| Musiman | Rilis sebelum Ramadan 2027 (target 24 Januari) |
| Scope creep | Titik cek di roadmap; potong scope, bukan tenggat |
| Cold start Neon | Loading state, cache ringan bila perlu |
| Poll WA sudah cukup untuk kasus kecil | Pesan produk fokus ke kasus tanggal banyak/tidak jelas |

## 10. Rilis dan timeline

- Beta di satu grup nyata: ~10 Januari 2027.
- Rilis publik: 24 Januari 2027.
- Siap Ramadan: buffer sampai 7 Februari 2027.
- Detail milestone dan rencana per minggu: lihat `Roadmap & Task Breakdown Event Bukber Coordinator.md`.

## 11. Pertanyaan terbuka

- Target angka metrik sukses ke-3 (event dengan tanggal final).
- Nama domain final.
- Framework frontend (keputusan Haikal, minggu 1).
- Platform hosting backend dan frontend.
- Identitas visual final (lihat Design Brief untuk Stitch).
