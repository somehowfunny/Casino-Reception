import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Guest, Entry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  Calendar,
  CreditCard,
  FileText,
  Globe,
  IdCard,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Star,
  Ticket,
  User,
  Check,
} from "lucide-react";

function getLevelColor(level: string | null | undefined) {
  switch (level) {
    case "Bronze": return "from-orange-500 to-orange-700 text-white";
    case "Silber": return "from-gray-400 to-gray-600 text-white";
    case "Gold": return "from-amber-500 to-amber-700 text-white";
    case "Platin": return "from-purple-500 to-purple-700 text-white";
    default: return "from-gray-500 to-gray-700 text-white";
  }
}

export default function GuestPage() {
  const params = useParams<{ id: string }>();
  const guestId = parseInt(params.id || "0");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [ticketNumber, setTicketNumber] = useState("");
  const [entryNotes, setEntryNotes] = useState("");

  const { data: guest, isLoading: guestLoading } = useQuery<Guest>({
    queryKey: ["/api/guests", "detail", guestId],
    queryFn: async () => {
      const res = await fetch(`/api/guests/${guestId}`);
      if (!res.ok) throw new Error("Gast nicht gefunden");
      return res.json();
    },
  });

  const { data: guestEntries = [], isLoading: entriesLoading } = useQuery<Entry[]>({
    queryKey: ["/api/entries/guest", guestId],
  });

  const createEntryMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/entries", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/entries/guest", guestId] });
      queryClient.invalidateQueries({ queryKey: ["/api/guests"] });
      setTicketNumber("");
      setEntryNotes("");
      toast({ title: "Erfolg", description: "Eintritt wurde erfasst." });
    },
    onError: (error: Error) => {
      toast({ title: "Zugang verweigert", description: error.message, variant: "destructive" });
    },
  });

  const confirmTicketMutation = useMutation({
    mutationFn: async (entryId: number) => {
      const res = await apiRequest("PATCH", `/api/entries/${entryId}`, { ticketConfirmed: true });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries/guest", guestId] });
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({ title: "Ticket ausgegeben", description: "Das Ticket wurde erfolgreich ausgegeben." });
    },
  });

  if (guestLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-48 w-full rounded-2xl" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!guest) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 text-lg">Gast nicht gefunden</p>
          <Button onClick={() => setLocation("/")} variant="ghost" className="mt-4 text-amber-600">
            Zurück zur Übersicht
          </Button>
        </div>
      </div>
    );
  }

  const handleCreateEntry = () => {
    createEntryMutation.mutate({
      guestId: guest.id,
      ticketNumber: ticketNumber || null,
      ticketConfirmed: false,
      notes: entryNotes || null,
    });
  };

  const InfoRow = ({ icon: Icon, label, value, color = "text-gray-600" }: { icon: any; label: string; value: string; color?: string }) => (
    <div className="flex items-start gap-3 text-sm py-1.5">
      <Icon className={`w-4 h-4 mt-0.5 ${color}`} />
      <span className="text-gray-500 min-w-[120px]">{label}:</span>
      <span className="text-gray-900 font-medium">{value}</span>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-md">
            <span className="text-lg font-bold text-white">C</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Casino Rezeption</h1>
            <p className="text-xs text-amber-600 font-medium tracking-wider uppercase">Gastprofil</p>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8 space-y-6">
        <Button
          onClick={() => setLocation("/")}
          variant="ghost"
          className="text-gray-500 hover:text-gray-900 hover:bg-gray-100 -ml-2"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Zurück zur Übersicht
        </Button>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <div className={`p-6 ${guest.blocked ? "bg-red-50 border-b border-red-200" : "bg-amber-50/50 border-b border-amber-200/50"}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-5">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold ${
                  guest.blocked
                    ? "bg-red-100 text-red-600 border border-red-200"
                    : "bg-amber-100 text-amber-700 border border-amber-200"
                }`}>
                  {guest.firstName[0]}{guest.lastName[0]}
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900" data-testid="text-guest-name">
                    {guest.firstName} {guest.lastName}
                  </h2>
                  <div className="flex items-center gap-2 mt-1">
                    {guest.blocked ? (
                      <div className="flex items-center gap-1.5 text-red-600">
                        <ShieldAlert className="w-4 h-4" />
                        <span className="text-sm font-medium">Gesperrt</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-emerald-600">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-sm font-medium">Zugang erlaubt</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {guest.hasPlayerCard && guest.playerLevel && (
                <div className={`px-4 py-2 rounded-xl bg-gradient-to-r ${getLevelColor(guest.playerLevel)} text-sm font-semibold flex items-center gap-2 shadow-md`}>
                  <CreditCard className="w-4 h-4" />
                  {guest.playerLevel}
                </div>
              )}
            </div>
          </div>

          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Persönliche Daten</h3>
              <InfoRow icon={Calendar} label="Geburtsdatum" value={new Date(guest.dateOfBirth).toLocaleDateString("de-DE")} color="text-amber-500" />
              {guest.nationality && <InfoRow icon={Globe} label="Nationalität" value={guest.nationality} color="text-amber-500" />}
              <InfoRow icon={IdCard} label={guest.idType} value={guest.idNumber} color="text-amber-500" />
              <InfoRow icon={User} label="Registriert" value={guest.createdAt ? new Date(guest.createdAt).toLocaleDateString("de-DE") : "—"} color="text-amber-500" />
            </div>

            <div className="space-y-1">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Kontakt & Adresse</h3>
              {(guest.address || guest.addressCity) && (
                <InfoRow
                  icon={MapPin}
                  label="Adresse"
                  value={[guest.address, guest.addressPostalCode, guest.addressCity, guest.addressCountry].filter(Boolean).join(", ")}
                  color="text-blue-500"
                />
              )}
              {guest.mobileNumber && (
                <InfoRow icon={Smartphone} label="Mobil" value={`${guest.mobilePrefix || ""} ${guest.mobileNumber}`} color="text-blue-500" />
              )}
              {guest.phoneNumber && (
                <InfoRow icon={Phone} label="Telefon" value={`${guest.phonePrefix || ""} ${guest.phoneNumber}`} color="text-blue-500" />
              )}
              {guest.email1 && <InfoRow icon={Mail} label="E-Mail 1" value={guest.email1} color="text-blue-500" />}
              {guest.email2 && <InfoRow icon={Mail} label="E-Mail 2" value={guest.email2} color="text-blue-500" />}
            </div>

            {(guest.preference1 || guest.preference2 || guest.preference3 || guest.preference4) && (
              <div className="md:col-span-2 space-y-1">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Präferenzen</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {guest.preference1 && (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Getränk</p>
                      <p className="text-sm font-medium text-gray-900">{guest.preference1}</p>
                    </div>
                  )}
                  {guest.preference2 && (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Essen</p>
                      <p className="text-sm font-medium text-gray-900">{guest.preference2}</p>
                    </div>
                  )}
                  {guest.preference3 && (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Spiel</p>
                      <p className="text-sm font-medium text-gray-900">{guest.preference3}</p>
                    </div>
                  )}
                  {guest.preference4 && (
                    <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                      <p className="text-xs text-gray-400 mb-0.5">Sonstiges</p>
                      <p className="text-sm font-medium text-gray-900">{guest.preference4}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {guest.blocked && (
              <div className="md:col-span-2 p-4 bg-red-50 border border-red-200 rounded-xl">
                <h3 className="text-sm font-semibold text-red-700 mb-2">Sperrung</h3>
                <InfoRow icon={ShieldAlert} label="Gesperrt bis" value={guest.blockUntil ? new Date(guest.blockUntil).toLocaleDateString("de-DE") : "Unbefristet"} color="text-red-500" />
                {guest.blockReason && <InfoRow icon={FileText} label="Grund" value={guest.blockReason} color="text-red-500" />}
              </div>
            )}

            {guest.notes && (
              <div className="md:col-span-2">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Notizen</h3>
                <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-200">
                  {guest.notes}
                </p>
              </div>
            )}
          </div>
        </div>

        {!guest.blocked && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-600" />
              Neuen Eintritt erfassen
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Ticketnummer</label>
                <Input
                  value={ticketNumber}
                  onChange={(e) => setTicketNumber(e.target.value)}
                  placeholder="TK-2026-0000"
                  className="bg-white border border-gray-400 text-gray-900 placeholder:text-gray-400 focus:border-amber-500 h-10"
                  data-testid="input-ticket-number"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1.5 block">Notizen</label>
                <Input
                  value={entryNotes}
                  onChange={(e) => setEntryNotes(e.target.value)}
                  placeholder="Besondere Hinweise..."
                  className="bg-white border border-gray-400 text-gray-900 placeholder:text-gray-400 focus:border-amber-500 h-10"
                  data-testid="input-entry-notes"
                />
              </div>
            </div>
            <Button
              onClick={handleCreateEntry}
              disabled={createEntryMutation.isPending}
              className="mt-4 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl h-11 px-6"
              data-testid="button-create-entry"
            >
              {createEntryMutation.isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : (
                <Ticket className="w-4 h-4 mr-2" />
              )}
              Eintritt erfassen
            </Button>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Besuchshistorie</h3>
          {entriesLoading ? (
            <div className="space-y-3">
              {[1, 2].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : guestEntries.length === 0 ? (
            <div className="text-center py-8">
              <Ticket className="w-8 h-8 text-gray-300 mx-auto mb-2" />
              <p className="text-gray-400 text-sm">Keine Eintritte erfasst</p>
            </div>
          ) : (
            <div className="space-y-2">
              {guestEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-200"
                  data-testid={`entry-${entry.id}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                      entry.ticketConfirmed
                        ? "bg-emerald-100 text-emerald-600"
                        : "bg-amber-100 text-amber-600"
                    }`}>
                      <Ticket className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-900 font-medium">
                        {entry.ticketNumber || "Ohne Ticket"}
                      </p>
                      <p className="text-xs text-gray-500">
                        {entry.entryTime
                          ? new Date(entry.entryTime).toLocaleString("de-DE")
                          : "—"}
                      </p>
                      {entry.notes && (
                        <p className="text-xs text-gray-400 mt-0.5">{entry.notes}</p>
                      )}
                    </div>
                  </div>
                  {entry.ticketConfirmed ? (
                    <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
                      <Check className="w-3 h-3 mr-1" />
                      Ticket Ausgegeben
                    </Badge>
                  ) : (
                    <Button
                      onClick={() => confirmTicketMutation.mutate(entry.id)}
                      size="sm"
                      className="bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 text-xs h-7 px-3 rounded-lg"
                      data-testid={`button-confirm-ticket-${entry.id}`}
                    >
                      <Check className="w-3 h-3 mr-1" />
                      Ticket Ausgegeben
                    </Button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
