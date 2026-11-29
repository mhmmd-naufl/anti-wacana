/**
 * Tipe-tipe request & response yang dipakai di seluruh endpoint.
 *
 * Sumber kebenaran: "Data Model & API Contract Event Bukber Coordinator.md".
 * Perubahan perilaku harus lewat PR pada dokumen kontrak, bukan di sini
 * secara diam-diam.
 */

import type { ApiErrorBody, ApiErrorCode } from "./error.js";

// ---------------------------------------------------------------------------
// Request
// ---------------------------------------------------------------------------

export interface CreateEventRequest {
  title: string;
  description?: string;
  hideResponses?: boolean;
  /** Daftar tanggal harian `YYYY-MM-DD`; frontend yang memecah range. */
  dates: string[];
}

export interface PostParticipantRequest {
  name: string;
  /** `date → state`; tanggal yang tidak disebut = tidak bisa. */
  answers: Record<string, "yes" | "maybe">;
}

export interface PutParticipantRequest {
  name?: string;
  answers: Record<string, "yes" | "maybe">;
}

export interface FinalizeRequest {
  finalDate: string; // `YYYY-MM-DD`
}

// ---------------------------------------------------------------------------
// Response
// ---------------------------------------------------------------------------

export interface EventSummary {
  slug: string;
  title: string;
  status: "open" | "closed" | "finalized";
}

export interface CreateEventResponse {
  slug: string;
  /** Token hanya dikembalikan di sini; simpan di perangkat penyelenggara. */
  adminToken: string;
  event: EventSummary;
}

export interface GetEventResponse {
  slug: string;
  title: string;
  description: string | null;
  status: "open" | "closed" | "finalized";
  finalDate: string | null;
  hideResponses: boolean;
  dates: string[];
  participantCount: number;
}

export interface CreateParticipantResponse {
  /** Token hanya dikembalikan di sini; simpan di perangkat peserta. */
  participantToken: string;
  participant: { name: string };
}

export interface GetMeResponse {
  name: string;
  answers: Record<string, "yes" | "maybe">;
}

export interface ResultDateRow {
  date: string;
  yes: number;
  maybe: number;
}

export interface ResultParticipantRow {
  name: string;
  answers?: Record<string, "yes" | "maybe">;
}

export interface ResultsResponse {
  dates: ResultDateRow[];
  /** Tanggal terbaik (seri peringkat teratas semua masuk). */
  best: string[];
  participants: ResultParticipantRow[];
}

export interface StatusResponse {
  status: "open" | "closed" | "finalized";
}

// ---------------------------------------------------------------------------
// Error
// ---------------------------------------------------------------------------

export interface ApiErrorResponse {
  error: ApiErrorBody;
}
