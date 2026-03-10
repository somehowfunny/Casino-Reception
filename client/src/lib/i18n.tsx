import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Lang = "de" | "en";

const translations = {
  appTitle: { de: "Casino Rezeption", en: "Casino Reception" },
  appSubtitle: { de: "Empfangssystem", en: "Reception System" },
  guestProfile: { de: "Gastprofil", en: "Guest Profile" },

  tabRegister: { de: "Neuer Gast", en: "New Guest" },
  tabDashboard: { de: "Übersicht", en: "Dashboard" },
  tabGuests: { de: "Gästeliste", en: "Guest List" },
  tabEntries: { de: "Eintritte", en: "Entries" },
  tabBackoffice: { de: "Backoffice", en: "Backoffice" },

  registerTitle: { de: "Neuen Gast registrieren", en: "Register New Guest" },
  registerSubtitle: { de: "Erfassen Sie die Daten des neuen Gastes", en: "Enter the guest's details" },

  sectionRequired: { de: "Pflichtfelder", en: "Required Fields" },
  sectionAddress: { de: "Adresse", en: "Address" },
  sectionContact: { de: "Kontaktdaten", en: "Contact Details" },
  sectionPreferences: { de: "Präferenzen", en: "Preferences" },
  sectionPlayerCard: { de: "Spielerkarte", en: "Player Card" },

  firstName: { de: "Vorname", en: "First Name" },
  lastName: { de: "Nachname", en: "Last Name" },
  dateOfBirth: { de: "Geburtsdatum", en: "Date of Birth" },
  nationality: { de: "Nationalität", en: "Nationality" },
  idType: { de: "Ausweisart", en: "ID Type" },
  idNumber: { de: "Ausweisnummer", en: "ID Number" },
  selectId: { de: "Ausweis wählen", en: "Select ID" },
  personalId: { de: "Personalausweis", en: "National ID" },
  passport: { de: "Reisepass", en: "Passport" },
  driversLicense: { de: "Führerschein", en: "Driver's License" },

  street: { de: "Straße & Hausnummer", en: "Street & Number" },
  postalCode: { de: "PLZ", en: "Postal Code" },
  city: { de: "Stadt", en: "City" },
  country: { de: "Land", en: "Country" },
  selectCountry: { de: "Land wählen", en: "Select Country" },

  mobile: { de: "Mobilnummer", en: "Mobile Number" },
  phone: { de: "Telefonnummer", en: "Phone Number" },
  email1: { de: "E-Mail Adresse 1", en: "Email Address 1" },
  email2: { de: "E-Mail Adresse 2", en: "Email Address 2" },

  pref1: { de: "Präferenz 1 – Getränk", en: "Preference 1 – Beverage" },
  pref2: { de: "Präferenz 2 – Essen", en: "Preference 2 – Food" },
  pref3: { de: "Präferenz 3 – Spiel", en: "Preference 3 – Game" },
  pref4: { de: "Präferenz 4 – Sonstiges", en: "Preference 4 – Other" },
  selectOption: { de: "Auswählen...", en: "Select..." },
  freeText: { de: "Freitext...", en: "Free text..." },

  hasPlayerCard: { de: "Spielerkarte vorhanden", en: "Has Player Card" },
  playerLevel: { de: "Spielerlevel", en: "Player Level" },
  selectLevel: { de: "Level wählen", en: "Select Level" },

  notes: { de: "Notizen", en: "Notes" },
  notesPlaceholder: { de: "Zusätzliche Informationen zum Gast...", en: "Additional guest information..." },

  submitGuest: { de: "Gast registrieren", en: "Register Guest" },
  saving: { de: "Wird gespeichert...", en: "Saving..." },

  valFirstName: { de: "Vorname ist erforderlich", en: "First name is required" },
  valLastName: { de: "Nachname ist erforderlich", en: "Last name is required" },
  valDob: { de: "Geburtsdatum ist erforderlich", en: "Date of birth is required" },
  valIdType: { de: "Ausweisart ist erforderlich", en: "ID type is required" },
  valIdNumber: { de: "Ausweisnummer ist erforderlich", en: "ID number is required" },

  statNewGuests: { de: "Neue Gäste (Spieltag)", en: "New Guests (Game Day)" },
  statEntries: { de: "Eintritte heute", en: "Entries Today" },
  statBlocked: { de: "Gesperrte Gäste", en: "Blocked Guests" },
  statNewCards: { de: "Spielerkarten neu (Spieltag)", en: "New Player Cards (Game Day)" },
  clickForDetails: { de: "Klicken für Details →", en: "Click for details →" },

  entriesSpieltag: { de: "Eintritte (Spieltag)", en: "Entries (Game Day)" },
  lastEntriesSpieltag: { de: "Letzte Eintritte (Spieltag)", en: "Latest Entries (Game Day)" },
  blockedGuestsTitle: { de: "Gesperrte Gäste", en: "Blocked Guests" },
  noBlockedGuests: { de: "Keine gesperrten Gäste", en: "No blocked guests" },
  blocked: { de: "Gesperrt", en: "Blocked" },
  blockedUntil: { de: "Gesperrt bis", en: "Blocked until" },
  indefinite: { de: "Unbefristet", en: "Indefinite" },

  guestsTotal: { de: "Gäste gesamt", en: "guests total" },
  guestsSpieltag: { de: "(Spieltag)", en: "(Game Day)" },
  page: { de: "Seite", en: "Page" },
  of: { de: "von", en: "of" },
  back: { de: "Zurück", en: "Back" },
  next: { de: "Weiter", en: "Next" },
  noGuestsRegistered: { de: "Noch keine Gäste registriert", en: "No guests registered yet" },
  noNewGuestsSpieltag: { de: "Keine neuen Gäste diesen Spieltag", en: "No new guests this game day" },
  showOnlyNewBanner: { de: "Nur neue Gäste dieses Spieltags angezeigt", en: "Showing only new guests from this game day" },
  showAll: { de: "Alle anzeigen", en: "Show All" },

  entryListTitle: { de: "Eintrittsliste", en: "Entry List" },
  entryListSubtitle: { de: "Alle erfassten Eintritte", en: "All recorded entries" },
  noEntries: { de: "Keine Eintritte vorhanden", en: "No entries recorded" },
  ticketIssued: { de: "Ticket Ausgegeben", en: "Ticket Issued" },

  searchPlaceholder: { de: "Gast suchen...", en: "Search guest..." },
  searchInputPlaceholder: { de: "Name, Ausweisnr., E-Mail, Stadt oder Mobilnummer...", en: "Name, ID number, email, city or mobile number..." },
  searchMinChars: { de: "Mindestens 2 Zeichen eingeben", en: "Enter at least 2 characters" },
  searching: { de: "Suche läuft...", en: "Searching..." },
  noResults: { de: "Keine Ergebnisse für", en: "No results for" },
  results: { de: "Ergebnis", en: "result" },
  resultsPlural: { de: "Ergebnisse", en: "results" },
  closeSearch: { de: "Schließen", en: "Close" },
  selectResult: { de: "Auswählen", en: "Select" },

  backToOverview: { de: "Zurück zur Übersicht", en: "Back to Overview" },
  guestNotFound: { de: "Gast nicht gefunden", en: "Guest not found" },
  personalData: { de: "Persönliche Daten", en: "Personal Data" },
  contactAddress: { de: "Kontakt & Adresse", en: "Contact & Address" },
  address: { de: "Adresse", en: "Address" },
  registered: { de: "Registriert", en: "Registered" },
  accessAllowed: { de: "Zugang erlaubt", en: "Access Allowed" },
  accessBlocked: { de: "Gesperrt", en: "Blocked" },
  blockSection: { de: "Sperrung", en: "Block Details" },
  blockReason: { de: "Grund", en: "Reason" },

  prefDrink: { de: "Getränk", en: "Beverage" },
  prefFood: { de: "Essen", en: "Food" },
  prefGame: { de: "Spiel", en: "Game" },
  prefOther: { de: "Sonstiges", en: "Other" },

  newEntry: { de: "Neuen Eintritt erfassen", en: "Record New Entry" },
  ticketNumber: { de: "Ticketnummer", en: "Ticket Number" },
  specialNotes: { de: "Besondere Hinweise...", en: "Special notes..." },
  recordEntry: { de: "Eintritt erfassen", en: "Record Entry" },
  visitHistory: { de: "Besuchshistorie", en: "Visit History" },
  noEntriesRecorded: { de: "Keine Eintritte erfasst", en: "No entries recorded" },
  withoutTicket: { de: "Ohne Ticket", en: "No Ticket" },

  successTitle: { de: "Erfolg", en: "Success" },
  guestRegistered: { de: "Gast wurde erfolgreich registriert.", en: "Guest registered successfully." },
  entryRecorded: { de: "Eintritt wurde erfasst.", en: "Entry recorded." },
  ticketIssuedToast: { de: "Ticket ausgegeben", en: "Ticket Issued" },
  ticketIssuedDesc: { de: "Das Ticket wurde erfolgreich ausgegeben.", en: "The ticket was issued successfully." },
  errorTitle: { de: "Fehler", en: "Error" },
  accessDenied: { de: "Zugang verweigert", en: "Access Denied" },

  prefManagement: { de: "Präferenz-Verwaltung", en: "Preference Management" },
  prefManagementDesc: { de: "Definieren Sie die Auswahloptionen für Gästepräferenzen", en: "Define selection options for guest preferences" },
  category: { de: "Kategorie", en: "Category" },
  value: { de: "Wert", en: "Value" },
  add: { de: "Hinzufügen", en: "Add" },
  noOptionsDefined: { de: "Keine Optionen definiert", en: "No options defined" },
  optionAdded: { de: "Option hinzugefügt.", en: "Option added." },
  deleted: { de: "Gelöscht", en: "Deleted" },
  optionRemoved: { de: "Option wurde entfernt.", en: "Option removed." },

  prefCat1: { de: "Präferenz 1 – Getränk", en: "Preference 1 – Beverage" },
  prefCat2: { de: "Präferenz 2 – Essen", en: "Preference 2 – Food" },
  prefCat3: { de: "Präferenz 3 – Spiel / Maschine", en: "Preference 3 – Game / Machine" },
  prefCat4: { de: "Präferenz 4 – Sonstiges", en: "Preference 4 – Other" },
  catShort1: { de: "1 – Getränk", en: "1 – Beverage" },
  catShort2: { de: "2 – Essen", en: "2 – Food" },
  catShort3: { de: "3 – Spiel / Maschine", en: "3 – Game / Machine" },
  catShort4: { de: "4 – Sonstiges", en: "4 – Other" },
} as const;

export type TranslationKey = keyof typeof translations;

interface I18nContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: TranslationKey) => string;
}

const I18nContext = createContext<I18nContextType>({
  lang: "de",
  setLang: () => {},
  t: (key) => translations[key].de,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem("casino-lang");
    return (saved === "en" || saved === "de") ? saved : "de";
  });

  useEffect(() => {
    localStorage.setItem("casino-lang", lang);
  }, [lang]);

  const t = (key: TranslationKey): string => {
    return translations[key]?.[lang] ?? translations[key]?.de ?? key;
  };

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
