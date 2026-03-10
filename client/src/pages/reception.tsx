import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Guest, Entry } from "@shared/schema";
import { GuestForm } from "@/components/guest-form";
import { GuestList } from "@/components/guest-list";
import { GuestDetail } from "@/components/guest-detail";
import { EntryLog } from "@/components/entry-log";
import { StatsCards } from "@/components/stats-cards";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { UserPlus, Users, ClipboardList, LayoutDashboard } from "lucide-react";

export default function Reception() {
  const [selectedGuestId, setSelectedGuestId] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const { toast } = useToast();

  const { data: guests = [], isLoading: guestsLoading } = useQuery<Guest[]>({
    queryKey: ["/api/guests"],
  });

  const { data: allEntries = [], isLoading: entriesLoading } = useQuery<Entry[]>({
    queryKey: ["/api/entries"],
  });

  const createGuestMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/guests", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/guests"] });
      toast({ title: "Erfolg", description: "Gast wurde erfolgreich registriert." });
      setActiveTab("guests");
    },
    onError: (error: Error) => {
      toast({ title: "Fehler", description: error.message, variant: "destructive" });
    },
  });

  const createEntryMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/entries", data);
      return res.json();
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/guests"] });
      if (variables.guestId) {
        queryClient.invalidateQueries({ queryKey: ["/api/entries/guest", variables.guestId] });
      }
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
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      toast({ title: "Ticket bestätigt", description: "Das Ticket wurde erfolgreich bestätigt." });
    },
  });

  const todayEntries = allEntries.filter((e) => {
    const entryDate = new Date(e.entryTime!);
    const today = new Date();
    return entryDate.toDateString() === today.toDateString();
  });

  const blockedGuests = guests.filter((g) => g.blocked);
  const activeGuests = guests.filter((g) => !g.blocked);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a0f] via-[#111118] to-[#0d0d14]">
      <header className="border-b border-amber-900/30 bg-[#0c0c12]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-lg font-bold text-black">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-tight" data-testid="text-app-title">
                Casino Rezeption
              </h1>
              <p className="text-xs text-amber-500/70 font-medium tracking-wider uppercase">
                Empfangssystem
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm text-gray-400" data-testid="text-date">
                {new Date().toLocaleDateString("de-DE", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="text-xs text-amber-500/60" data-testid="text-entry-count">
                {todayEntries.length} Eintritte heute
              </p>
            </div>
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-[#16161f] border border-amber-900/20 p-1 h-auto rounded-xl">
            <TabsTrigger
              value="dashboard"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-amber-700 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/20 text-gray-400 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-dashboard"
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              Übersicht
            </TabsTrigger>
            <TabsTrigger
              value="register"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-amber-700 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/20 text-gray-400 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-register"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Neuer Gast
            </TabsTrigger>
            <TabsTrigger
              value="guests"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-amber-700 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/20 text-gray-400 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-guests"
            >
              <Users className="w-4 h-4 mr-2" />
              Gästeliste
            </TabsTrigger>
            <TabsTrigger
              value="entries"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-600 data-[state=active]:to-amber-700 data-[state=active]:text-black data-[state=active]:shadow-lg data-[state=active]:shadow-amber-500/20 text-gray-400 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-entries"
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              Eintritte
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-8">
            <StatsCards
              totalGuests={guests.length}
              todayEntries={todayEntries.length}
              blockedGuests={blockedGuests.length}
              activePlayerCards={guests.filter((g) => g.hasPlayerCard).length}
              isLoading={guestsLoading || entriesLoading}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Letzte Eintritte</h3>
                <EntryLog
                  entries={todayEntries.slice(0, 5)}
                  guests={guests}
                  onConfirmTicket={(id) => confirmTicketMutation.mutate(id)}
                  compact
                  isLoading={entriesLoading}
                />
              </div>
              <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Gesperrte Gäste</h3>
                {blockedGuests.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-emerald-500" />
                    </div>
                    <p className="text-gray-500 text-sm">Keine gesperrten Gäste</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {blockedGuests.map((guest) => (
                      <div
                        key={guest.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-red-500/5 border border-red-500/20"
                        data-testid={`blocked-guest-${guest.id}`}
                      >
                        <div>
                          <p className="text-sm font-medium text-white">
                            {guest.firstName} {guest.lastName}
                          </p>
                          <p className="text-xs text-red-400">
                            Gesperrt bis: {guest.blockUntil || "Unbefristet"}
                          </p>
                        </div>
                        <div className="px-2 py-1 rounded-md bg-red-500/10 text-red-400 text-xs font-medium">
                          Gesperrt
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="register">
            <div className="max-w-2xl mx-auto">
              <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-white">Neuen Gast registrieren</h2>
                  <p className="text-gray-500 mt-1">Erfassen Sie die Daten des neuen Gastes</p>
                </div>
                <GuestForm
                  onSubmit={(data) => createGuestMutation.mutate(data)}
                  isPending={createGuestMutation.isPending}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="guests">
            {selectedGuestId ? (
              <GuestDetail
                guestId={selectedGuestId}
                onBack={() => setSelectedGuestId(null)}
                onCreateEntry={(data) => createEntryMutation.mutate(data)}
                isCreatingEntry={createEntryMutation.isPending}
              />
            ) : (
              <GuestList
                guests={guests}
                isLoading={guestsLoading}
                onSelectGuest={(id) => setSelectedGuestId(id)}
              />
            )}
          </TabsContent>

          <TabsContent value="entries">
            <div className="bg-[#13131b] border border-amber-900/20 rounded-2xl p-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">Eintrittsliste</h2>
                <p className="text-gray-500 mt-1">Alle erfassten Eintritte</p>
              </div>
              <EntryLog
                entries={allEntries}
                guests={guests}
                onConfirmTicket={(id) => confirmTicketMutation.mutate(id)}
                isLoading={entriesLoading}
              />
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
