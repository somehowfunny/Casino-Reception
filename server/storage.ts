import {
  guests, entries, preferenceOptions,
  type Guest, type InsertGuest, type Entry, type InsertEntry,
  type PreferenceOption, type InsertPreferenceOption
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, ilike, gte, lt, count, sql } from "drizzle-orm";

export function getSpieltag(): { start: Date; end: Date } {
  const now = new Date();
  const today6am = new Date(now);
  today6am.setHours(6, 0, 0, 0);

  let start: Date;
  let end: Date;

  if (now >= today6am) {
    start = today6am;
    end = new Date(today6am);
    end.setDate(end.getDate() + 1);
  } else {
    start = new Date(today6am);
    start.setDate(start.getDate() - 1);
    end = today6am;
  }

  return { start, end };
}

export interface IStorage {
  getGuests(page?: number, limit?: number): Promise<{ guests: Guest[]; total: number; page: number; totalPages: number }>;
  getGuest(id: number): Promise<Guest | undefined>;
  getGuestCounts(): Promise<{ total: number; blocked: number }>;
  searchGuests(query: string, limit?: number): Promise<Guest[]>;
  createGuest(guest: InsertGuest): Promise<Guest>;
  updateGuest(id: number, guest: Partial<InsertGuest>): Promise<Guest | undefined>;
  checkKYC(firstName: string, lastName: string, dob: string): Promise<{ blocked: boolean; blockUntil?: string | null; blockReason?: string | null }>;
  getEntries(): Promise<Entry[]>;
  getEntriesWithGuests(limit?: number): Promise<Array<Entry & { guestFirstName: string; guestLastName: string }>>;
  getSpieltageEntriesWithGuests(): Promise<Array<Entry & { guestFirstName: string; guestLastName: string }>>;
  getBlockedGuests(): Promise<Guest[]>;
  getEntriesByGuest(guestId: number): Promise<Entry[]>;
  getSpieltageEntries(): Promise<Entry[]>;
  createEntry(entry: InsertEntry): Promise<Entry>;
  updateEntry(id: number, data: Partial<InsertEntry>): Promise<Entry | undefined>;
  getNewGuestsSpieltag(): Promise<Guest[]>;
  getNewPlayerCardsSpieltag(): Promise<Guest[]>;
  getPreferenceOptions(): Promise<PreferenceOption[]>;
  getPreferenceOptionsByCategory(category: number): Promise<PreferenceOption[]>;
  createPreferenceOption(option: InsertPreferenceOption): Promise<PreferenceOption>;
  deletePreferenceOption(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getGuests(page = 1, limit = 50): Promise<{ guests: Guest[]; total: number; page: number; totalPages: number }> {
    const offset = (page - 1) * limit;
    const [countResult] = await db.select({ value: count() }).from(guests);
    const total = countResult.value;
    const rows = await db.select().from(guests).orderBy(desc(guests.createdAt)).limit(limit).offset(offset);
    return { guests: rows, total, page, totalPages: Math.ceil(total / limit) };
  }

  async getGuestCounts(): Promise<{ total: number; blocked: number }> {
    const [totalResult] = await db.select({ value: count() }).from(guests);
    const [blockedResult] = await db.select({ value: count() }).from(guests).where(eq(guests.blocked, true));
    return { total: totalResult.value, blocked: blockedResult.value };
  }

  async getGuest(id: number): Promise<Guest | undefined> {
    const [guest] = await db.select().from(guests).where(eq(guests.id, id));
    return guest;
  }

  async searchGuests(query: string, limit = 50): Promise<Guest[]> {
    return db.select().from(guests).where(
      or(
        ilike(guests.firstName, `%${query}%`),
        ilike(guests.lastName, `%${query}%`),
        ilike(guests.idNumber, `%${query}%`),
        ilike(guests.email1, `%${query}%`),
        ilike(guests.addressCity, `%${query}%`),
        ilike(guests.mobileNumber, `%${query}%`)
      )
    ).orderBy(desc(guests.createdAt)).limit(limit);
  }

  async createGuest(guest: InsertGuest): Promise<Guest> {
    const [created] = await db.insert(guests).values(guest).returning();
    return created;
  }

  async updateGuest(id: number, data: Partial<InsertGuest>): Promise<Guest | undefined> {
    const [updated] = await db.update(guests).set(data).where(eq(guests.id, id)).returning();
    return updated;
  }

  async checkKYC(firstName: string, lastName: string, dob: string): Promise<{ blocked: boolean; blockUntil?: string | null; blockReason?: string | null }> {
    const [guest] = await db.select().from(guests).where(
      and(
        ilike(guests.firstName, firstName),
        ilike(guests.lastName, lastName),
        eq(guests.dateOfBirth, dob)
      )
    );
    if (guest && guest.blocked) {
      return { blocked: true, blockUntil: guest.blockUntil, blockReason: guest.blockReason };
    }
    return { blocked: false };
  }

  async getEntries(): Promise<Entry[]> {
    return db.select().from(entries).orderBy(desc(entries.entryTime)).limit(200);
  }

  async getEntriesWithGuests(limit = 200): Promise<Array<Entry & { guestFirstName: string; guestLastName: string }>> {
    const rows = await db
      .select({
        id: entries.id,
        guestId: entries.guestId,
        ticketNumber: entries.ticketNumber,
        ticketConfirmed: entries.ticketConfirmed,
        notes: entries.notes,
        entryTime: entries.entryTime,
        guestFirstName: guests.firstName,
        guestLastName: guests.lastName,
      })
      .from(entries)
      .innerJoin(guests, eq(entries.guestId, guests.id))
      .orderBy(desc(entries.entryTime))
      .limit(limit);
    return rows;
  }

  async getSpieltageEntriesWithGuests(): Promise<Array<Entry & { guestFirstName: string; guestLastName: string }>> {
    const { start, end } = getSpieltag();
    const rows = await db
      .select({
        id: entries.id,
        guestId: entries.guestId,
        ticketNumber: entries.ticketNumber,
        ticketConfirmed: entries.ticketConfirmed,
        notes: entries.notes,
        entryTime: entries.entryTime,
        guestFirstName: guests.firstName,
        guestLastName: guests.lastName,
      })
      .from(entries)
      .innerJoin(guests, eq(entries.guestId, guests.id))
      .where(and(gte(entries.entryTime, start), lt(entries.entryTime, end)))
      .orderBy(desc(entries.entryTime));
    return rows;
  }

  async getBlockedGuests(): Promise<Guest[]> {
    return db.select().from(guests).where(eq(guests.blocked, true)).orderBy(desc(guests.createdAt));
  }

  async getEntriesByGuest(guestId: number): Promise<Entry[]> {
    return db.select().from(entries).where(eq(entries.guestId, guestId)).orderBy(desc(entries.entryTime));
  }

  async getSpieltageEntries(): Promise<Entry[]> {
    const { start, end } = getSpieltag();
    return db.select().from(entries).where(
      and(gte(entries.entryTime, start), lt(entries.entryTime, end))
    ).orderBy(desc(entries.entryTime));
  }

  async createEntry(entry: InsertEntry): Promise<Entry> {
    const [created] = await db.insert(entries).values(entry).returning();
    return created;
  }

  async updateEntry(id: number, data: Partial<InsertEntry>): Promise<Entry | undefined> {
    const [updated] = await db.update(entries).set(data).where(eq(entries.id, id)).returning();
    return updated;
  }

  async getNewGuestsSpieltag(): Promise<Guest[]> {
    const { start, end } = getSpieltag();
    return db.select().from(guests).where(
      and(gte(guests.createdAt, start), lt(guests.createdAt, end))
    ).orderBy(desc(guests.createdAt));
  }

  async getNewPlayerCardsSpieltag(): Promise<Guest[]> {
    const { start, end } = getSpieltag();
    return db.select().from(guests).where(
      and(
        eq(guests.hasPlayerCard, true),
        gte(guests.playerCardIssuedAt, start),
        lt(guests.playerCardIssuedAt, end)
      )
    ).orderBy(desc(guests.playerCardIssuedAt));
  }

  async getPreferenceOptions(): Promise<PreferenceOption[]> {
    return db.select().from(preferenceOptions).orderBy(preferenceOptions.category, preferenceOptions.label);
  }

  async getPreferenceOptionsByCategory(category: number): Promise<PreferenceOption[]> {
    return db.select().from(preferenceOptions).where(eq(preferenceOptions.category, category)).orderBy(preferenceOptions.label);
  }

  async createPreferenceOption(option: InsertPreferenceOption): Promise<PreferenceOption> {
    const [created] = await db.insert(preferenceOptions).values(option).returning();
    return created;
  }

  async deletePreferenceOption(id: number): Promise<boolean> {
    const result = await db.delete(preferenceOptions).where(eq(preferenceOptions.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
