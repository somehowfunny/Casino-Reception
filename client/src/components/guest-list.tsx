import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Guest } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert, CreditCard, ChevronRight, ChevronLeft, Users } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface PaginatedGuests {
  guests: Guest[];
  total: number;
  page: number;
  totalPages: number;
}

interface GuestListProps {
  spieltagGuests?: Guest[];
  showOnlyNew?: boolean;
  onSelectGuest: (id: number) => void;
}

function getLevelColor(level: string | null | undefined) {
  switch (level) {
    case "Bronze": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Silber": return "bg-gray-100 text-gray-700 border-gray-300";
    case "Gold": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Platin": return "bg-purple-50 text-purple-700 border-purple-200";
    case "Diamant": return "bg-cyan-50 text-cyan-700 border-cyan-200";
    default: return "bg-gray-100 text-gray-500 border-gray-200";
  }
}

export function GuestList({ spieltagGuests, showOnlyNew, onSelectGuest }: GuestListProps) {
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 50;
  const { t } = useI18n();

  const { data, isLoading } = useQuery<PaginatedGuests>({
    queryKey: ["/api/guests", "list", page],
    queryFn: async () => {
      const res = await fetch(`/api/guests?page=${page}&limit=${PAGE_SIZE}`);
      if (!res.ok) throw new Error("Failed to fetch guests");
      return res.json();
    },
    enabled: !showOnlyNew,
  });

  const displayGuests = showOnlyNew ? (spieltagGuests || []) : (data?.guests || []);
  const totalPages = showOnlyNew ? 1 : (data?.totalPages || 1);
  const total = showOnlyNew ? (spieltagGuests?.length || 0) : (data?.total || 0);
  const loading = showOnlyNew ? false : isLoading;

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500" data-testid="text-guest-count">
          {total} {t("guestsTotal")} {showOnlyNew ? t("guestsSpieltag") : ""}
        </p>
        {!showOnlyNew && totalPages > 1 && (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="h-8 px-2"
              data-testid="button-prev-page"
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm text-gray-600" data-testid="text-page-info">
              {t("page")} {page} {t("of")} {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="h-8 px-2"
              data-testid="button-next-page"
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>

      {displayGuests.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400 text-sm">
            {showOnlyNew ? t("noNewGuestsSpieltag") : t("noGuestsRegistered")}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {displayGuests.map((guest) => (
            <button
              key={guest.id}
              onClick={() => onSelectGuest(guest.id)}
              className="w-full text-left p-4 rounded-xl bg-white border border-gray-200 hover:border-amber-300 hover:bg-amber-50/30 transition-all duration-200 group shadow-sm"
              data-testid={`button-guest-${guest.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-sm font-bold ${
                    guest.blocked
                      ? "bg-red-50 text-red-600 border border-red-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                  }`}>
                    {guest.firstName[0]}{guest.lastName[0]}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-900 text-sm">
                        {guest.firstName} {guest.lastName}
                      </p>
                      {guest.blocked && (
                        <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-0.5">
                      <p className="text-xs text-gray-500">
                        {guest.idType}: {guest.idNumber}
                      </p>
                      {guest.addressCity && (
                        <p className="text-xs text-gray-400">
                          {guest.addressCity}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {guest.hasPlayerCard && guest.playerLevel && (
                    <Badge variant="outline" className={`${getLevelColor(guest.playerLevel)} text-xs font-medium border`}>
                      <CreditCard className="w-3 h-3 mr-1" />
                      {guest.playerLevel}
                    </Badge>
                  )}
                  {guest.blocked && (
                    <Badge variant="outline" className="bg-red-50 text-red-600 border-red-200 text-xs">
                      {t("blocked")}
                    </Badge>
                  )}
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-600 transition-colors" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {!showOnlyNew && totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page <= 1}
            className="h-8 px-3"
            data-testid="button-prev-page-bottom"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            {t("back")}
          </Button>
          <span className="text-sm text-gray-600">
            {t("page")} {page} {t("of")} {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page >= totalPages}
            className="h-8 px-3"
            data-testid="button-next-page-bottom"
          >
            {t("next")}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
