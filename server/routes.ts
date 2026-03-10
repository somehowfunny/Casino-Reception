import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGuestSchema, insertEntrySchema, insertPreferenceOptionSchema } from "@shared/schema";
import { z } from "zod";

const patchGuestSchema = insertGuestSchema.partial();
const patchEntrySchema = insertEntrySchema.partial();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  app.get("/api/guests", async (req, res) => {
    const page = Math.max(1, parseInt(req.query.page as string) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit as string) || 50));
    const result = await storage.getGuests(page, limit);
    res.json(result);
  });

  app.get("/api/guests/count", async (_req, res) => {
    const counts = await storage.getGuestCounts();
    res.json(counts);
  });

  app.get("/api/guests/spieltag", async (_req, res) => {
    const guests = await storage.getNewGuestsSpieltag();
    res.json(guests);
  });

  app.get("/api/guests/new-cards", async (_req, res) => {
    const guests = await storage.getNewPlayerCardsSpieltag();
    res.json(guests);
  });

  app.get("/api/guests/search", async (req, res) => {
    const query = (req.query.q as string || "").trim();
    if (query.length < 2) return res.json([]);
    const guests = await storage.searchGuests(query);
    res.json(guests);
  });

  app.get("/api/guests/blocked", async (_req, res) => {
    const blocked = await storage.getBlockedGuests();
    res.json(blocked);
  });

  app.get("/api/guests/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Ungültige ID" });
    const guest = await storage.getGuest(id);
    if (!guest) return res.status(404).json({ message: "Gast nicht gefunden" });
    res.json(guest);
  });

  app.post("/api/guests", async (req, res) => {
    const parsed = insertGuestSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    if (parsed.data.hasPlayerCard && !parsed.data.playerCardIssuedAt) {
      parsed.data.playerCardIssuedAt = new Date();
    }
    const guest = await storage.createGuest(parsed.data);
    res.status(201).json(guest);
  });

  app.patch("/api/guests/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Ungültige ID" });
    const parsed = patchGuestSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const updated = await storage.updateGuest(id, parsed.data);
    if (!updated) return res.status(404).json({ message: "Gast nicht gefunden" });
    res.json(updated);
  });

  app.get("/api/kyc", async (req, res) => {
    const { firstName, lastName, dob } = req.query as Record<string, string>;
    if (!firstName || !lastName || !dob) {
      return res.json({ blocked: false });
    }
    const result = await storage.checkKYC(firstName, lastName, dob);
    res.json(result);
  });

  app.get("/api/entries", async (_req, res) => {
    const allEntries = await storage.getEntriesWithGuests();
    res.json(allEntries);
  });

  app.get("/api/entries/spieltag", async (_req, res) => {
    const spieltagEntries = await storage.getSpieltageEntriesWithGuests();
    res.json(spieltagEntries);
  });

  app.get("/api/entries/guest/:guestId", async (req, res) => {
    const guestId = parseInt(req.params.guestId);
    if (isNaN(guestId)) return res.status(400).json({ message: "Ungültige ID" });
    const guestEntries = await storage.getEntriesByGuest(guestId);
    res.json(guestEntries);
  });

  app.post("/api/entries", async (req, res) => {
    const parsed = insertEntrySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });

    const guest = await storage.getGuest(parsed.data.guestId);
    if (!guest) {
      return res.status(404).json({ message: "Gast nicht gefunden" });
    }
    if (guest.blocked) {
      return res.status(403).json({
        message: `Gast gesperrt bis ${guest.blockUntil || "unbefristet"}. Grund: ${guest.blockReason || "Nicht angegeben"}`,
        blocked: true,
        blockUntil: guest.blockUntil,
        blockReason: guest.blockReason,
      });
    }

    const entry = await storage.createEntry(parsed.data);
    res.status(201).json(entry);
  });

  app.patch("/api/entries/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Ungültige ID" });
    const parsed = patchEntrySchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    const updated = await storage.updateEntry(id, parsed.data);
    if (!updated) return res.status(404).json({ message: "Eintrag nicht gefunden" });
    res.json(updated);
  });

  app.get("/api/preferences", async (_req, res) => {
    const options = await storage.getPreferenceOptions();
    res.json(options);
  });

  app.get("/api/preferences/:category", async (req, res) => {
    const category = parseInt(req.params.category);
    if (isNaN(category) || category < 1 || category > 4) {
      return res.status(400).json({ message: "Ungültige Kategorie (1-4)" });
    }
    const options = await storage.getPreferenceOptionsByCategory(category);
    res.json(options);
  });

  app.post("/api/preferences", async (req, res) => {
    const parsed = insertPreferenceOptionSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ message: parsed.error.message });
    if (parsed.data.category < 1 || parsed.data.category > 4) {
      return res.status(400).json({ message: "Kategorie muss zwischen 1 und 4 liegen" });
    }
    const option = await storage.createPreferenceOption(parsed.data);
    res.status(201).json(option);
  });

  app.delete("/api/preferences/:id", async (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return res.status(400).json({ message: "Ungültige ID" });
    const deleted = await storage.deletePreferenceOption(id);
    if (!deleted) return res.status(404).json({ message: "Option nicht gefunden" });
    res.json({ success: true });
  });

  return httpServer;
}
