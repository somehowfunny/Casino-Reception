import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import type { PreferenceOption } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, UserPlus } from "lucide-react";

const PHONE_PREFIXES = [
  { code: "+49", country: "DE" },
  { code: "+43", country: "AT" },
  { code: "+41", country: "CH" },
  { code: "+33", country: "FR" },
  { code: "+39", country: "IT" },
  { code: "+31", country: "NL" },
  { code: "+32", country: "BE" },
  { code: "+352", country: "LU" },
  { code: "+44", country: "GB" },
  { code: "+34", country: "ES" },
  { code: "+48", country: "PL" },
  { code: "+420", country: "CZ" },
  { code: "+45", country: "DK" },
  { code: "+46", country: "SE" },
  { code: "+47", country: "NO" },
  { code: "+1", country: "US" },
  { code: "+90", country: "TR" },
  { code: "+7", country: "RU" },
];

const guestFormSchema = z.object({
  firstName: z.string().min(1, "Vorname ist erforderlich"),
  lastName: z.string().min(1, "Nachname ist erforderlich"),
  dateOfBirth: z.string().min(1, "Geburtsdatum ist erforderlich"),
  nationality: z.string().optional().nullable(),
  idType: z.string().min(1, "Ausweisart ist erforderlich"),
  idNumber: z.string().min(1, "Ausweisnummer ist erforderlich"),
  address: z.string().optional().nullable(),
  addressCity: z.string().optional().nullable(),
  addressPostalCode: z.string().optional().nullable(),
  addressCountry: z.string().optional().nullable(),
  mobilePrefix: z.string().optional().nullable(),
  mobileNumber: z.string().optional().nullable(),
  phonePrefix: z.string().optional().nullable(),
  phoneNumber: z.string().optional().nullable(),
  email1: z.string().optional().nullable(),
  email2: z.string().optional().nullable(),
  preference1: z.string().optional().nullable(),
  preference2: z.string().optional().nullable(),
  preference3: z.string().optional().nullable(),
  preference4: z.string().optional().nullable(),
  hasPlayerCard: z.boolean().default(false),
  playerLevel: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

type GuestFormData = z.infer<typeof guestFormSchema>;

interface GuestFormProps {
  onSubmit: (data: GuestFormData) => void;
  isPending: boolean;
}

const inputClass = "bg-white border border-gray-400 text-gray-900 placeholder:text-gray-400 focus:border-amber-500 focus:ring-amber-500/20 h-10 rounded-lg";
const selectTriggerClass = "bg-white border border-gray-400 text-gray-900 focus:border-amber-500 focus:ring-amber-500/20 h-10 rounded-lg";
const selectContentClass = "bg-white border-gray-300";
const selectItemClass = "text-gray-900 focus:bg-amber-50 focus:text-amber-800";
const labelClass = "text-gray-700 text-sm font-medium";
const sectionClass = "border border-gray-300 rounded-xl p-5 bg-gray-50/50 space-y-4";

export function GuestForm({ onSubmit, isPending }: GuestFormProps) {
  const form = useForm<GuestFormData>({
    resolver: zodResolver(guestFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      dateOfBirth: "",
      nationality: "",
      idType: "",
      idNumber: "",
      address: "",
      addressCity: "",
      addressPostalCode: "",
      addressCountry: "",
      mobilePrefix: "+49",
      mobileNumber: "",
      phonePrefix: "+49",
      phoneNumber: "",
      email1: "",
      email2: "",
      preference1: null,
      preference2: null,
      preference3: null,
      preference4: null,
      hasPlayerCard: false,
      playerLevel: null,
      notes: "",
    },
  });

  const hasPlayerCard = form.watch("hasPlayerCard");

  const { data: prefOptions = [] } = useQuery<PreferenceOption[]>({
    queryKey: ["/api/preferences"],
  });

  const getPrefOptions = (cat: number) => prefOptions.filter((o) => o.category === cat);

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Pflichtfelder</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="firstName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Vorname *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Max" className={inputClass} data-testid="input-first-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="lastName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Nachname *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Müller" className={inputClass} data-testid="input-last-name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="dateOfBirth"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Geburtsdatum *</FormLabel>
                  <FormControl>
                    <Input {...field} type="date" className={inputClass} data-testid="input-dob" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nationality"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Nationalität</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value || ""} placeholder="Deutsch" className={inputClass} data-testid="input-nationality" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="idType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Ausweisart *</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className={selectTriggerClass} data-testid="select-id-type">
                        <SelectValue placeholder="Ausweis wählen" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="Personalausweis" className={selectItemClass}>Personalausweis</SelectItem>
                      <SelectItem value="Reisepass" className={selectItemClass}>Reisepass</SelectItem>
                      <SelectItem value="Führerschein" className={selectItemClass}>Führerschein</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="idNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Ausweisnummer *</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="T220001293" className={inputClass} data-testid="input-id-number" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Adresse</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className={labelClass}>Straße & Hausnummer</FormLabel>
                    <FormControl>
                      <Input {...field} value={field.value || ""} placeholder="Hauptstraße 42" className={inputClass} data-testid="input-address" />
                    </FormControl>
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="addressPostalCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>PLZ</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value || ""} placeholder="10115" className={inputClass} data-testid="input-postal-code" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="addressCity"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Stadt</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value || ""} placeholder="Berlin" className={inputClass} data-testid="input-city" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="addressCountry"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Land</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || undefined}>
                    <FormControl>
                      <SelectTrigger className={selectTriggerClass} data-testid="select-country">
                        <SelectValue placeholder="Land wählen" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="Deutschland" className={selectItemClass}>Deutschland</SelectItem>
                      <SelectItem value="Österreich" className={selectItemClass}>Österreich</SelectItem>
                      <SelectItem value="Schweiz" className={selectItemClass}>Schweiz</SelectItem>
                      <SelectItem value="Frankreich" className={selectItemClass}>Frankreich</SelectItem>
                      <SelectItem value="Italien" className={selectItemClass}>Italien</SelectItem>
                      <SelectItem value="Niederlande" className={selectItemClass}>Niederlande</SelectItem>
                      <SelectItem value="Belgien" className={selectItemClass}>Belgien</SelectItem>
                      <SelectItem value="Luxemburg" className={selectItemClass}>Luxemburg</SelectItem>
                      <SelectItem value="Vereinigtes Königreich" className={selectItemClass}>Vereinigtes Königreich</SelectItem>
                      <SelectItem value="Spanien" className={selectItemClass}>Spanien</SelectItem>
                      <SelectItem value="Polen" className={selectItemClass}>Polen</SelectItem>
                      <SelectItem value="Tschechien" className={selectItemClass}>Tschechien</SelectItem>
                      <SelectItem value="Dänemark" className={selectItemClass}>Dänemark</SelectItem>
                      <SelectItem value="Schweden" className={selectItemClass}>Schweden</SelectItem>
                      <SelectItem value="Norwegen" className={selectItemClass}>Norwegen</SelectItem>
                      <SelectItem value="Türkei" className={selectItemClass}>Türkei</SelectItem>
                      <SelectItem value="Russland" className={selectItemClass}>Russland</SelectItem>
                      <SelectItem value="USA" className={selectItemClass}>USA</SelectItem>
                    </SelectContent>
                  </Select>
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Kontaktdaten</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="mobileNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Mobilnummer</FormLabel>
                  <div className="flex gap-2">
                    <FormField
                      control={form.control}
                      name="mobilePrefix"
                      render={({ field: prefixField }) => (
                        <Select onValueChange={prefixField.onChange} value={prefixField.value || "+49"}>
                          <SelectTrigger className={`${selectTriggerClass} w-[100px] shrink-0`} data-testid="select-mobile-prefix">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className={selectContentClass}>
                            {PHONE_PREFIXES.map((p) => (
                              <SelectItem key={p.code} value={p.code} className={selectItemClass}>
                                {p.code} {p.country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <FormControl>
                      <Input {...field} value={field.value || ""} placeholder="170 1234567" className={`${inputClass} flex-1`} data-testid="input-mobile" />
                    </FormControl>
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phoneNumber"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Telefonnummer</FormLabel>
                  <div className="flex gap-2">
                    <FormField
                      control={form.control}
                      name="phonePrefix"
                      render={({ field: prefixField }) => (
                        <Select onValueChange={prefixField.onChange} value={prefixField.value || "+49"}>
                          <SelectTrigger className={`${selectTriggerClass} w-[100px] shrink-0`} data-testid="select-phone-prefix">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent className={selectContentClass}>
                            {PHONE_PREFIXES.map((p) => (
                              <SelectItem key={p.code} value={p.code} className={selectItemClass}>
                                {p.code} {p.country}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    />
                    <FormControl>
                      <Input {...field} value={field.value || ""} placeholder="30 1234567" className={`${inputClass} flex-1`} data-testid="input-phone" />
                    </FormControl>
                  </div>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email1"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>E-Mail Adresse 1</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value || ""} type="email" placeholder="max@email.de" className={inputClass} data-testid="input-email1" />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email2"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>E-Mail Adresse 2</FormLabel>
                  <FormControl>
                    <Input {...field} value={field.value || ""} type="email" placeholder="max@business.de" className={inputClass} data-testid="input-email2" />
                  </FormControl>
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Präferenzen</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { name: "preference1" as const, label: "Präferenz 1 – Getränk", cat: 1 },
              { name: "preference2" as const, label: "Präferenz 2 – Essen", cat: 2 },
              { name: "preference3" as const, label: "Präferenz 3 – Spiel", cat: 3 },
              { name: "preference4" as const, label: "Präferenz 4 – Sonstiges", cat: 4 },
            ].map((pref) => {
              const options = getPrefOptions(pref.cat);
              return (
                <FormField
                  key={pref.name}
                  control={form.control}
                  name={pref.name}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className={labelClass}>{pref.label}</FormLabel>
                      {options.length > 0 ? (
                        <Select onValueChange={field.onChange} value={field.value || undefined}>
                          <FormControl>
                            <SelectTrigger className={selectTriggerClass} data-testid={`select-${pref.name}`}>
                              <SelectValue placeholder="Auswählen..." />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent className={selectContentClass}>
                            {options.map((o) => (
                              <SelectItem key={o.id} value={o.value} className={selectItemClass}>
                                {o.value}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <FormControl>
                          <Input {...field} value={field.value || ""} placeholder="Freitext..." className={inputClass} data-testid={`input-${pref.name}`} />
                        </FormControl>
                      )}
                    </FormItem>
                  )}
                />
              );
            })}
          </div>
        </div>

        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Spielerkarte</h3>
          <FormField
            control={form.control}
            name="hasPlayerCard"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between">
                <FormLabel className={labelClass}>Spielerkarte vorhanden</FormLabel>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-amber-600"
                    data-testid="switch-player-card"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          {hasPlayerCard && (
            <FormField
              control={form.control}
              name="playerLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className={labelClass}>Spielerlevel</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value || undefined}>
                    <FormControl>
                      <SelectTrigger className={selectTriggerClass} data-testid="select-player-level">
                        <SelectValue placeholder="Level wählen" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className={selectContentClass}>
                      <SelectItem value="Bronze" className={selectItemClass}>Bronze</SelectItem>
                      <SelectItem value="Silber" className={selectItemClass}>Silber</SelectItem>
                      <SelectItem value="Gold" className={selectItemClass}>Gold</SelectItem>
                      <SelectItem value="Platin" className={selectItemClass}>Platin</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        <FormField
          control={form.control}
          name="notes"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={labelClass}>Notizen</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={field.value || ""}
                  placeholder="Zusätzliche Informationen zum Gast..."
                  className="bg-white border border-gray-400 text-gray-900 placeholder:text-gray-400 focus:border-amber-500 focus:ring-amber-500/20 min-h-[80px] resize-none rounded-lg"
                  data-testid="textarea-notes"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="w-full h-12 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-xl shadow-sm transition-all duration-200"
          data-testid="button-submit-guest"
        >
          {isPending ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <UserPlus className="w-4 h-4 mr-2" />
          )}
          {isPending ? "Wird gespeichert..." : "Gast registrieren"}
        </Button>
      </form>
    </Form>
  );
}
