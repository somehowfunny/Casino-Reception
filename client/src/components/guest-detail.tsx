import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Guest, Entry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  FileText,
  Globe,
  IdCard,
  Loader2,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Ticket,
  User,
} from "lucide-react";

interface GuestDetailProps {
  guestId: number;
  onBack: () => void;
  onCreateEntry: (data: any) => void;
  isCreatingEntry: boolean;
}

function getLevelColor(level: string | null | undefined) {
  switch (level) {
    case "Bronze": return "from-orange-600 to-orange-800";
    case "Silber": return "from-gray-400 to-gray-600";
    case "Gold": return "from-amber-500 to-amber-700";
    case "Platin": return "from-purple-400 to-purple-700";
    default: return "from-gray-600 to-gray-800";
  }
}

export function GuestDetail({ guestId, onBack, onCreateEntry, isCreatingEntry }: GuestDetailProps) {
  const [ticketNumber, setTicketNumber] = useState("");
  const [entryNotes, setEntryNotes] = useState("");

  const { data: guest, isLoading: guestLoading } = useQuery<Guest>({
    queryKey: ["/api/guests", guestId],
  });

  const { data: guestEntries = [], isLoading: entriesLoading } = useQuery<Entry[]>({
    queryKey: ["/api/entries/guest", guestId],
  });

  if (guestLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-32 bg-[#1a1a24]" />
        <Skeleton className="h-48 w-full rounded-2xl bg-[#1a1a24]" />
        <Skeleton className="h-32 w-full rounded-2xl bg-[#1a1a24]" />
      </div>
    );
  }

  if (!guest) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500">Gast nicht gefunden</p>
        <Button onClick={onBack} variant="ghost" className="mt-4 text-amber-500">
          Zurück
        </Button>
      </div>
    );
  }

  const handleCreateEntry = () => {
    onCreateEntry({
      guestId: guest.id,
      ticketNumber: ticketNumber || null,
      ticketConfirmed: false,
      notes: entryNotes || null,
    });
    setTicketNumber("");
    setEntryNotes("");
  };

  return (
    <div className="space-y-6">
      <Button
        onClick={onBack}
        variant="ghost"
        className="text-gray-400 hover:text-white hover:bg-[#1a1a24] -ml-2"
        data-testid="button-back"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Zurück zur Liste
      </Button>

      <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl overflow-hidden">
        <div className={`p-6 ${guest.blocked ? "bg-gradient-to-r from-red-950/40 to-red-900/20" : "bg-gradient-to-r from-amber-950/30 to-[#13131b]"}`}>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-5">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold ${
                guest.blocked
                  ? "bg-red-500/15 text-red-400 border border-red-500/20"
                  : "bg-gradient-to-br from-amber-500/20 to-amber-600/10 text-amber-400 border border-amber-500/20"
              }`}>
                {guest.firstName[0]}{guest.lastName[0]}
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white" data-testid="text-guest-name">
                  {guest.firstName} {guest.lastName}
                </h2>
                <div className="flex items-center gap-2 mt-1">
                  {guest.blocked ? (
                    <div className="flex items-center gap-1.5 text-red-400">
                      <ShieldAlert className="w-4 h-4" />
                      <span className="text-sm font-medium">Gesperrt</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-emerald-400">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-sm font-medium">Zugang erlaubt</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
            {guest.hasPlayerCard && guest.playerLevel && (
              <div className={`px-4 py-2 rounded-xl bg-gradient-to-r ${getLevelColor(guest.playerLevel)} text-white text-sm font-semibold flex items-center gap-2 shadow-lg`}>
                <CreditCard className="w-4 h-4" />
                {guest.playerLevel}
              </div>
            )}
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Persönliche Daten</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-amber-500/60" />
                <span className="text-gray-400">Geburtsdatum:</span>
                <span className="text-white font-medium" data-testid="text-guest-dob">
                  {new Date(guest.dateOfBirth).toLocaleDateString("de-DE")}
                </span>
              </div>
              {guest.nationality && (
                <div className="flex items-center gap-3 text-sm">
                  <Globe className="w-4 h-4 text-amber-500/60" />
                  <span className="text-gray-400">Nationalität:</span>
                  <span className="text-white font-medium">{guest.nationality}</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-sm">
                <IdCard className="w-4 h-4 text-amber-500/60" />
                <span className="text-gray-400">{guest.idType}:</span>
                <span className="text-white font-medium font-mono">{guest.idNumber}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Status</h3>
            <div className="space-y-3">
              {guest.blocked && (
                <>
                  <div className="flex items-center gap-3 text-sm">
                    <ShieldAlert className="w-4 h-4 text-red-400" />
                    <span className="text-gray-400">Gesperrt bis:</span>
                    <span className="text-red-400 font-medium">
                      {guest.blockUntil ? new Date(guest.blockUntil).toLocaleDateString("de-DE") : "Unbefristet"}
                    </span>
                  </div>
                  {guest.blockReason && (
                    <div className="flex items-center gap-3 text-sm">
                      <FileText className="w-4 h-4 text-red-400/60" />
                      <span className="text-gray-400">Grund:</span>
                      <span className="text-red-300">{guest.blockReason}</span>
                    </div>
                  )}
                </>
              )}
              <div className="flex items-center gap-3 text-sm">
                <User className="w-4 h-4 text-amber-500/60" />
                <span className="text-gray-400">Registriert:</span>
                <span className="text-white font-medium">
                  {guest.createdAt
                    ? new Date(guest.createdAt).toLocaleDateString("de-DE")
                    : "—"}
                </span>
              </div>
            </div>
          </div>

          {guest.notes && (
            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Notizen</h3>
              <p className="text-sm text-gray-300 bg-[#1a1a24] p-3 rounded-lg border border-amber-900/10">
                {guest.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {!guest.blocked && (
        <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Plus className="w-5 h-5 text-amber-500" />
            Neuen Eintritt erfassen
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Ticketnummer</label>
              <Input
                value={ticketNumber}
                onChange={(e) => setTicketNumber(e.target.value)}
                placeholder="TK-2026-0000"
                className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 h-11"
                data-testid="input-ticket-number"
              />
            </div>
            <div>
              <label className="text-sm text-gray-400 mb-1.5 block">Notizen</label>
              <Input
                value={entryNotes}
                onChange={(e) => setEntryNotes(e.target.value)}
                placeholder="Besondere Hinweise..."
                className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 h-11"
                data-testid="input-entry-notes"
              />
            </div>
          </div>
          <Button
            onClick={handleCreateEntry}
            disabled={isCreatingEntry}
            className="mt-4 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-black font-semibold rounded-xl shadow-lg shadow-amber-500/20 h-11 px-6"
            data-testid="button-create-entry"
          >
            {isCreatingEntry ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Ticket className="w-4 h-4 mr-2" />
            )}
            Eintritt erfassen
          </Button>
        </div>
      )}

      <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Besuchshistorie</h3>
        {entriesLoading ? (
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-xl bg-[#1a1a24]" />
            ))}
          </div>
        ) : guestEntries.length === 0 ? (
          <div className="text-center py-8">
            <Ticket className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">Keine Eintritte erfasst</p>
          </div>
        ) : (
          <div className="space-y-2">
            {guestEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3 rounded-xl bg-[#1a1a24] border border-amber-900/10"
                data-testid={`entry-${entry.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                    entry.ticketConfirmed
                      ? "bg-emerald-500/10 text-emerald-400"
                      : "bg-amber-500/10 text-amber-400"
                  }`}>
                    <Ticket className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">
                      {entry.ticketNumber || "Ohne Ticket"}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.entryTime
                        ? new Date(entry.entryTime).toLocaleString("de-DE")
                        : "—"}
                    </p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={`text-xs ${
                    entry.ticketConfirmed
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                  }`}
                >
                  {entry.ticketConfirmed ? "Bestätigt" : "Offen"}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
