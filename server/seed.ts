import { db } from "./db";
import { guests, entries, preferenceOptions } from "@shared/schema";
import { sql } from "drizzle-orm";

const FIRST_NAMES = [
  "Max", "Anna", "Hans", "Sophie", "Lukas", "Marie", "Felix", "Laura", "Paul", "Julia",
  "Leon", "Lena", "Jonas", "Sarah", "Tim", "Lisa", "David", "Emma", "Jan", "Mia",
  "Niklas", "Lea", "Moritz", "Hannah", "Tom", "Johanna", "Simon", "Nina", "Ben", "Clara",
  "Finn", "Katharina", "Elias", "Franziska", "Noah", "Charlotte", "Alexander", "Amelie", "Maximilian", "Sophia",
  "Julian", "Emily", "Tobias", "Lara", "Sebastian", "Victoria", "Daniel", "Alina", "Philipp", "Antonia",
  "Erik", "Helena", "Michael", "Theresa", "Christian", "Isabel", "Stefan", "Marlene", "Andreas", "Eva",
  "Florian", "Pia", "Patrick", "Nele", "Markus", "Chiara", "Oliver", "Greta", "Thomas", "Ida",
  "Wolfgang", "Helga", "Peter", "Ingrid", "Karl", "Ursula", "Günther", "Renate", "Heinrich", "Brigitte",
  "Friedrich", "Monika", "Werner", "Erika", "Dieter", "Gertrud", "Josef", "Hildegard", "Rudolf", "Elfriede",
  "Helmut", "Irmgard", "Kurt", "Gerda", "Otto", "Waltraud", "Franz", "Lieselotte", "Georg", "Margarete",
];

const LAST_NAMES = [
  "Müller", "Schmidt", "Schneider", "Fischer", "Weber", "Meyer", "Wagner", "Becker", "Schulz", "Hoffmann",
  "Schäfer", "Koch", "Bauer", "Richter", "Klein", "Wolf", "Schröder", "Neumann", "Schwarz", "Zimmermann",
  "Braun", "Krüger", "Hofmann", "Hartmann", "Lange", "Schmitt", "Werner", "Schmitz", "Krause", "Meier",
  "Lehmann", "Schmid", "Schulze", "Maier", "Köhler", "Herrmann", "König", "Walter", "Mayer", "Huber",
  "Kaiser", "Fuchs", "Peters", "Lang", "Scholz", "Möller", "Weiß", "Jung", "Hahn", "Schubert",
  "Vogel", "Friedrich", "Keller", "Günther", "Frank", "Berger", "Winkler", "Roth", "Beck", "Lorenz",
  "Baumann", "Franke", "Albrecht", "Schuster", "Simon", "Ludwig", "Böhm", "Winter", "Kraus", "Martin",
  "Schumacher", "Krämer", "Vogt", "Stein", "Jäger", "Otto", "Sommer", "Groß", "Seidel", "Heinrich",
  "Brandt", "Haas", "Schreiber", "Graf", "Schulte", "Dietrich", "Ziegler", "Kuhn", "Kühn", "Pohl",
  "Engel", "Horn", "Busch", "Bergmann", "Thomas", "Voigt", "Sauer", "Arnold", "Wolff", "Pfeiffer",
];

const CITIES = [
  { city: "Berlin", plz: "10115", land: "Deutschland" },
  { city: "München", plz: "80331", land: "Deutschland" },
  { city: "Hamburg", plz: "20095", land: "Deutschland" },
  { city: "Frankfurt", plz: "60311", land: "Deutschland" },
  { city: "Köln", plz: "50667", land: "Deutschland" },
  { city: "Stuttgart", plz: "70173", land: "Deutschland" },
  { city: "Düsseldorf", plz: "40213", land: "Deutschland" },
  { city: "Leipzig", plz: "04109", land: "Deutschland" },
  { city: "Dresden", plz: "01067", land: "Deutschland" },
  { city: "Nürnberg", plz: "90402", land: "Deutschland" },
  { city: "Hannover", plz: "30159", land: "Deutschland" },
  { city: "Bremen", plz: "28195", land: "Deutschland" },
  { city: "Essen", plz: "45127", land: "Deutschland" },
  { city: "Dortmund", plz: "44135", land: "Deutschland" },
  { city: "Wien", plz: "1010", land: "Österreich" },
  { city: "Salzburg", plz: "5020", land: "Österreich" },
  { city: "Graz", plz: "8010", land: "Österreich" },
  { city: "Linz", plz: "4020", land: "Österreich" },
  { city: "Innsbruck", plz: "6020", land: "Österreich" },
  { city: "Zürich", plz: "8001", land: "Schweiz" },
  { city: "Basel", plz: "4051", land: "Schweiz" },
  { city: "Bern", plz: "3011", land: "Schweiz" },
  { city: "Luzern", plz: "6003", land: "Schweiz" },
  { city: "Genf", plz: "1201", land: "Schweiz" },
  { city: "Amsterdam", plz: "1012", land: "Niederlande" },
  { city: "Brüssel", plz: "1000", land: "Belgien" },
  { city: "Prag", plz: "11000", land: "Tschechien" },
  { city: "Warschau", plz: "00001", land: "Polen" },
  { city: "Kopenhagen", plz: "1050", land: "Dänemark" },
  { city: "Stockholm", plz: "11120", land: "Schweden" },
];

const STREETS = [
  "Hauptstraße", "Bahnhofstraße", "Schulstraße", "Gartenstraße", "Dorfstraße",
  "Ringstraße", "Bergstraße", "Kirchstraße", "Waldstraße", "Lindenstraße",
  "Schillerstraße", "Goethestraße", "Mozartstraße", "Beethovenstraße", "Friedrichstraße",
  "Bismarckstraße", "Am Markt", "Parkstraße", "Rosenweg", "Birkenweg",
  "Eichenweg", "Wiesenstraße", "Blumenstraße", "Sonnenstraße", "Am Stadtpark",
  "Mühlenweg", "Brunnenstraße", "Schlossallee", "Industriestraße", "Am Rathaus",
];

const NATIONALITIES = [
  "Deutsch", "Deutsch", "Deutsch", "Deutsch", "Deutsch",
  "Österreich", "Österreich", "Schweiz", "Schweiz",
  "Niederländisch", "Belgisch", "Tschechisch", "Polnisch",
  "Dänisch", "Schwedisch", "Französisch", "Italienisch",
  "Britisch", "Amerikanisch", "Russisch", "Türkisch",
];

const ID_TYPES = ["Personalausweis", "Reisepass", "Führerschein"];
const LEVELS = ["Bronze", "Silber", "Gold", "Platin", "Diamant"];
const PREFIXES: Record<string, string> = {
  "Deutschland": "+49", "Österreich": "+43", "Schweiz": "+41",
  "Niederlande": "+31", "Belgien": "+32", "Tschechien": "+420",
  "Polen": "+48", "Dänemark": "+45", "Schweden": "+46",
  "Frankreich": "+33", "Italien": "+39", "Großbritannien": "+44",
  "USA": "+1", "Russland": "+7", "Türkei": "+90",
};

const DRINKS = ["Whisky Sour", "Gin Tonic", "Champagner", "Rotwein", "Weißwein", "Cocktail", "Bier", "Alkoholfrei", "Espresso Martini", "Aperol Spritz", "Negroni", "Mojito", "Cosmopolitan", "Old Fashioned"];
const FOODS = ["Steak medium", "Steak rare", "Lachs", "Pasta", "Salat", "Vegetarisch", "Sushi", "Burger", "Caesar Salad", "Risotto"];
const GAMES = ["Roulette", "Blackjack", "Poker", "Baccarat", "Spielautomaten", "Craps", "Punto Banco"];
const OTHER = ["Raucherbereich", "VIP Lounge", "Live Musik", "Parkservice", "Nichtraucher", "Privater Raum"];
const BLOCK_REASONS = ["Selbstsperre beantragt", "Hausverbot", "Behördliche Sperre", "Spielsuchtprävention", "Zahlungsrückstand"];

function rand<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min: number, max: number): number { return Math.floor(Math.random() * (max - min + 1)) + min; }
function maybe<T>(fn: () => T, chance = 0.5): T | null { return Math.random() < chance ? fn() : null; }

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomDOB(): string {
  const y = randInt(1940, 2004);
  const m = String(randInt(1, 12)).padStart(2, "0");
  const d = String(randInt(1, 28)).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function randomIdNumber(type: string): string {
  const prefix = type === "Personalausweis" ? "T" : type === "Reisepass" ? "P" : "B";
  return prefix + String(randInt(10000000, 99999999));
}

function randomPhone(): string {
  return String(randInt(100000000, 999999999));
}

export async function seedDatabase() {
  const existingGuests = await db.select().from(guests);
  if (existingGuests.length > 0) return;

  const now = new Date();
  const threeYearsAgo = new Date(now);
  threeYearsAgo.setFullYear(threeYearsAgo.getFullYear() - 3);

  const BATCH_SIZE = 500;
  const TOTAL_GUESTS = 10000;
  const allGuestIds: number[] = [];

  console.log(`Seeding ${TOTAL_GUESTS} guests...`);

  for (let batch = 0; batch < TOTAL_GUESTS; batch += BATCH_SIZE) {
    const batchSize = Math.min(BATCH_SIZE, TOTAL_GUESTS - batch);
    const batchValues = [];

    for (let i = 0; i < batchSize; i++) {
      const idType = rand(ID_TYPES);
      const cityData = rand(CITIES);
      const hasCard = Math.random() < 0.4;
      const isBlocked = Math.random() < 0.03;
      const createdAt = randomDate(threeYearsAgo, now);
      const prefix = PREFIXES[cityData.land] || "+49";
      const cardIssuedAt = hasCard ? randomDate(createdAt, now) : null;

      batchValues.push({
        firstName: rand(FIRST_NAMES),
        lastName: rand(LAST_NAMES),
        dateOfBirth: randomDOB(),
        nationality: rand(NATIONALITIES),
        idType,
        idNumber: randomIdNumber(idType),
        address: `${rand(STREETS)} ${randInt(1, 200)}`,
        addressCity: cityData.city,
        addressPostalCode: cityData.plz,
        addressCountry: cityData.land,
        mobilePrefix: prefix,
        mobileNumber: randomPhone(),
        phonePrefix: maybe(() => prefix, 0.3),
        phoneNumber: maybe(() => randomPhone(), 0.3),
        email1: maybe(() => `${rand(FIRST_NAMES).toLowerCase()}.${rand(LAST_NAMES).toLowerCase()}@${rand(["email.de", "gmx.de", "web.de", "outlook.com", "gmail.com", "t-online.de", "posteo.de"])}`, 0.6),
        email2: maybe(() => `${rand(FIRST_NAMES).toLowerCase()}${randInt(1, 99)}@${rand(["email.de", "gmx.de", "gmail.com"])}`, 0.1),
        preference1: maybe(() => rand(DRINKS), 0.5),
        preference2: maybe(() => rand(FOODS), 0.4),
        preference3: maybe(() => rand(GAMES), 0.5),
        preference4: maybe(() => rand(OTHER), 0.2),
        hasPlayerCard: hasCard,
        playerLevel: hasCard ? rand(LEVELS) : null,
        playerCardIssuedAt: cardIssuedAt,
        photo: null,
        notes: maybe(() => rand([
          "Stammgast", "VIP-Kunde", "Erstbesuch", "Bevorzugt privaten Spieltisch",
          "Allergien beachten", "Barzahlung bevorzugt", "Poker-Turnier Teilnehmer",
          "Geburtstag diesen Monat", "Empfohlen von Stammgast", "Business-Kunde",
          "Jubiläumsgast", "Catering gewünscht", "Parken reserviert",
        ]), 0.2),
        blocked: isBlocked,
        blockUntil: isBlocked ? (Math.random() < 0.5 ? `2026-${String(randInt(1, 12)).padStart(2, "0")}-${String(randInt(1, 28)).padStart(2, "0")}` : null) : null,
        blockReason: isBlocked ? rand(BLOCK_REASONS) : null,
        createdAt,
      });
    }

    const inserted = await db.insert(guests).values(batchValues).returning({ id: guests.id });
    allGuestIds.push(...inserted.map(r => r.id));
    console.log(`  Inserted guests ${batch + 1} - ${batch + batchSize}`);
  }

  console.log("Seeding entries...");
  const entryBatchValues = [];
  const spieltagStart = new Date(now);
  spieltagStart.setHours(6, 0, 0, 0);
  if (now < spieltagStart) spieltagStart.setDate(spieltagStart.getDate() - 1);

  for (let i = 0; i < allGuestIds.length; i++) {
    const numEntries = Math.random() < 0.3 ? 0 : randInt(1, 8);
    for (let e = 0; e < numEntries; e++) {
      const entryTime = randomDate(threeYearsAgo, now);
      entryBatchValues.push({
        guestId: allGuestIds[i],
        ticketNumber: `TK-${entryTime.getFullYear()}-${String(randInt(1, 99999)).padStart(5, "0")}`,
        ticketConfirmed: Math.random() < 0.8,
        notes: maybe(() => rand(["VIP Tisch", "Poker Turnier", "Willkommenspaket", "Stammgast-Bonus", "Geburtstags-Special", ""]), 0.15),
        entryTime,
      });
    }
  }

  for (let i = 0; i < 50; i++) {
    const gId = rand(allGuestIds);
    entryBatchValues.push({
      guestId: gId,
      ticketNumber: `TK-2026-${String(randInt(1, 99999)).padStart(5, "0")}`,
      ticketConfirmed: Math.random() < 0.6,
      notes: maybe(() => rand(["VIP Tisch", "Poker Turnier", "Willkommenspaket"]), 0.3),
      entryTime: randomDate(spieltagStart, now),
    });
  }

  for (let batch = 0; batch < entryBatchValues.length; batch += BATCH_SIZE) {
    const slice = entryBatchValues.slice(batch, batch + BATCH_SIZE);
    await db.insert(entries).values(slice);
    console.log(`  Inserted entries ${batch + 1} - ${batch + slice.length} of ${entryBatchValues.length}`);
  }

  const existingPrefs = await db.select().from(preferenceOptions);
  if (existingPrefs.length === 0) {
    await db.insert(preferenceOptions).values([
      { category: 1, label: "Getränk", value: "Whisky Sour" },
      { category: 1, label: "Getränk", value: "Gin Tonic" },
      { category: 1, label: "Getränk", value: "Champagner" },
      { category: 1, label: "Getränk", value: "Rotwein" },
      { category: 1, label: "Getränk", value: "Weißwein" },
      { category: 1, label: "Getränk", value: "Cocktail" },
      { category: 1, label: "Getränk", value: "Bier" },
      { category: 1, label: "Getränk", value: "Alkoholfrei" },
      { category: 2, label: "Essen", value: "Steak medium" },
      { category: 2, label: "Essen", value: "Steak rare" },
      { category: 2, label: "Essen", value: "Lachs" },
      { category: 2, label: "Essen", value: "Pasta" },
      { category: 2, label: "Essen", value: "Salat" },
      { category: 2, label: "Essen", value: "Vegetarisch" },
      { category: 3, label: "Spiel", value: "Roulette" },
      { category: 3, label: "Spiel", value: "Blackjack" },
      { category: 3, label: "Spiel", value: "Poker" },
      { category: 3, label: "Spiel", value: "Baccarat" },
      { category: 3, label: "Spiel", value: "Spielautomaten" },
      { category: 4, label: "Sonstiges", value: "Raucherbereich" },
      { category: 4, label: "Sonstiges", value: "VIP Lounge" },
      { category: 4, label: "Sonstiges", value: "Live Musik" },
      { category: 4, label: "Sonstiges", value: "Parkservice" },
    ]);
  }

  console.log(`Database seeded with ${TOTAL_GUESTS} guests and ~${entryBatchValues.length} entries`);
}
