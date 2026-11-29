/**
 * Konfigurasi terpusat anti-wacana.
 *
 * Semua batas dan angka aturan bisnis hidup di sini — satu-satunya tempat.
 * Jangan sebar konstanta ini ke file lain; import dari modul ini.
 * Nilai awal mengikuti PRD.md (bagian 6) dan Data Model & API Contract
 * (bagian 7, "Batas dan konfigurasi").
 */

export const limits = {
  /** Batas maksimal jumlah tanggal kandidat per event. */
  MAX_CANDIDATE_DATES: 60,
  /** Batas maksimal jumlah peserta per event. */
  MAX_PARTICIPANTS: 50,
  /** Batas maksimal panjang nama peserta. */
  MAX_NAME_LENGTH: 30,
  /** Batas maksimal panjang judul event. */
  MAX_TITLE_LENGTH: 80,
  /** Batas maksimal panjang deskripsi event. */
  MAX_DESCRIPTION_LENGTH: 300,
  /** Batas pembuatan event per IP per jam. */
  EVENT_CREATE_PER_HOUR_PER_IP: 10,
  /** Masa hidup event: dihapus N hari setelah tanggal kandidat terakhir. */
  EVENT_RETENTION_DAYS_AFTER_LAST_DATE: 30,
} as const;

export type Limits = (typeof limits)[keyof typeof limits];

/** Panjang slug acak untuk event (URL-safe). */
export const SLUG_LENGTH = 10;

/** Panjang token acak untuk admin & peserta, dalam byte. */
export const TOKEN_BYTES = 32;
