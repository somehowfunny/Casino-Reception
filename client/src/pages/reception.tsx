import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Guest } from "@shared/schema";
import { GuestForm } from "@/components/guest-form";
import { GuestList } from "@/components/guest-list";
import { EntryLog } from "@/components/entry-log";
import { StatsCards } from "@/components/stats-cards";
import { LanguageToggle } from "@/components/language-toggle";
import { useI18n } from "@/lib/i18n";
import { useLocation } from "wouter";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { UserPlus, Users, ClipboardList, LayoutDashboard, Settings } from "lucide-react";

export default function Reception() {
  const [activeTab, setActiveTab] = useState("register");
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { t, lang } = useI18n();
  const locale = lang === "de" ? "de-DE" : "en-US";

  const { data: allEntries = [], isLoading: entriesLoading } = useQuery<any[]>({
    queryKey: ["/api/entries"],
  });

  const { data: spieltagGuests = [] } = useQuery<Guest[]>({
    queryKey: ["/api/guests/spieltag"],
  });

  const { data: spieltagEntries = [] } = useQuery<any[]>({
    queryKey: ["/api/entries/spieltag"],
  });

  const { data: newCards = [] } = useQuery<Guest[]>({
    queryKey: ["/api/guests/new-cards"],
  });

  const { data: guestCounts } = useQuery<{ total: number; blocked: number }>({
    queryKey: ["/api/guests/count"],
  });

  const { data: blockedGuests = [] } = useQuery<Guest[]>({
    queryKey: ["/api/guests/blocked"],
  });

  const createGuestMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/guests", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/guests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/guests/spieltag"] });
      queryClient.invalidateQueries({ queryKey: ["/api/guests/new-cards"] });
      queryClient.invalidateQueries({ queryKey: ["/api/guests/count"] });
      toast({ title: t("successTitle"), description: t("guestRegistered") });
    },
    onError: (error: Error) => {
      toast({ title: t("errorTitle"), description: error.message, variant: "destructive" });
    },
  });

  const confirmTicketMutation = useMutation({
    mutationFn: async (entryId: number) => {
      const res = await apiRequest("PATCH", `/api/entries/${entryId}`, { ticketConfirmed: true });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/entries"] });
      queryClient.invalidateQueries({ queryKey: ["/api/entries/spieltag"] });
      toast({ title: t("ticketIssuedToast"), description: t("ticketIssuedDesc") });
    },
  });

  const [showNewOnly, setShowNewOnly] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center shadow-md">
              <span className="text-lg font-bold text-white">C</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight" data-testid="text-app-title">
                {t("appTitle")}
              </h1>
              <p className="text-xs text-amber-600 font-medium tracking-wider uppercase">
                {t("appSubtitle")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-500" data-testid="text-date">
                {new Date().toLocaleDateString(locale, {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="text-xs text-amber-600" data-testid="text-entry-count">
                {spieltagEntries.length} {t("entriesSpieltag")}
              </p>
            </div>
            <LanguageToggle />
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-gray-100 border border-gray-200 p-1 h-auto rounded-xl">
            <TabsTrigger
              value="register"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=active]:shadow-sm text-gray-600 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-register"
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {t("tabRegister")}
            </TabsTrigger>
            <TabsTrigger
              value="dashboard"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=active]:shadow-sm text-gray-600 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-dashboard"
            >
              <LayoutDashboard className="w-4 h-4 mr-2" />
              {t("tabDashboard")}
            </TabsTrigger>
            <TabsTrigger
              value="guests"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=active]:shadow-sm text-gray-600 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-guests"
            >
              <Users className="w-4 h-4 mr-2" />
              {t("tabGuests")}
            </TabsTrigger>
            <TabsTrigger
              value="entries"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=active]:shadow-sm text-gray-600 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-entries"
            >
              <ClipboardList className="w-4 h-4 mr-2" />
              {t("tabEntries")}
            </TabsTrigger>
            <TabsTrigger
              value="backoffice"
              className="data-[state=active]:bg-amber-600 data-[state=active]:text-white data-[state=active]:shadow-sm text-gray-600 rounded-lg px-5 py-2.5 text-sm font-medium transition-all"
              data-testid="tab-backoffice"
            >
              <Settings className="w-4 h-4 mr-2" />
              {t("tabBackoffice")}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="register">
            <div className="max-w-3xl mx-auto">
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">{t("registerTitle")}</h2>
                  <p className="text-gray-500 mt-1">{t("registerSubtitle")}</p>
                </div>
                <GuestForm
                  onSubmit={(data) => createGuestMutation.mutate(data)}
                  isPending={createGuestMutation.isPending}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="dashboard" className="space-y-8">
            <StatsCards
              newGuestsSpieltag={spieltagGuests.length}
              spieltagEntries={spieltagEntries.length}
              blockedGuests={guestCounts?.blocked || 0}
              newCardsSpieltag={newCards.length}
              isLoading={entriesLoading}
              onStatClick={(stat) => {
                if (stat === "neue-gäste") {
                  setShowNewOnly(true);
                  setActiveTab("guests");
                }
              }}
            />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("lastEntriesSpieltag")}</h3>
                <EntryLog
                  entries={spieltagEntries.slice(0, 5)}
                  onConfirmTicket={(id) => confirmTicketMutation.mutate(id)}
                  compact
                  isLoading={entriesLoading}
                />
              </div>
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("blockedGuestsTitle")}</h3>
                {blockedGuests.length === 0 ? (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-3">
                      <Users className="w-6 h-6 text-emerald-500" />
                    </div>
                    <p className="text-gray-400 text-sm">{t("noBlockedGuests")}</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {blockedGuests.map((guest) => (
                      <div
                        key={guest.id}
                        className="flex items-center justify-between p-3 rounded-xl bg-red-50 border border-red-200"
                        data-testid={`blocked-guest-${guest.id}`}
                      >
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {guest.firstName} {guest.lastName}
                          </p>
                          <p className="text-xs text-red-600">
                            {t("blockedUntil")}: {guest.blockUntil || t("indefinite")}
                          </p>
                        </div>
                        <div className="px-2 py-1 rounded-md bg-red-100 text-red-700 text-xs font-medium">
                          {t("blocked")}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="guests">
            {showNewOnly && (
              <div className="mb-4 flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-xl">
                <p className="text-sm text-blue-700 font-medium">{t("showOnlyNewBanner")}</p>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowNewOnly(false)}
                  className="text-blue-600 hover:text-blue-800 text-xs"
                  data-testid="button-show-all-guests"
                >
                  {t("showAll")}
                </Button>
              </div>
            )}
            <GuestList
              spieltagGuests={spieltagGuests}
              showOnlyNew={showNewOnly}
              onSelectGuest={(id) => setLocation(`/guest/${id}`)}
            />
          </TabsContent>

          <TabsContent value="entries">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{t("entryListTitle")}</h2>
                <p className="text-gray-500 mt-1">{t("entryListSubtitle")}</p>
              </div>
              <EntryLog
                entries={allEntries}
                onConfirmTicket={(id) => confirmTicketMutation.mutate(id)}
                isLoading={entriesLoading}
              />
            </div>
          </TabsContent>

          <TabsContent value="backoffice">
            <BackofficePreferences />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

import { useQuery as useQ, useMutation as useM } from "@tanstack/react-query";
import type { PreferenceOption } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2 } from "lucide-react";

function BackofficePreferences() {
  const [newValue, setNewValue] = useState("");
  const [newCategory, setNewCategory] = useState("1");
  const [newLabel, setNewLabel] = useState("");
  const { toast } = useToast();
  const { t } = useI18n();

  const CATEGORY_LABELS: Record<number, string> = {
    1: t("prefCat1"),
    2: t("prefCat2"),
    3: t("prefCat3"),
    4: t("prefCat4"),
  };

  const CATEGORY_SHORT: Record<number, string> = {
    1: t("catShort1"),
    2: t("catShort2"),
    3: t("catShort3"),
    4: t("catShort4"),
  };

  const { data: options = [], isLoading } = useQ<PreferenceOption[]>({
    queryKey: ["/api/preferences"],
  });

  const createMutation = useM({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/preferences", data);
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/preferences"] });
      setNewValue("");
      setNewLabel("");
      toast({ title: t("successTitle"), description: t("optionAdded") });
    },
  });

  const deleteMutation = useM({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/preferences/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/preferences"] });
      toast({ title: t("deleted"), description: t("optionRemoved") });
    },
  });

  const grouped = [1, 2, 3, 4].map((cat) => ({
    category: cat,
    label: CATEGORY_LABELS[cat],
    items: options.filter((o) => o.category === cat),
  }));

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900 mb-1">{t("prefManagement")}</h2>
        <p className="text-gray-500 text-sm mb-6">
          {t("prefManagementDesc")}
        </p>

        <div className="flex gap-3 items-end mb-8 p-4 bg-gray-50 border border-gray-200 rounded-xl">
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">{t("category")}</label>
            <Select value={newCategory} onValueChange={setNewCategory}>
              <SelectTrigger className="bg-white border-gray-300 text-gray-900 h-10" data-testid="select-pref-category">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-gray-200">
                <SelectItem value="1">{CATEGORY_SHORT[1]}</SelectItem>
                <SelectItem value="2">{CATEGORY_SHORT[2]}</SelectItem>
                <SelectItem value="3">{CATEGORY_SHORT[3]}</SelectItem>
                <SelectItem value="4">{CATEGORY_SHORT[4]}</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <label className="text-sm font-medium text-gray-700 mb-1.5 block">{t("value")}</label>
            <Input
              value={newValue}
              onChange={(e) => setNewValue(e.target.value)}
              placeholder="z.B. Whisky Sour"
              className="bg-white border-gray-300 text-gray-900 placeholder:text-gray-400 h-10"
              data-testid="input-pref-value"
            />
          </div>
          <Button
            onClick={() => {
              if (!newValue.trim()) return;
              createMutation.mutate({
                category: parseInt(newCategory),
                label: CATEGORY_LABELS[parseInt(newCategory)].split(" – ")[1] || "Option",
                value: newValue.trim(),
              });
            }}
            disabled={!newValue.trim() || createMutation.isPending}
            className="bg-amber-600 hover:bg-amber-700 text-white h-10 px-4"
            data-testid="button-add-pref"
          >
            <Plus className="w-4 h-4 mr-1" />
            {t("add")}
          </Button>
        </div>

        <div className="space-y-6">
          {grouped.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                {group.label}
              </h3>
              {group.items.length === 0 ? (
                <p className="text-sm text-gray-400 italic">{t("noOptionsDefined")}</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-800"
                      data-testid={`pref-option-${item.id}`}
                    >
                      {item.value}
                      <button
                        onClick={() => deleteMutation.mutate(item.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                        data-testid={`button-delete-pref-${item.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
