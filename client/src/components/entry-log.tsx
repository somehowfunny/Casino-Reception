import type { Entry, Guest } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Ticket, ClipboardList } from "lucide-react";

interface EntryLogProps {
  entries: Entry[];
  guests: Guest[];
  onConfirmTicket: (entryId: number) => void;
  compact?: boolean;
  isLoading: boolean;
}

export function EntryLog({ entries, guests, onConfirmTicket, compact, isLoading }: EntryLogProps) {
  const getGuestName = (guestId: number) => {
    const guest = guests.find((g) => g.id === guestId);
    return guest ? `${guest.firstName} ${guest.lastName}` : "Unbekannt";
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl bg-[#1a1a24]" />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-2xl bg-[#1a1a24] flex items-center justify-center mx-auto mb-3">
          <ClipboardList className="w-7 h-7 text-gray-600" />
        </div>
        <p className="text-gray-500 text-sm">Keine Eintritte vorhanden</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="flex items-center justify-between p-3.5 rounded-xl bg-[#1a1a24]/60 border border-amber-900/10 hover:border-amber-900/20 transition-colors"
          data-testid={`entry-log-${entry.id}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              entry.ticketConfirmed
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-amber-500/10 text-amber-400"
            }`}>
              <Ticket className="w-4.5 h-4.5" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">
                {getGuestName(entry.guestId)}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                {entry.ticketNumber && (
                  <span className="text-xs text-gray-500 font-mono">{entry.ticketNumber}</span>
                )}
                {!compact && entry.entryTime && (
                  <span className="text-xs text-gray-600">
                    {new Date(entry.entryTime).toLocaleString("de-DE")}
                  </span>
                )}
                {compact && entry.entryTime && (
                  <span className="text-xs text-gray-600">
                    {new Date(entry.entryTime).toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}
                  </span>
                )}
              </div>
              {entry.notes && !compact && (
                <p className="text-xs text-gray-500 mt-1">{entry.notes}</p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {entry.ticketConfirmed ? (
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-xs">
                <Check className="w-3 h-3 mr-1" />
                Bestätigt
              </Badge>
            ) : (
              <Button
                onClick={() => onConfirmTicket(entry.id)}
                size="sm"
                className="bg-amber-600/20 hover:bg-amber-600/30 text-amber-400 border border-amber-500/20 text-xs h-7 px-3 rounded-lg"
                data-testid={`button-confirm-ticket-${entry.id}`}
              >
                <Check className="w-3 h-3 mr-1" />
                Bestätigen
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
