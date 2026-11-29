import {
  boolean,
  date,
  index,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

/**
 * Skema database anti-wacana.
 *
 * Sumber kebenaran: "Data Model & API Contract Event Bukber Coordinator.md".
 * Ubah skema lewat Drizzle, lalu jalankan `npm run db:generate` untuk
 * membuat file migrasi di folder drizzle/, dan `npm run db:migrate` untuk
 * menerapkannya. Jangan edit file migrasi yang sudah dibuat secara manual.
 */

// ---------------------------------------------------------------------------
// Enum
// ---------------------------------------------------------------------------

export const eventStatusEnum = pgEnum("event_status", [
  "open",
  "closed",
  "finalized",
]);

export const answerStateEnum = pgEnum("answer_state", ["yes", "maybe"]);

// ---------------------------------------------------------------------------
// Tabel
// ---------------------------------------------------------------------------

export const events = pgTable(
  "events",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull().unique(),
    /** Hash token admin; token asli hanya dikembalikan sekali saat dibuat. */
    adminTokenHash: text("admin_token_hash").notNull(),
    title: varchar("title", { length: 80 }).notNull(),
    description: varchar("description", { length: 300 }),
    hideResponses: boolean("hide_responses").notNull().default(false),
    status: eventStatusEnum("status")
      .notNull()
      .default("open"),
    finalDate: date("final_date"),
    deadlineAt: timestamp("deadline_at", { withTimezone: true }),
    /** Dihapus 30 hari setelah tanggal kandidat terakhir. */
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("events_expires_at_idx").on(t.expiresAt)],
);

export const eventDates = pgTable(
  "event_dates",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    date: date("date").notNull(),
  },
  (t) => [uniqueIndex("event_dates_event_date_uq").on(t.eventId, t.date)],
);

export const participants = pgTable(
  "participants",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    eventId: uuid("event_id")
      .notNull()
      .references(() => events.id, { onDelete: "cascade" }),
    name: varchar("name", { length: 30 }).notNull(),
    /** Hash token peserta; token asli hanya dikembalikan sekali saat dibuat. */
    tokenHash: text("token_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    uniqueIndex("participants_event_name_uq").on(t.eventId, t.name),
  ],
);

export const responses = pgTable(
  "responses",
  {
    participantId: uuid("participant_id")
      .notNull()
      .references(() => participants.id, { onDelete: "cascade" }),
    eventDateId: uuid("event_date_id")
      .notNull()
      .references(() => eventDates.id, { onDelete: "cascade" }),
    state: answerStateEnum("state").notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.participantId, t.eventDateId] }),
  ],
);

// ---------------------------------------------------------------------------
// Tipe relasional (untuk kenyamanan query di Drizzle)
// ---------------------------------------------------------------------------

export type Event = typeof events.$inferSelect;
export type EventDate = typeof eventDates.$inferSelect;
export type Participant = typeof participants.$inferSelect;
export type ResponseRow = typeof responses.$inferSelect;

export type EventInsert = typeof events.$inferInsert;
export type EventDateInsert = typeof eventDates.$inferInsert;
export type ParticipantInsert = typeof participants.$inferInsert;
export type ResponseInsert = typeof responses.$inferInsert;
