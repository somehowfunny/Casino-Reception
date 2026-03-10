import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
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

const guestFormSchema = z.object({
  firstName: z.string().min(1, "Vorname ist erforderlich"),
  lastName: z.string().min(1, "Nachname ist erforderlich"),
  dateOfBirth: z.string().min(1, "Geburtsdatum ist erforderlich"),
  nationality: z.string().optional(),
  idType: z.string().min(1, "Ausweisart ist erforderlich"),
  idNumber: z.string().min(1, "Ausweisnummer ist erforderlich"),
  hasPlayerCard: z.boolean().default(false),
  playerLevel: z.string().optional().nullable(),
  notes: z.string().optional().nullable(),
});

type GuestFormData = z.infer<typeof guestFormSchema>;

interface GuestFormProps {
  onSubmit: (data: GuestFormData) => void;
  isPending: boolean;
}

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
      hasPlayerCard: false,
      playerLevel: null,
      notes: "",
    },
  });

  const hasPlayerCard = form.watch("hasPlayerCard");

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="firstName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300 text-sm font-medium">Vorname *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Max"
                    className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-amber-500/20 h-11"
                    data-testid="input-first-name"
                  />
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
                <FormLabel className="text-gray-300 text-sm font-medium">Nachname *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Müller"
                    className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-amber-500/20 h-11"
                    data-testid="input-last-name"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="dateOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300 text-sm font-medium">Geburtsdatum *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="date"
                    className="bg-[#1a1a24] border-amber-900/20 text-white focus:border-amber-500/50 focus:ring-amber-500/20 h-11 [color-scheme:dark]"
                    data-testid="input-dob"
                  />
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
                <FormLabel className="text-gray-300 text-sm font-medium">Nationalität</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Deutsch"
                    className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-amber-500/20 h-11"
                    data-testid="input-nationality"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="idType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-300 text-sm font-medium">Ausweisart *</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger className="bg-[#1a1a24] border-amber-900/20 text-white focus:border-amber-500/50 focus:ring-amber-500/20 h-11" data-testid="select-id-type">
                      <SelectValue placeholder="Ausweis wählen" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="bg-[#1a1a24] border-amber-900/20">
                    <SelectItem value="Personalausweis" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Personalausweis</SelectItem>
                    <SelectItem value="Reisepass" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Reisepass</SelectItem>
                    <SelectItem value="Führerschein" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Führerschein</SelectItem>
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
                <FormLabel className="text-gray-300 text-sm font-medium">Ausweisnummer *</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="T220001293"
                    className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-amber-500/20 h-11"
                    data-testid="input-id-number"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="border border-amber-900/15 rounded-xl p-5 bg-[#16161f]/50 space-y-4">
          <FormField
            control={form.control}
            name="hasPlayerCard"
            render={({ field }) => (
              <FormItem className="flex items-center justify-between">
                <FormLabel className="text-gray-300 text-sm font-medium">Spielerkarte vorhanden</FormLabel>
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
                  <FormLabel className="text-gray-300 text-sm font-medium">Spielerlevel</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value || undefined}>
                    <FormControl>
                      <SelectTrigger className="bg-[#1a1a24] border-amber-900/20 text-white focus:border-amber-500/50 focus:ring-amber-500/20 h-11" data-testid="select-player-level">
                        <SelectValue placeholder="Level wählen" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-[#1a1a24] border-amber-900/20">
                      <SelectItem value="Bronze" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Bronze</SelectItem>
                      <SelectItem value="Silber" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Silber</SelectItem>
                      <SelectItem value="Gold" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Gold</SelectItem>
                      <SelectItem value="Platin" className="text-white focus:bg-amber-500/10 focus:text-amber-400">Platin</SelectItem>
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
              <FormLabel className="text-gray-300 text-sm font-medium">Notizen</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  value={field.value || ""}
                  placeholder="Zusätzliche Informationen zum Gast..."
                  className="bg-[#1a1a24] border-amber-900/20 text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-amber-500/20 min-h-[100px] resize-none"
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
          className="w-full h-12 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-black font-semibold rounded-xl shadow-lg shadow-amber-500/20 transition-all duration-200"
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
