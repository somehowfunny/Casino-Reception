import type { Entry } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Check, Ticket, ClipboardList } from "lucide-react";

interface EntryWithGuest extends Entry {
  guestFirstName?: string;
  guestLastName?: string;
}

interface EntryLogProps {
  entries: EntryWithGuest[];
  onConfirmTicket: (entryId: number) => void;
  compact?: boolean;
  isLoading: boolean;
}

export function EntryLog({ entries, onConfirmTicket, compact, isLoading }: EntryLogProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (entries.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-3">
          <ClipboardList className="w-7 h-7 text-gray-400" />
        </div>
        <p className="text-gray-400 text-sm">Keine Eintritte vorhanden</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="flex items-center justify-between p-3.5 rounded-xl bg-gray-50 border border-gray-200 hover:border-gray-300 transition-colors"
          data-testid={`entry-log-${entry.id}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              entry.ticketConfirmed
                ? "bg-emerald-100 text-emerald-600"
                : "bg-amber-100 text-amber-600"
            }`}>
              <Ticket className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {entry.guestFirstName && entry.guestLastName
                  ? `${entry.guestFirstName} ${entry.guestLastName}`
                  : `Gast #${entry.guestId}`}
              </p>
              <div className="flex items-center gap-2 mt-0.5">
                {entry.ticketNumber && (
                  <span className="text-xs text-gray-500 font-mono">{entry.ticketNumber}</span>
                )}
                {!compact && entry.entryTime && (
                  <span className="text-xs text-gray-400">
                    {new Date(entry.entryTime).toLocaleString("de-DE")}
                  </span>
                )}
                {compact && entry.entryTime && (
                  <span className="text-xs text-gray-400">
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
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 text-xs">
                <Check className="w-3 h-3 mr-1" />
                Ticket Ausgegeben
              </Badge>
            ) : (
              <Button
                onClick={() => onConfirmTicket(entry.id)}
                size="sm"
                className="bg-amber-100 hover:bg-amber-200 text-amber-800 border border-amber-300 text-xs h-7 px-3 rounded-lg"
                data-testid={`button-confirm-ticket-${entry.id}`}
              >
                <Check className="w-3 h-3 mr-1" />
                Ticket Ausgegeben
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
