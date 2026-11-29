# Data Model & API Contract: Event / Bukber Coordinator

Nov 29, 2026 · @Muhammad Naufal Aulia

Dokumen ini adalah satu-satunya kesepakatan cara frontend dan backend berbicara. Frontend bisa membangun terhadap contoh response di sini sebelum backend selesai. Perubahan apa pun dilakukan lewat PR, bukan lewat chat saja (lihat Working Agreement).

## 1. Glosarium

| Istilah | Arti | Nama di kode |
| --- | --- | --- |
| Event | Acara yang dicari tanggalnya | `event` |
| Tanggal kandidat | Tanggal yang bisa dipilih; hanya ditentukan penyelenggara | `event_date` / `dates` |
| Peserta | Orang yang mengirim jawaban | `participant` |
| Jawaban | Pilihan satu peserta untuk satu tanggal | `response` / `answers` |
| State jawaban | Bisa, mungkin; kosong berarti tidak bisa | `yes`, `maybe`, (tidak disimpan) |
| Link peserta | URL publik event | `/e/{slug}` |
| Link admin | URL rahasia penyelenggara | `/e/{slug}/admin#{adminToken}` |
| Tanggal final | Tanggal yang ditetapkan penyelenggara | `final_date` / `finalDate` |
| Mode sembunyi | Peserta tidak melihat jawaban orang lain | `hide_responses` / `hideResponses` |
| Tanggal terbaik | Tanggal dengan dukungan terbanyak | `best` |

## 2. Model data

Relasi: `events` 1—N `event_dates`; `events` 1—N `participants`; `participants` 1—N `responses`; `event_dates` 1—N `responses`. Menghapus event menghapus semua turunannya (cascade).

```sql
create type event_status as enum ('open', 'closed', 'finalized');
create type answer_state as enum ('yes', 'maybe');

create table events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  admin_token_hash text not null,
  title varchar(80) not null,
  description varchar(300),
  hide_responses boolean not null default false,
  status event_status not null default 'open',
  final_date date,
  deadline_at timestamptz,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create index events_expires_at_idx on events (expires_at);

create table event_dates (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events(id) on delete cascade,
  date date not null,
  unique (event_id, date)
);

create table participants (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references events(id) on delete cascade,
  name varchar(30) not null,
  token_hash text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index participants_event_name_uq on participants (event_id, lower(name));

create table responses (
  participant_id uuid not null references participants(id) on delete cascade,
  event_date_id uuid not null references event_dates(id) on delete cascade,
  state answer_state not null,
  primary key (participant_id, event_date_id)
);
```

### Aturan bisnis

- Tanggal yang tidak dipilih peserta = tidak bisa; tidak ada baris di `responses`.
- `expires_at` = tanggal kandidat terakhir + 30 hari, dihitung saat event dibuat.
- Tanggal kandidat tidak boleh di masa lalu (acuan zona waktu WIB), unik, minimal 1 dan maksimal 60.
- Maksimal 50 peserta per event; nama unik per event tanpa membedakan huruf besar kecil.
- Jawaban hanya bisa dikirim atau diubah saat `status = open`.
- Transisi status: `open` → `closed` (manual) ; `open` atau `closed` → `finalized` (tanggal final harus salah satu tanggal kandidat) ; `closed` atau `finalized` → `open` lewat reopen, yang mengosongkan `final_date` (usulan, lihat Pertanyaan terbuka).
- Tanggal terbaik: urutkan per tanggal berdasarkan jumlah `yes` terbanyak, lalu jumlah `maybe` terbanyak. Semua tanggal yang seri di peringkat teratas dikembalikan di `best`. Tidak ada aturan lain.

## 3. Konvensi API

- Base path `/api/v1`; JSON UTF-8; field `camelCase`; tanggal `YYYY-MM-DD`; timestamp ISO 8601 UTC.
- Autentikasi lewat header, bukan cookie: `X-Admin-Token` untuk penyelenggara, `X-Participant-Token` untuk peserta. Token hanya dikembalikan sekali saat dibuat dan disimpan server dalam bentuk hash.
- CORS hanya mengizinkan origin frontend (konfigurasi).
- Slug event: 10 karakter acak URL-safe.
- Format error semua endpoint:

```json
{ "error": { "code": "EVENT_CLOSED", "message": "Voting sudah ditutup", "details": {} } }
```

## 4. Daftar endpoint

| Metode | Path | Akses | Fungsi | Story |
| --- | --- | --- | --- | --- |
| POST | `/events` | publik | Buat event | M1, M2, M4, M5 |
| GET | `/events/{slug}` | publik | Info event dan tanggal kandidat | M6 |
| POST | `/events/{slug}/participants` | publik | Kirim jawaban pertama (buat peserta) | M6 |
| GET | `/events/{slug}/participants/me` | peserta | Ambil jawaban sendiri untuk diisi ulang | M7 |
| PUT | `/events/{slug}/participants/me` | peserta | Ubah nama atau jawaban | M7 |
| GET | `/events/{slug}/results` | publik / admin | Hasil, sesuai mode privasi | M8, M9 |
| POST | `/events/{slug}/close` | admin | Tutup voting | M11 |
| POST | `/events/{slug}/reopen` | admin | Buka kembali voting | usulan |
| POST | `/events/{slug}/finalize` | admin | Tetapkan tanggal final | M10 |
| GET | `/health` | publik | Cek layanan hidup | - |

## 5. Contoh request dan response

### POST /events

```json
// request
{
  "title": "Bukber Angkatan",
  "description": "Cari hari yang cocok",
  "hideResponses": false,
  "dates": ["2027-02-20", "2027-02-21", "2027-02-27"]
}

// 201 response (adminToken hanya muncul di sini)
{
  "slug": "k3F9xQ2mPa",
  "adminToken": "<token acak>",
  "event": { "slug": "k3F9xQ2mPa", "title": "Bukber Angkatan", "status": "open" }
}
```

Range dipecah di frontend menjadi daftar tanggal harian sebelum dikirim; backend hanya menerima daftar tanggal.

### GET /events/{slug}

```json
{
  "slug": "k3F9xQ2mPa",
  "title": "Bukber Angkatan",
  "description": "Cari hari yang cocok",
  "status": "open",
  "finalDate": null,
  "hideResponses": false,
  "dates": ["2027-02-20", "2027-02-21", "2027-02-27"],
  "participantCount": 4
}
```

### POST /events/{slug}/participants

```json
// request: tanggal yang tidak ada di answers dianggap tidak bisa
{ "name": "Rina", "answers": { "2027-02-20": "yes", "2027-02-27": "maybe" } }

// 201 response (participantToken hanya muncul di sini; disimpan di perangkat)
{ "participantToken": "<token acak>", "participant": { "name": "Rina" } }
```

GET dan PUT `/participants/me` memakai header `X-Participant-Token`. GET mengembalikan `{ "name", "answers" }`; PUT menerima `{ "name"?, "answers" }` dan mengganti seluruh jawaban peserta tersebut.

### GET /events/{slug}/results

Mode terbuka (atau dengan `X-Admin-Token` yang sah):

```json
{
  "dates": [
    { "date": "2027-02-20", "yes": 3, "maybe": 1 },
    { "date": "2027-02-21", "yes": 1, "maybe": 0 }
  ],
  "best": ["2027-02-20"],
  "participants": [
    { "name": "Rina", "answers": { "2027-02-20": "yes" } }
  ]
}
```

Mode sembunyi untuk peserta: field `participants` hanya berisi `{ "name" }` tanpa `answers`. Penyaringan dilakukan di server, bukan di frontend.

### POST /events/{slug}/finalize

```json
// request (header X-Admin-Token)
{ "finalDate": "2027-02-20" }
// 200 response
{ "status": "finalized", "finalDate": "2027-02-20" }
```

`close` dan `reopen` tidak punya body dan mengembalikan `{ "status": "..." }`.

## 6. Kode error

| Code | HTTP | Kapan | Pesan UI (usulan) |
| --- | --- | --- | --- |
| `VALIDATION_ERROR` | 400 | Field tidak sesuai aturan; `details` memuat field yang salah | Ikuti pesan per field |
| `DATE_NOT_ALLOWED` | 400 | Tanggal jawaban atau tanggal final bukan tanggal kandidat | Tanggal ini tidak ada di pilihan |
| `DATE_RANGE_TOO_LARGE` | 400 | Lebih dari 60 tanggal kandidat | Maksimal 60 tanggal |
| `UNAUTHORIZED` | 401 | Token admin atau peserta hilang atau salah | Link ini tidak berlaku |
| `EVENT_NOT_FOUND` | 404 | Slug tidak ada atau event sudah dihapus | Event tidak ditemukan |
| `EVENT_CLOSED` | 409 | Mengirim atau mengubah jawaban saat tidak `open` | Voting sudah ditutup |
| `EVENT_FULL` | 409 | Peserta ke-51 | Event sudah penuh |
| `NAME_TAKEN` | 409 | Nama kembar di event yang sama | Nama ini sudah dipakai, tambah pembeda |
| `RATE_LIMITED` | 429 | Batas permintaan terlampaui | Terlalu banyak percobaan, coba lagi nanti |
| `INTERNAL_ERROR` | 500 | Kesalahan tak terduga | Ada masalah di server, coba lagi |

Frontend menampilkan pesan dari kolom terakhir; teks final ditentukan di dokumen microcopy nanti.

## 7. Batas dan konfigurasi

Semua angka berikut berada di satu file konfigurasi backend, bukan tersebar di kode.

| Konstanta | Nilai awal |
| --- | --- |
| `MAX_CANDIDATE_DATES` | 60 |
| `MAX_PARTICIPANTS` | 50 |
| `MAX_NAME_LENGTH` | 30 |
| `MAX_TITLE_LENGTH` | 80 |
| `MAX_DESCRIPTION_LENGTH` | 300 |
| `EVENT_CREATE_PER_HOUR_PER_IP` | 10 |
| `EVENT_RETENTION_DAYS_AFTER_LAST_DATE` | 30 |

Batas pengiriman jawaban per IP perlu diputuskan oleh backend saat implementasi.

## 8. Keamanan dan privasi

- Slug acak 10 karakter dan tidak ada endpoint yang mendaftar semua event, sehingga event tidak bisa ditebak atau di-scrape.
- Token admin dan peserta dibuat dari 32 byte acak dan disimpan sebagai hash; perbandingan dilakukan dengan cara aman terhadap serangan timing.
- Token admin berada di fragmen URL (setelah `#`) agar tidak ikut terkirim ke server, log, atau header referrer; frontend membacanya lalu mengirimnya lewat header.
- Halaman event diberi `noindex` agar tidak muncul di mesin pencari.
- Data pribadi hanya nama yang diketik peserta sendiri; tidak ada email, nomor telepon, atau akun.
- Rate limiting per IP untuk pembuatan event dan pengiriman jawaban; validasi panjang dan format semua input di server.
- Mode sembunyi dijamin di server: response API peserta tidak pernah memuat jawaban orang lain saat mode aktif.

## 9. Pertanyaan terbuka

- **Daftar yang belum mengisi tidak bisa dibuat.** Sistem baru mengenal peserta setelah ia mengirim jawaban, jadi story M9 di dokumen User Flow dan baris di Product Brief perlu diubah menjadi "siapa yang sudah mengisi". Alternatifnya penyelenggara memasukkan daftar undangan di awal, yang menambah kerumitan di UI dan di data model.
- **OG preview** butuh halaman event yang mengirim tag meta saat dibaca crawler WhatsApp. Cara paling mudah bergantung pada framework frontend; backend menyediakan data (judul, deskripsi) dan gambar.
- **Reopen**: apakah penyelenggara boleh membuka kembali voting yang sudah ditutup atau difinalkan? Usulan: boleh.
- **Hosting backend** dan driver database mengikuti pilihan bahasa backend (lihat Working Agreement).
