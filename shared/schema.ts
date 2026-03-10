import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp, serial, date, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const guests = pgTable("guests", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  dateOfBirth: date("date_of_birth").notNull(),
  nationality: text("nationality"),
  idType: text("id_type").notNull(),
  idNumber: text("id_number").notNull(),
  hasPlayerCard: boolean("has_player_card").default(false),
  playerLevel: text("player_level"),
  photo: text("photo"),
  notes: text("notes"),
  blocked: boolean("blocked").default(false),
  blockUntil: date("block_until"),
  blockReason: text("block_reason"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const entries = pgTable("entries", {
  id: serial("id").primaryKey(),
  guestId: integer("guest_id").notNull().references(() => guests.id),
  ticketNumber: text("ticket_number"),
  ticketConfirmed: boolean("ticket_confirmed").default(false),
  notes: text("notes"),
  entryTime: timestamp("entry_time").defaultNow(),
});

export const insertGuestSchema = createInsertSchema(guests).omit({
  id: true,
  createdAt: true,
});

export const insertEntrySchema = createInsertSchema(entries).omit({
  id: true,
  entryTime: true,
});

export type InsertGuest = z.infer<typeof insertGuestSchema>;
export type Guest = typeof guests.$inferSelect;
export type InsertEntry = z.infer<typeof insertEntrySchema>;
export type Entry = typeof entries.$inferSelect;
