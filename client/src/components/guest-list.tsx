import { useState } from "react";
import type { Guest } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, ShieldAlert, CreditCard, ChevronRight, Users } from "lucide-react";

interface GuestListProps {
  guests: Guest[];
  isLoading: boolean;
  onSelectGuest: (id: number) => void;
}

function getLevelColor(level: string | null | undefined) {
  switch (level) {
    case "Bronze": return "bg-orange-50 text-orange-700 border-orange-200";
    case "Silber": return "bg-gray-100 text-gray-700 border-gray-300";
    case "Gold": return "bg-amber-50 text-amber-700 border-amber-200";
    case "Platin": return "bg-purple-50 text-purple-700 border-purple-200";
    default: return "bg-gray-100 text-gray-500 border-gray-200";
  }
}

export function GuestList({ guests, isLoading, onSelectGuest }: GuestListProps) {
  const [search, setSearch] = useState("");

  const filtered = guests.filter((g) => {
    const q = search.toLowerCase();
    return (
      g.firstName.toLowerCase().includes(q) ||
      g.lastName.toLowerCase().includes(q) ||
      g.idNumber.toLowerCase().includes(q)
    );
  });

  if (isLoading) {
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
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Gäste suchen (Name, Ausweisnummer)..."
          className="pl-11 bg-white border border-gray-300 text-gray-900 placeholder:text-gray-400 focus:border-amber-500 focus:ring-amber-500/20 h-12 rounded-xl"
          data-testid="input-search-guests"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-400 text-sm">
            {search ? "Keine Gäste gefunden" : "Noch keine Gäste registriert"}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((guest) => (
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
                      {guest.nationality && (
                        <p className="text-xs text-gray-400">
                          {guest.nationality}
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
                      Gesperrt
                    </Badge>
                  )}
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-amber-600 transition-colors" />
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
