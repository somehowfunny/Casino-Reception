import { Skeleton } from "@/components/ui/skeleton";
import { Users, LogIn, ShieldAlert, CreditCard } from "lucide-react";

interface StatsCardsProps {
  totalGuests: number;
  todayEntries: number;
  blockedGuests: number;
  activePlayerCards: number;
  isLoading: boolean;
}

export function StatsCards({ totalGuests, todayEntries, blockedGuests, activePlayerCards, isLoading }: StatsCardsProps) {
  const stats = [
    {
      label: "Registrierte Gäste",
      value: totalGuests,
      icon: Users,
      gradient: "from-blue-500/15 to-blue-600/5",
      iconColor: "text-blue-400",
      borderColor: "border-blue-500/15",
    },
    {
      label: "Eintritte heute",
      value: todayEntries,
      icon: LogIn,
      gradient: "from-emerald-500/15 to-emerald-600/5",
      iconColor: "text-emerald-400",
      borderColor: "border-emerald-500/15",
    },
    {
      label: "Gesperrte Gäste",
      value: blockedGuests,
      icon: ShieldAlert,
      gradient: "from-red-500/15 to-red-600/5",
      iconColor: "text-red-400",
      borderColor: "border-red-500/15",
    },
    {
      label: "Spielerkarten",
      value: activePlayerCards,
      icon: CreditCard,
      gradient: "from-amber-500/15 to-amber-600/5",
      iconColor: "text-amber-400",
      borderColor: "border-amber-500/15",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`bg-gradient-to-br ${stat.gradient} border ${stat.borderColor} rounded-2xl p-5 transition-all duration-200 hover:scale-[1.02]`}
          data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-10 rounded-xl bg-white/5" />
              <Skeleton className="h-8 w-16 bg-white/5" />
              <Skeleton className="h-4 w-24 bg-white/5" />
            </div>
          ) : (
            <>
              <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <p className="text-3xl font-bold text-white tracking-tight">{stat.value}</p>
              <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
