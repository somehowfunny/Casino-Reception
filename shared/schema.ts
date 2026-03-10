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
  address: text("address"),
  addressCity: text("address_city"),
  addressPostalCode: text("address_postal_code"),
  addressCountry: text("address_country"),
  mobilePrefix: text("mobile_prefix"),
  mobileNumber: text("mobile_number"),
  phonePrefix: text("phone_prefix"),
  phoneNumber: text("phone_number"),
  email1: text("email_1"),
  email2: text("email_2"),
  preference1: text("preference_1"),
  preference2: text("preference_2"),
  preference3: text("preference_3"),
  preference4: text("preference_4"),
  hasPlayerCard: boolean("has_player_card").default(false),
  playerLevel: text("player_level"),
  playerCardIssuedAt: timestamp("player_card_issued_at"),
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

export const preferenceOptions = pgTable("preference_options", {
  id: serial("id").primaryKey(),
  category: integer("category").notNull(),
  label: text("label").notNull(),
  value: text("value").notNull(),
});

export const insertGuestSchema = createInsertSchema(guests).omit({
  id: true,
  createdAt: true,
});

export const insertEntrySchema = createInsertSchema(entries).omit({
  id: true,
  entryTime: true,
});

export const insertPreferenceOptionSchema = createInsertSchema(preferenceOptions).omit({
  id: true,
});

export type InsertGuest = z.infer<typeof insertGuestSchema>;
export type Guest = typeof guests.$inferSelect;
export type InsertEntry = z.infer<typeof insertEntrySchema>;
export type Entry = typeof entries.$inferSelect;
export type PreferenceOption = typeof preferenceOptions.$inferSelect;
export type InsertPreferenceOption = z.infer<typeof insertPreferenceOptionSchema>;
