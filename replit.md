# Casino Rezeption (Reception System)

## Overview
A casino reception management system for checking in guests, managing player cards, KYC verification, and tracking entries. Built with a luxurious dark theme with gold accents.

## Tech Stack
- **Frontend**: React + TypeScript, Tailwind CSS, shadcn/ui, Wouter routing, TanStack Query
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL with Drizzle ORM
- **Language**: German (de-DE)

## Architecture
- `shared/schema.ts` - Database schemas (guests, entries) and Zod validation
- `server/db.ts` - PostgreSQL connection pool
- `server/storage.ts` - Storage interface with DatabaseStorage implementation
- `server/routes.ts` - REST API endpoints
- `server/seed.ts` - Sample data seeding
- `client/src/pages/reception.tsx` - Main reception page with tabs
- `client/src/components/` - Reusable UI components (guest-form, guest-list, guest-detail, entry-log, stats-cards)

## Database Tables
- **guests**: id, firstName, lastName, dateOfBirth, nationality, idType, idNumber, hasPlayerCard, playerLevel, photo, notes, blocked, blockUntil, blockReason, createdAt
- **entries**: id, guestId (FK), ticketNumber, ticketConfirmed, notes, entryTime

## API Endpoints
- `GET /api/guests` - List all guests
- `GET /api/guests/search?q=` - Search guests
- `GET /api/guests/:id` - Get single guest
- `POST /api/guests` - Register new guest
- `PATCH /api/guests/:id` - Update guest
- `GET /api/kyc?firstName=&lastName=&dob=` - KYC check
- `GET /api/entries` - List all entries
- `GET /api/entries/guest/:guestId` - Guest's entries
- `POST /api/entries` - Create entry (checks blocked status)
- `PATCH /api/entries/:id` - Update entry (ticket confirmation)

## Features
- Guest registration with ID verification
- Player card management (Bronze/Silber/Gold/Platin levels)
- KYC blocking system
- Entry tracking with ticket confirmation
- Dashboard with real-time statistics
- Search and filter guests
- Visit history per guest
