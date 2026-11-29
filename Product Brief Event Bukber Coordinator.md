# Product Brief: Event / Bukber Coordinator

Draft v0.1 · 29 November 2026 · Tim: Naufal (backend) & Haikal (frontend)

Nama produk: *belum ditentukan (TBD)*

## 1. Ringkasan

Web app ringan untuk menentukan tanggal acara bersama (bukber, nongkrong, rapat kecil) di grup WhatsApp. Satu orang membuat event, membagikan link, lalu sekitar 10 orang membuka link dan mengetuk tanggal yang cocok. Tanpa login, tanpa ketik banyak, dan nyaman di HP.

## 2. Masalah

Menentukan tanggal di grup WA itu berantakan: pesan menumpuk, orang menjawab "gas" tanpa tanggal jelas, dan penyelenggara harus merekap manual. Tools yang ada (When2meet, Doodle, dan sejenisnya) berbahasa Inggris, UI-nya berat di HP, atau meminta akun.

## 3. Target pengguna

- **Penyelenggara**: orang yang "ketiban" mengatur acara di sebuah grup. Butuh cara cepat membuat event dan melihat tanggal terbaik.
- **Peserta**: anggota grup (kampus, kantor, keluarga, komunitas) yang membuka link dari WA dan ingin menjawab dalam beberapa ketukan.
- Pasar awal: pengguna Indonesia, dengan puncak kebutuhan saat Ramadan (bukber).

## 4. Value proposition

"Buat event, kirim link ke grup, selesai dalam hitungan menit."

Pembeda dari kompetitor:

- Mobile-first: tap dan drag untuk memilih tanggal, minim mengetik
- Bahasa Indonesia dan konteks bukber / nongkrong
- Tanpa login
- Share ke WA dalam 1 ketukan, dengan preview link yang menarik
- Tiga pilihan jawaban (bisa / mungkin / tidak bisa) supaya hasil lebih jujur

Pembanding terdekat adalah poll bawaan WhatsApp. Poll WA sudah cukup untuk 3-5 tanggal di grup kecil, tetapi opsinya diketik satu per satu dan jumlahnya terbatas (sekitar 12 opsi; perlu diverifikasi), jawabannya hanya ya/tidak, hasilnya tanpa heatmap atau tanggal terbaik, dan mudah tenggelam di chat. Produk ini diposisikan untuk saat tanggalnya banyak dan belum jelas (misalnya "kapan bulan Ramadan ini?"), dan melengkapi WhatsApp karena hasilnya dibagikan lewat link ke grup, bukan menggantikannya.

## 5. Cakupan MVP

### Must have

1. **Buat event**: nama, deskripsi opsional, dan tanggal kandidat. Penyelenggara bisa memilih tanggal tunggal atau range; range hanya jalan pintas yang dipecah menjadi tanggal harian (peserta tetap memilih per hari).
2. **Share ke WhatsApp 1 ketukan**, dengan teks pembuka siap pakai dan OG preview dinamis.
3. **Halaman voting**: peserta mengisi nama lalu memilih per tanggal dengan 3 state (bisa / mungkin / tidak bisa), lewat tap atau drag-select.
4. **Edit jawaban sendiri**: identitas peserta disimpan lewat token di perangkat, tanpa akun.
5. **Halaman hasil**: heatmap per tanggal, daftar sudah / belum mengisi, dan highlight tanggal terbaik.
6. **Link admin** untuk penyelenggara: menutup voting dan menetapkan tanggal final.
7. **Privasi per event**: pilihan peserta terlihat oleh semua secara default; penyelenggara bisa mengaktifkan opsi "sembunyikan pilihan peserta lain". Jika aktif, peserta hanya melihat data agregat, dan penyaringan dilakukan di server.

### Should have (jika waktu cukup)

- Konfirmasi tanggal final dengan tombol salin teks pengumuman untuk grup
- Tombol "Tambah ke kalender" (.ics / Google Calendar)
- Deadline voting dan auto-tutup
- Preset konteks bukber (rentang tanggal Ramadan)
- Pembersihan otomatis event kadaluarsa

### Could have (setelah rilis)

Slot waktu per tanggal, voting lokasi, pengingat peserta, dark mode, bahasa Inggris.

### Won't have (sengaja ditunda)

Login / akun, notifikasi push, chat, split bill / pembayaran, integrasi langsung ke WhatsApp API, peserta menambah tanggal kandidat sendiri.

## 6. Keputusan yang sudah terkunci

| Topik | Keputusan |
| --- | --- |
| Visibilitas pilihan | Transparan secara default, dengan opsi sembunyikan per event |
| Penentu tanggal final | Penyelenggara |
| Jenis jawaban | 3 state: bisa / mungkin / tidak bisa |
| Tanggal kandidat | Hanya ditentukan penyelenggara |
| Range tanggal | Jalan pintas input, dipecah jadi tanggal harian |
| Database | Neon (Postgres) |
| Workspace | Notion (progres, acuan, dokumen) |

## 7. Batasan awal (usulan, disimpan sebagai konstanta konfigurasi)

- Rentang tanggal kandidat: maksimal 60 hari
- Peserta per event: maksimal 50
- Nama peserta: maksimal 30 karakter
- Judul / deskripsi event: maksimal 80 / 300 karakter
- Pembuatan event: sekitar 10 per jam per IP
- Masa hidup event: dihapus 30 hari setelah tanggal kandidat terakhir

## 8. Pembagian peran

- **Backend (Naufal)**: API dan validasi, skema database Neon, rate limiting, logika tanggal terbaik, penyaringan data untuk mode sembunyi, OG preview dinamis, pembersihan event kadaluarsa.
- **Frontend (Haikal)**: halaman buat event, voting, dan hasil; grid tanggal dengan tap dan drag; heatmap; alur share ke WA; loading state yang rapi.
- **Bersama**: kontrak API, wireframe, keputusan UX.

## 9. Metrik sukses (usulan, perlu disepakati)

- Waktu dari membuka web sampai link event siap dibagikan: di bawah 1 menit
- Persentase peserta yang membuka link lalu menyelesaikan voting: target awal 70%
- Jumlah event yang dibuat selama Ramadan 2027 (angka target kita tentukan bersama)
- Event dengan tanggal final yang ditetapkan: ukuran apakah produk benar-benar menyelesaikan masalah

## 10. Timeline kasar

Ramadan 2027 diperkirakan mulai 8 Februari 2027 (menunggu penetapan resmi pemerintah lewat Sidang Isbat). Target MVP live: **24 Januari 2027 (beta di satu grup nyata sekitar 10 Januari)**. Rincian milestone per minggu akan disusun di dokumen Roadmap.

## 11. Risiko utama

- **Kompetitor sudah ada**: diferensiasi harus terasa langsung dalam 10 detik pertama pemakaian.
- **Musiman**: momentum bergantung pada rilis sebelum Ramadan.
- **Scope creep**: godaan menambah fitur Should / Could sebelum Must selesai.
- **Cold start database** (Neon scale-to-zero): request pertama setelah idle bisa lebih lambat; perlu loading state yang baik.
- **Monetisasi lemah**: untuk saat ini diperlakukan sebagai proyek portofolio, pembelajaran, dan produk viral.

* **Poll WhatsApp sudah cukup untuk kasus sederhana**: jika tanggal kandidat sedikit dan grup kecil, orang tidak punya alasan pindah. Nilai produk ada di kasus tanggal banyak dan belum jelas, jadi pesan produk harus menonjolkan itu.

## 12. Pertanyaan terbuka

- Nama produk dan identitas visual
- Framework frontend yang dipakai
- Platform hosting backend
- Target angka pada metrik sukses
