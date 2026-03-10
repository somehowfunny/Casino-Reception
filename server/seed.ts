import { db } from "./db";
import { guests, entries } from "@shared/schema";
import { sql } from "drizzle-orm";

export async function seedDatabase() {
  const existingGuests = await db.select().from(guests);
  if (existingGuests.length > 0) return;

  const seedGuests = await db.insert(guests).values([
    {
      firstName: "Max",
      lastName: "Müller",
      dateOfBirth: "1985-03-15",
      nationality: "Deutsch",
      idType: "Personalausweis",
      idNumber: "T220001293",
      hasPlayerCard: true,
      playerLevel: "Gold",
      blocked: false,
      notes: "Stammgast seit 2019",
    },
    {
      firstName: "Anna",
      lastName: "Schmidt",
      dateOfBirth: "1990-07-22",
      nationality: "Österreich",
      idType: "Reisepass",
      idNumber: "P4820193",
      hasPlayerCard: true,
      playerLevel: "Platin",
      blocked: false,
      notes: "VIP-Kundin",
    },
    {
      firstName: "Hans",
      lastName: "Weber",
      dateOfBirth: "1978-11-03",
      nationality: "Schweiz",
      idType: "Personalausweis",
      idNumber: "C3920128",
      hasPlayerCard: false,
      blocked: true,
      blockUntil: "2026-06-01",
      blockReason: "Selbstsperre beantragt",
    },
    {
      firstName: "Sophie",
      lastName: "Fischer",
      dateOfBirth: "1995-01-30",
      nationality: "Deutsch",
      idType: "Führerschein",
      idNumber: "B8291034",
      hasPlayerCard: true,
      playerLevel: "Silber",
      blocked: false,
    },
    {
      firstName: "Lukas",
      lastName: "Bauer",
      dateOfBirth: "1988-09-12",
      nationality: "Deutsch",
      idType: "Personalausweis",
      idNumber: "T110029384",
      hasPlayerCard: false,
      blocked: false,
      notes: "Erstbesuch am 10.01.2026",
    },
  ]).returning();

  await db.insert(entries).values([
    {
      guestId: seedGuests[0].id,
      ticketNumber: "TK-2026-0001",
      ticketConfirmed: true,
      notes: "VIP Tisch 3",
    },
    {
      guestId: seedGuests[1].id,
      ticketNumber: "TK-2026-0002",
      ticketConfirmed: true,
      notes: "Poker Turnier Anmeldung",
    },
    {
      guestId: seedGuests[3].id,
      ticketNumber: "TK-2026-0003",
      ticketConfirmed: false,
    },
    {
      guestId: seedGuests[4].id,
      ticketNumber: "TK-2026-0004",
      ticketConfirmed: true,
      notes: "Erstbesuch - Willkommenspaket",
    },
  ]);

  console.log("Database seeded with sample data");
}
