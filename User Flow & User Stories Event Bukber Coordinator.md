# User Flow & User Stories: Event / Bukber Coordinator

Nov 29, 2026 · @Muhammad Naufal Aulia

Dokumen ini menerjemahkan Product Brief v0.1 menjadi alur pemakaian dan cerita pengguna per prioritas. Penyelenggara membuat event dan menetapkan tanggal; peserta hanya mengisi ketersediaan. Semua batas angka mengikuti Product Brief dan disimpan sebagai konstanta konfigurasi.

## 1. Aktor

| Aktor | Akses | Cara masuk |
| --- | --- | --- |
| Penyelenggara | Membuat event, melihat semua jawaban, menutup voting, menetapkan tanggal final | Link admin rahasia (terpisah dari link peserta) |
| Peserta | Mengisi dan mengubah jawaban sendiri, melihat hasil (sesuai mode privasi) | Link event publik + token di perangkat |

Usulan: penyelenggara juga boleh mengisi jawaban lewat link peserta, diperlakukan seperti peserta biasa.

## 2. Alur penyelenggara: membuat event dan membagikan

1. Membuka halaman utama, mengetuk "Buat event".
2. Mengisi nama event (maks. 80 karakter) dan deskripsi opsional (maks. 300 karakter).
3. Memilih tanggal kandidat di kalender dengan tap (satu hari) atau drag (range); range dipecah menjadi tanggal harian. Maksimal 60 hari.
4. Memilih apakah pilihan peserta disembunyikan (default: terlihat).
5. Mengetuk "Buat". Sistem membuat event dengan slug acak dan link admin rahasia.
6. Layar sukses menampilkan tombol "Bagikan ke WhatsApp" (teks pembuka sudah terisi) dan tombol salin link; link admin ditampilkan terpisah dengan peringatan untuk menyimpannya.

Cabang dan kegagalan: tanggal kandidat kosong atau lebih dari 60 hari → pesan validasi di tempat; batas pembuatan event per IP tercapai → pesan "coba lagi nanti".

## 3. Alur peserta: mengisi ketersediaan

1. Membuka link dari grup WhatsApp (preview link menampilkan nama event).
2. Jika event ditutup atau kadaluarsa → langsung ke halaman status (lihat bagian 5).
3. Mengisi nama (maks. 30 karakter).
4. Mengetuk tanggal untuk memberi jawaban; tiap ketukan berputar: kosong → bisa → mungkin → kosong. Drag memilih banyak tanggal sekaligus dengan state yang sama.
5. Mengetuk "Kirim". Sistem menyimpan jawaban dan token peserta di perangkat.
6. Berpindah ke halaman hasil.

Cabang dan kegagalan: peserta ke-51 → pesan event penuh; nama kembar → minta menambah pembeda; peserta tidak memilih satu tanggal pun → konfirmasi "Kamu belum memilih tanggal apa pun, tetap kirim?".

## 4. Alur hasil dan penetapan tanggal

1. Peserta atau penyelenggara membuka halaman hasil.
2. Mode terbuka: heatmap per tanggal, daftar nama beserta jawabannya, dan tanggal terbaik di-highlight. Mode sembunyi: peserta hanya melihat data agregat (jumlah per tanggal) dan daftar siapa yang sudah mengisi, tanpa jawaban per orang.
3. Penyelenggara membuka link admin, memilih tanggal final, lalu mengetuk "Tetapkan".
4. Voting otomatis ditutup; halaman event menampilkan tanggal final dengan jelas.
5. Penyelenggara menyalin teks pengumuman (jika fitur Should dikerjakan) dan mengirimnya ke grup.

## 5. Alur peserta kembali dan kondisi khusus

| Situasi | Perilaku yang diharapkan |
| --- | --- |
| Peserta membuka link lagi di perangkat yang sama | Jawaban sebelumnya terisi; bisa diubah selama voting terbuka |
| Peserta membuka dari perangkat lain | Dianggap peserta baru; tidak bisa mengubah jawaban lama (tanpa akun) |
| Voting sudah ditutup | Halaman hasil dan tanggal final tampil; tidak bisa mengisi atau mengubah |
| Event kadaluarsa atau terhapus | Halaman "event tidak ditemukan" dengan tombol buat event baru |
| Link salah | Sama seperti event tidak ditemukan |

## 6. User stories: Must have (MVP)

| ID | Cerita | Kriteria penerimaan |
| --- | --- | --- |
| M1 | Sebagai penyelenggara, saya ingin membuat event dengan nama dan tanggal kandidat, agar grup bisa mulai memilih. | Event tersimpan dengan slug acak; validasi judul 80 dan deskripsi 300 karakter; tanggal kandidat minimal 1 dan maksimal 60 hari. |
| M2 | Sebagai penyelenggara, saya ingin memilih tanggal tunggal atau range lewat tap dan drag, agar tidak mengetik tanggal satu per satu. | Range dipecah menjadi tanggal harian; bisa membatalkan pilihan dengan tap ulang. |
| M3 | Sebagai penyelenggara, saya ingin membagikan event ke WhatsApp dalam satu ketukan, agar grup langsung membukanya. | Tombol membuka WhatsApp dengan teks siap pakai dan link; preview link menampilkan nama event. |
| M4 | Sebagai penyelenggara, saya ingin memiliki link admin yang terpisah, agar hanya saya yang bisa menutup voting dan menetapkan tanggal. | Link admin acak dan tidak bisa ditebak dari link peserta; ditampilkan sekali setelah event dibuat dengan tombol salin. |
| M5 | Sebagai penyelenggara, saya ingin menyembunyikan pilihan peserta lain, agar peserta yang tidak nyaman tetap mau menjawab. | Toggle saat membuat event; saat aktif, API untuk peserta hanya mengembalikan data agregat, bukan pilihan per orang. |
| M6 | Sebagai peserta, saya ingin mengisi nama lalu mengetuk tanggal yang cocok, agar menjawab hanya butuh beberapa detik. | Tanpa login; nama maks. 30 karakter; 3 state per tanggal; drag memilih banyak tanggal. |
| M7 | Sebagai peserta, saya ingin mengubah jawaban saya nanti, agar bisa menyesuaikan kalau jadwal berubah. | Token di perangkat mengenali peserta; jawaban terisi otomatis; perubahan hanya selama voting terbuka. |
| M8 | Sebagai peserta, saya ingin melihat hasil dalam bentuk heatmap, agar tahu tanggal mana yang paling ramai. | Heatmap per tanggal dengan legenda warna; tanggal terbaik di-highlight; tampil benar di layar HP kecil. |
| M9 | Sebagai peserta, saya ingin melihat siapa yang belum mengisi, agar bisa mengingatkan di grup. | Daftar sudah mengisi; tersedia di kedua mode privasi. |
| M10 | Sebagai penyelenggara, saya ingin menetapkan tanggal final, agar grup tahu keputusannya. | Hanya via link admin; setelah ditetapkan voting ditutup dan tanggal tampil jelas di halaman event. |
| M11 | Sebagai penyelenggara, saya ingin menutup voting secara manual, agar jawaban tidak berubah setelah keputusan. | Aksi di halaman admin; peserta melihat status ditutup. |
| M12 | Sebagai sistem, saya ingin membatasi event, peserta, dan permintaan, agar layanan tidak disalahgunakan. | Maks. 50 peserta per event, rate limit pembuatan event per IP, semua batas dari konfigurasi. |

## 7. User stories: Should have

| ID | Cerita | Kriteria penerimaan |
| --- | --- | --- |
| S1 | Sebagai penyelenggara, saya ingin menyalin teks pengumuman tanggal final, agar mudah ditempel ke grup. | Tombol salin dengan teks yang memuat nama event dan tanggal final. |
| S2 | Sebagai peserta, saya ingin menambahkan tanggal final ke kalender, agar tidak lupa. | File .ics atau tautan Google Calendar dari halaman event. |
| S3 | Sebagai penyelenggara, saya ingin menetapkan batas waktu voting, agar tidak menunggu tanpa ujung. | Voting menutup otomatis pada waktu yang ditentukan. |
| S4 | Sebagai penyelenggara, saya ingin preset rentang tanggal Ramadan, agar tidak memilih manual. | Pilihan cepat untuk rentang yang sudah terisi, tetap bisa diubah. |
| S5 | Sebagai sistem, saya ingin menghapus event kadaluarsa, agar database tetap kecil. | Event dihapus 30 hari setelah tanggal kandidat terakhir. |

## 8. Pertanyaan terbuka

- Jika penyelenggara kehilangan link admin, apakah ada cara memulihkan? Usulan MVP: tidak ada; tampilkan peringatan jelas saat link admin pertama kali muncul, dan simpan juga di perangkat yang sama.
- Setelah voting ditutup, bolehkah penyelenggara membukanya lagi? Usulan: boleh, lewat link admin.
- Bolehkah penyelenggara mengubah tanggal kandidat setelah ada yang menjawab? Usulan MVP: tidak; hanya bisa buat event baru, supaya jawaban lama tidak menjadi tidak valid.
- Peserta yang pindah perangkat tidak bisa mengubah jawaban lama; apakah ini diterima untuk MVP? Usulan: ya, dicatat sebagai batasan yang diketahui.
