# Design Brief: anti-wacana

Untuk Stitch (AI UI design) · Disusun dari Product Brief, User Flow, dan Data Model & API Contract · 29 November 2026

Nama produk: **anti-wacana** — web app mobile-first untuk menentukan tanggal acara bersama (bukber, nongkrong, rapat kecil) di grup WhatsApp. Tanpa login, jawaban cukup beberapa ketukan, dan hasil bisa dibagikan balik ke grup lewat link.

## 1. Tujuan desain

- Menyelesaikan masalah "kapan bukbernya?" di grup WA dengan alur sependek mungkin: buat event → share link → peserta tap tanggal → hasil heatmap → tanggal final.
- Terasa cepat dan ringan di HP: minimal mengetik, tap dan drag untuk memilih tanggal, feedback instan di setiap ketukan.
- Membangun kepercayaan: peserta tahu datanya privasi apa yang mereka lihat (mode terbuka vs sembunyi), dan penyelenggara memegang kendali penuh (tutup voting, tetapkan tanggal).
- Tampilan yang enak dibagikan: OG preview link yang menarik, karena link itulah yang beredar di grup WA.

## 2. Persona dan skenario kunci

| Persona | Skenario | Butuh |
| --- | --- | --- |
| Penyelenggara (Naufal di sebuah grup) | "Bulan depan bukber, tapi kapan?" | Buat event + tanggal kandidat dalam < 1 menit, share ke WA 1 ketukan, lihat tanggal terbaik, tetapkan final |
| Peserta (anggota grup) | Menerima link dari WA di HP | Isi nama (1 ketukan), tap tanggal yang cocok, selesai dalam hitungan detik |
| Peserta yang tidak nyaman namanya terlihat | Event dengan mode sembunyi aktif | Lihat hasil agregat saja, tetap bisa menjawab jujur |

## 3. Halaman yang perlu didesain (prioritas tinggi)

1. **Landing / halaman utama** — satu CTA besar "Buat event", tone ramah berbahasa Indonesia, satu kalimat value prop ("Buat event, kirim link ke grup, selesai dalam hitungan menit").
2. **Buat event (penyelenggara)** — form nama event, deskripsi opsional, kalender tanggal kandidat (tap satu hari / drag range, maks 60 hari), toggle privasi pilihan peserta, tombol "Buat".
3. **Layar sukses event baru** — link event + tombol "Bagikan ke WhatsApp", link admin terpisah dengan peringatan jelas untuk menyimpannya, tombol salin.
4. **Halaman voting (peserta)** — input nama (maks 30 karakter), grid tanggal dengan 3 state (bisa / mungkin / tidak bisa) via tap dan drag-select, tombol "Kirim". State kosong → konfirmasi "Kamu belum memilih tanggal apa pun, tetap kirim?".
5. **Halaman hasil** — heatmap per tanggal dengan legenda warna, tanggal terbaik di-highlight, daftar sudah / belum mengisi, mode terbuka (nama + jawaban) vs mode sembunyi (agregat saja).
6. **Halaman admin (penyelenggara)** — status event, aksi tutup voting, tetapkan tanggal final, status setelah ditutup.
7. **Kondisi khusus** — event ditutup / kadaluarsa / tidak ditemukan (dengan CTA "Buat event"), event penuh (50 peserta), nama kembar, rate limit.

## 4. Prinsip desain

- Mobile-first: semua keputusan layout dimulai dari layar HP kecil; versi desktop adalah bonus.
- Tap, jangan ketik: input terkecil mungkin (nama 1 field, tanggal via grid).
- Tiga state jawaban, bukan ya/tidak: "bisa / mungkin / tidak bisa" harus terbaca sekilas lewat warna.
- Prinsip ke-10 detik: nilai produk harus terasa langsung saat link dibuka dari WA.
- Jujur soal privasi: label mode terbuka/sembunyi terlihat di halaman hasil, tidak tersembunyi.
- Satu warna aksen untuk tanggal terbaik, bukan banyak warna yang membingungkan.

## 5. Gaya visual (usulan awal, terbuka)

- Tone: hangat dan kasual (konteks bukber / nongkrong), bukan korporat; boleh pakai sedikit humor ringan dalam copywriting.
- Bahasa: Indonesia di semua antarmuka.
- Tipografi: satu keluarga sans-serif modern, kontras kuat antar heading dan label tanggal.
- Warna: netral hangat untuk latar; warna aksen untuk "bisa" (hijau), "mungkin" (kuning/amber), "tidak bisa" (merah lembut); tanggal terbaik di-highlight dengan aksen yang lebih kuat.
- Grid tanggal: sel persegi, label hari + tanggal jelas, state ditunjukkan lewat kombinasi warna dan label (bukan warna saja, untuk aksesibilitas).
- Komponen: button besar dan mudah dijangkau jempol, form minimal, feedback animasi singkat saat tap.
- OG preview: kartu dengan nama event + heatmap mini atau tanggal terbaik, agar menarik di chat WA.

## 6. Interaksi kunci

| Interaksi | Perilaku |
| --- | --- |
| Tap tanggal (voting) | Berputar: kosong → bisa → mungkin → tidak bisa → kosong |
| Drag di grid (voting) | Pilih banyak tanggal sekaligus dengan state yang sama |
| Tap ulang tanggal yang dipilih | Batalkan / reset ke kosong |
| Share ke WA | Buka WhatsApp dengan teks pembuka + link, dalam 1 ketukan |
| Peserta kembali (perangkat sama) | Jawaban terisi otomatis lewat token di perangkat |
| Tetapkan tanggal final (admin) | Voting tertutup otomatis; tanggal final tampil jelas di halaman event |

## 7. Batasan dan aturan

- Nama peserta maks 30 karakter; judul event 80; deskripsi 300.
- Rentang tanggal kandidat maks 60 hari; peserta per event maks 50.
- Tanpa login — identitas peserta hanya lewat token perangkat.
- Penyelenggara tidak bisa menambah tanggal kandidat setelah event dibuat; jika perlu, buat event baru.

## 8. Daftar cek keluaran untuk Stitch

- [ ] Laying out semua 7 halaman di atas, mulai dari layar voting dan hasil (paling berisiko)
- [ ] Komponen grid tanggal dengan demo 3 state + drag-select
- [ ] Heatmap hasil dengan legenda dan highlight tanggal terbaik
- [ ] Kartu OG preview untuk link event
- [ ] State: kosong, error, loading, event penuh, event ditutup
- [ ] Semua copy dalam bahasa Indonesia, tone kasual
- [ ] Uji keterbacaan di lebar layar 360px

## 9. Pertanyaan terbuka untuk desainer

- Identitas visual anti-wacana: pilih satu palet aksen utama (usulan: hijau + amber) dan logotype sederhana.
- Apakah heatmap per tanggal perlu versi yang bisa diskrol horizontal untuk rentang 60 hari?
- Level humor dalam copywriting: dari "kasual sopan" sampai "gaul penuh".
- Apakah tanggal terbaik perlu penjelasan singkat di UI (mis. "paling banyak yang bisa, paling sedikit yang tidak").
