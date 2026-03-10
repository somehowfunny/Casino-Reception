import { useState, useEffect, useRef, useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import type { Guest } from "@shared/schema";
import { Search, X, User, ShieldAlert, CreditCard, ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [, setLocation] = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const debouncedQuery = useDebounce(query, 300);
  const { t, lang } = useI18n();
  const locale = lang === "de" ? "de-DE" : "en-US";

  const { data: results = [], isLoading } = useQuery<Guest[]>({
    queryKey: ["/api/guests/search", debouncedQuery],
    queryFn: async () => {
      if (!debouncedQuery || debouncedQuery.length < 2) return [];
      const res = await fetch(`/api/guests/search?q=${encodeURIComponent(debouncedQuery)}`);
      if (!res.ok) return [];
      return res.json();
    },
    enabled: debouncedQuery.length >= 2,
  });

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const selectGuest = useCallback((id: number) => {
    setOpen(false);
    setQuery("");
    setLocation(`/guest/${id}`);
  }, [setLocation]);

  if (!open) {
    return (
      <div className="fixed top-3 right-6 z-40 pointer-events-auto">
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-3 py-2 bg-white hover:bg-gray-50 border border-gray-300 rounded-xl text-sm text-gray-500 transition-colors shadow-sm min-w-[220px]"
          data-testid="button-global-search"
        >
          <Search className="w-4 h-4 text-amber-600" />
          <span>{t("searchPlaceholder")}</span>
          <kbd className="ml-auto text-xs bg-gray-100 border border-gray-200 rounded px-1.5 py-0.5 text-gray-400 font-mono">
            Ctrl+K
          </kbd>
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-[100] backdrop-blur-sm" />
      <div className="fixed inset-0 z-[101] flex items-start justify-center pt-[15vh]">
        <div
          ref={containerRef}
          className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-xl overflow-hidden"
          data-testid="search-overlay"
        >
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-200">
            <Search className="w-5 h-5 text-amber-600 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchInputPlaceholder")}
              className="flex-1 text-base text-gray-900 placeholder:text-gray-400 outline-none bg-transparent"
              data-testid="input-global-search"
            />
            <button
              onClick={() => { setOpen(false); setQuery(""); }}
              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              data-testid="button-close-search"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="max-h-[400px] overflow-y-auto">
            {query.length < 2 ? (
              <div className="px-5 py-8 text-center text-sm text-gray-400">
                {t("searchMinChars")}
              </div>
            ) : isLoading ? (
              <div className="px-5 py-8 text-center text-sm text-gray-400">
                {t("searching")}
              </div>
            ) : results.length === 0 ? (
              <div className="px-5 py-8 text-center text-sm text-gray-400">
                {t("noResults")} "{debouncedQuery}"
              </div>
            ) : (
              <div className="py-2">
                <div className="px-4 py-1.5 text-xs font-medium text-gray-400 uppercase tracking-wider">
                  {results.length}{results.length === 50 ? "+" : ""} {results.length !== 1 ? t("resultsPlural") : t("results")}
                </div>
                {results.map((guest) => (
                  <button
                    key={guest.id}
                    onClick={() => selectGuest(guest.id)}
                    className="w-full flex items-center gap-3 px-4 py-3 hover:bg-amber-50 transition-colors text-left group"
                    data-testid={`search-result-${guest.id}`}
                  >
                    <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-gray-900 text-sm">
                          {guest.firstName} {guest.lastName}
                        </span>
                        {guest.blocked && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-red-100 text-red-700 text-xs font-medium">
                            <ShieldAlert className="w-3 h-3" />
                            {t("blocked")}
                          </span>
                        )}
                        {guest.hasPlayerCard && guest.playerLevel && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-xs font-medium">
                            <CreditCard className="w-3 h-3" />
                            {guest.playerLevel}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 truncate">
                        {[
                          guest.dateOfBirth ? new Date(guest.dateOfBirth + "T00:00:00").toLocaleDateString(locale) : null,
                          guest.addressCity,
                          guest.idNumber,
                        ].filter(Boolean).join(" · ")}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-amber-600 transition-colors flex-shrink-0" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="px-4 py-2.5 border-t border-gray-100 flex items-center gap-4 text-xs text-gray-400">
            <span><kbd className="bg-gray-100 border border-gray-200 rounded px-1 py-0.5 font-mono text-[10px]">ESC</kbd> {t("closeSearch")}</span>
            <span><kbd className="bg-gray-100 border border-gray-200 rounded px-1 py-0.5 font-mono text-[10px]">↵</kbd> {t("selectResult")}</span>
          </div>
        </div>
      </div>
    </>
  );
}

function useDebounce(value: string, delay: number): string {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}
