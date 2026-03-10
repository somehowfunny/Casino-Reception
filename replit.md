# Casino Rezeption (Reception System)

## Overview
A casino reception management system for checking in guests, managing player cards, KYC verification, tracking entries, and managing guest preferences. Uses a clean white theme with amber accents.

## Tech Stack
- **Frontend**: React + TypeScript, Tailwind CSS, shadcn/ui, Wouter routing, TanStack Query
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Language**: German (de-DE)

## Architecture
- `shared/schema.ts` - Database schemas (guests, entries, preferenceOptions) and Zod validation
- `server/db.ts` - PostgreSQL connection pool
- `server/storage.ts` - Storage interface with DatabaseStorage implementation + Spieltag logic
- `server/routes.ts` - REST API endpoints
- `server/seed.ts` - Sample data seeding
- `client/src/lib/spieltag.ts` - Spieltag date logic (06:00 - 05:59:59 next day)
- `client/src/pages/reception.tsx` - Main reception page with tabs (default: Neuer Gast)
- `client/src/pages/guest-page.tsx` - Full guest detail page with history (route: /guest/:id)
- `client/src/components/` - Reusable UI components (guest-form, guest-list, entry-log, stats-cards)

## Database Tables
- **guests**: id, firstName, lastName, dateOfBirth, nationality, idType, idNumber, address, addressCity, addressPostalCode, addressCountry, mobilePrefix, mobileNumber, phonePrefix, phoneNumber, email1, email2, preference1-4, hasPlayerCard, playerLevel, playerCardIssuedAt, photo, notes, blocked, blockUntil, blockReason, createdAt
- **entries**: id, guestId (FK), ticketNumber, ticketConfirmed, notes, entryTime
- **preference_options**: id, category (1-4), label, value

## Key Concepts
- **Spieltag**: Game day starts at 06:00, ends next day at 05:59:59
- **Stats**: Dashboard shows Spieltag-based new guests and new player cards, not totals
- **Preferences**: 4 categories (Getränk, Essen, Spiel, Sonstiges), configurable via Backoffice tab
- **Ticket**: "Ticket Ausgegeben" replaces "Bestätigen" for ticket confirmation

## API Endpoints
- `GET /api/guests` - List all guests
- `GET /api/guests/spieltag` - New guests this Spieltag
- `GET /api/guests/new-cards` - New player cards this Spieltag
- `GET /api/guests/search?q=` - Search guests
- `GET /api/guests/:id` - Get single guest
- `POST /api/guests` - Register new guest (auto-sets playerCardIssuedAt)
- `PATCH /api/guests/:id` - Update guest
- `GET /api/entries` - List all entries
- `GET /api/entries/spieltag` - Spieltag entries
- `GET /api/entries/guest/:guestId` - Guest's entries
- `POST /api/entries` - Create entry (checks blocked)
- `PATCH /api/entries/:id` - Update entry (ticket confirmation)
- `GET /api/preferences` - All preference options
- `GET /api/preferences/:category` - Options by category
- `POST /api/preferences` - Create preference option
- `DELETE /api/preferences/:id` - Delete preference option
