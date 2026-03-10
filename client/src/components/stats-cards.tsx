import { Skeleton } from "@/components/ui/skeleton";
import { Users, LogIn, ShieldAlert, CreditCard } from "lucide-react";
import { useI18n } from "@/lib/i18n";

interface StatsCardsProps {
  newGuestsSpieltag: number;
  spieltagEntries: number;
  blockedGuests: number;
  newCardsSpieltag: number;
  isLoading: boolean;
  onStatClick?: (stat: string) => void;
}

export function StatsCards({ newGuestsSpieltag, spieltagEntries, blockedGuests, newCardsSpieltag, isLoading, onStatClick }: StatsCardsProps) {
  const { t } = useI18n();

  const stats = [
    {
      key: "neue-gäste",
      label: t("statNewGuests"),
      value: newGuestsSpieltag,
      icon: Users,
      bg: "bg-blue-50",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
      valueColor: "text-blue-700",
      clickable: true,
    },
    {
      key: "eintritte",
      label: t("statEntries"),
      value: spieltagEntries,
      icon: LogIn,
      bg: "bg-emerald-50",
      iconBg: "bg-emerald-100",
      iconColor: "text-emerald-600",
      borderColor: "border-emerald-200",
      valueColor: "text-emerald-700",
      clickable: false,
    },
    {
      key: "gesperrt",
      label: t("statBlocked"),
      value: blockedGuests,
      icon: ShieldAlert,
      bg: "bg-red-50",
      iconBg: "bg-red-100",
      iconColor: "text-red-600",
      borderColor: "border-red-200",
      valueColor: "text-red-700",
      clickable: false,
    },
    {
      key: "neue-karten",
      label: t("statNewCards"),
      value: newCardsSpieltag,
      icon: CreditCard,
      bg: "bg-amber-50",
      iconBg: "bg-amber-100",
      iconColor: "text-amber-600",
      borderColor: "border-amber-200",
      valueColor: "text-amber-700",
      clickable: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <button
          key={stat.key}
          onClick={() => stat.clickable && onStatClick?.(stat.key)}
          disabled={!stat.clickable}
          className={`${stat.bg} border ${stat.borderColor} rounded-2xl p-5 transition-all duration-200 text-left ${
            stat.clickable ? "hover:shadow-md cursor-pointer" : "cursor-default"
          }`}
          data-testid={`stat-${stat.key}`}
        >
          {isLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-10 w-10 rounded-xl" />
              <Skeleton className="h-8 w-16" />
              <Skeleton className="h-4 w-24" />
            </div>
          ) : (
            <>
              <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center mb-3`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <p className={`text-3xl font-bold tracking-tight ${stat.valueColor}`}>{stat.value}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              {stat.clickable && (
                <p className="text-xs text-blue-500 mt-2 font-medium">{t("clickForDetails")}</p>
              )}
            </>
          )}
        </button>
      ))}
    </div>
  );
}
