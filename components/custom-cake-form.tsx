"use client";

import { useMemo, useState, useEffect } from "react";
import { localSlot, messageDraft, orderChat } from "@/lib/checkout-draft";
import {
  ArrowRight,
  CalendarIcon,
  ChefHat,
  Crown,
  IceCream,
  MapPin,
} from "@/components/brand-icons";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const CAKE_TYPES = [
  {
    id: "mariage",
    label: "Mariage & Pièce Montée",
    price: 60,
    description: "Élégance et grandeur pour votre grand jour.",
    icon: Crown,
  },
  {
    id: "personnalise",
    label: "Design Personnalisé",
    price: 75,
    description: "Thème unique, cake design sur mesure.",
    icon: ChefHat,
  },
  {
    id: "glacier",
    label: "Gâteau Glacé",
    price: 40,
    description: "Fraîcheur et légèreté artisanale.",
    icon: IceCream,
  },
];

const inputClassName =
  "h-12 rounded-none border-[#b9812f]/35 bg-white px-4 font-poppins text-sm text-[#34231a] shadow-none placeholder:text-[#9a8271] focus-visible:border-[#8e6228] focus-visible:ring-1 focus-visible:ring-[#b9812f]/30";
const iconInputClassName = cn(inputClassName, "pl-11");
const textareaClassName =
  "min-h-[132px] resize-y rounded-none border-[#b9812f]/35 bg-white px-4 py-3 font-poppins text-sm leading-6 text-[#34231a] shadow-none placeholder:text-[#9a8271] focus-visible:border-[#8e6228] focus-visible:ring-1 focus-visible:ring-[#b9812f]/30";
const labelClassName =
  "font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717]";
const sectionClassName = "border border-[#b9812f]/45 bg-[#fffaf2]";

function StepHeader({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="flex items-start gap-4 border-b border-[#b9812f]/25 px-5 py-5 sm:px-6">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#34231a] bg-[#34231a] font-poppins text-xs font-bold text-white">
        {number}
      </span>
      <div>
        <h3 className="font-poppins text-lg font-bold leading-tight tracking-[-0.025em] text-[#34231a] sm:text-xl">{title}</h3>
        <p className="mt-1 font-poppins text-xs leading-5 text-[#806b5e] sm:text-sm">{description}</p>
      </div>
    </div>
  );
}

export function CustomCakeForm() {
  const [today, setToday] = useState("");
  useEffect(() => setToday(localSlot(new Date()).slice(0, 10)), []);
  const [preview, setPreview] = useState<ReturnType<typeof messageDraft>>();
  const [selectedType, setSelectedType] = useState<string>(CAKE_TYPES[0].id);
  const [guestCount, setGuestCount] = useState<number>(10);

  const selectedTypeData = useMemo(
    () => CAKE_TYPES.find((type) => type.id === selectedType),
    [selectedType]
  );

  const estimatedPrice = useMemo(
    () => (selectedTypeData?.price || 0) * guestCount,
    [selectedTypeData, guestCount]
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (key: string) => String(data.get(key) || "").trim();
    const message = [
      "Bonjour Les Jumeaux, je souhaite un devis pour un gâteau personnalisé.",
      selectedTypeData?.label + " • " + guestCount + " personnes",
      "Date souhaitée • " + field("eventDate").split("-").reverse().join("/"),
      field("city") && "Ville • " + field("city"),
      "Parfum • " + field("flavor"),
      "Décor • " + field("design"),
      field("cakeMessage") && "Inscription • " + field("cakeMessage"),
      field("notes") && "Notes • " + field("notes"),
      "Estimation à confirmer • " + estimatedPrice + " MAD",
    ].filter(Boolean).join("\n");
    setPreview(messageDraft(message));
  };

  return (
    <form onChange={() => setPreview(undefined)} onSubmit={handleSubmit} className="grid min-w-0 gap-5 lg:grid-cols-[minmax(0,1fr)_300px] xl:grid-cols-[minmax(0,1fr)_320px]">

      <div className="min-w-0 space-y-5">
        <section className={sectionClassName}>
          <StepHeader number="01" title="Choisissez votre style" description="Sélectionnez le type de gâteau souhaité." />
          <div className="p-4 sm:p-6">
            <RadioGroup value={selectedType} onValueChange={value => { setSelectedType(value); setPreview(undefined); }} className="grid gap-3 md:grid-cols-3">
              {CAKE_TYPES.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.id;

                return (
                  <div key={type.id} className="relative min-w-0">
                    <RadioGroupItem value={type.id} id={type.id} className="peer sr-only" />
                    <Label
                      htmlFor={type.id}
                      className={cn(
                        "flex h-full min-h-[178px] cursor-pointer flex-col border p-4 transition-colors sm:p-5",
                        isSelected
                          ? "border-[#34231a] bg-[#34231a] text-white"
                          : "border-[#b9812f]/35 bg-white text-[#34231a] hover:border-[#8e6228] hover:bg-[#fffdf8]"
                      )}
                    >
                      <Icon className={cn("h-6 w-6", isSelected ? "text-[#e4bd72]" : "text-[#a8742a]")} />
                      <span className="mt-5 block font-poppins text-sm font-bold leading-5">{type.label}</span>
                      <span className={cn("mt-2 block font-poppins text-[11px] leading-5", isSelected ? "text-white/65" : "text-[#806b5e]")}>
                        {type.description}
                      </span>
                      <span className={cn("mt-auto pt-4 font-poppins text-xs font-bold", isSelected ? "text-[#e4bd72]" : "text-[#95672c]")}>
                        {type.price} DH / pers.
                      </span>
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </div>
        </section>

        <section className={sectionClassName}>
          <StepHeader number="02" title="Personnalisez votre gâteau" description="Précisez les saveurs, le message et le style visuel." />
          <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6">
            <div className="space-y-2">
              <Label htmlFor="guestsDisplay" className={labelClassName}>Nombre d’invités</Label>
              <Input
                id="guestsDisplay"
                type="number"
                min={10}
                required
                value={guestCount}
                onChange={(event) => setGuestCount(Math.max(10, parseInt(event.target.value) || 10))}
                className={cn(inputClassName, "font-bold")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="flavor" className={labelClassName}>Parfum souhaité</Label>
              <Input id="flavor" name="flavor" required placeholder="Ex : vanille-amande, chocolat..." className={inputClassName} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="cakeMessage" className={labelClassName}>Message sur le gâteau</Label>
              <Input id="cakeMessage" name="cakeMessage" placeholder="Ex : Joyeux anniversaire Sara" className={inputClassName} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="design" className={labelClassName}>Détails du design</Label>
              <Textarea id="design" name="design" rows={4} required placeholder="Couleurs, thème, étages, fleurs, style souhaité..." className={textareaClassName} />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="notes" className={labelClassName}>Notes supplémentaires</Label>
              <Textarea id="notes" name="notes" rows={3} placeholder="Toute précision utile pour votre commande..." className={textareaClassName} />
            </div>
          </div>
        </section>

        <section className={sectionClassName}>
          <StepHeader number="03" title="Votre événement" description="Ajoutez vos coordonnées et votre photo de référence directement dans WhatsApp." />
          <div className="grid gap-5 p-4 sm:grid-cols-2 sm:p-6">
            <FormField id="eventDate" label="Date de l’événement" icon={CalendarIcon}>
              <Input id="eventDate" name="eventDate" required type="date" min={today} className={iconInputClassName} />
            </FormField>
            <FormField id="city" label="Ville" icon={MapPin}>
              <Input id="city" name="city" placeholder="Ex : Casablanca" className={iconInputClassName} />
            </FormField>
          </div>
        </section>
      </div>

      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <div className="overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2]">
          <div className="bg-[#34231a] p-5 text-white sm:p-6">
            <h3 className="font-poppins text-xl font-bold leading-tight tracking-[-0.025em]">Résumé de votre demande</h3>
            <p className="mt-2 font-poppins text-[9px] font-semibold uppercase tracking-[0.16em] text-white/60">Pâtisserie Les Jumeaux</p>
          </div>

          <div className="p-4 sm:p-5">
            <dl className="divide-y divide-[#b9812f]/20 border-y border-[#b9812f]/20">
              <SummaryRow label="Type de gâteau" value={selectedTypeData?.label || ""} />
              <SummaryRow label="Prix par convive" value={`${selectedTypeData?.price || 0} DH`} />
              <SummaryRow label="Nombre d’invités" value={`${guestCount} pers.`} />
            </dl>

            <div className="mt-5 border border-[#b9812f]/35 bg-[#ead4af]/25 p-4">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717]">Total estimé</p>
              <p className="mt-2 font-poppins text-3xl font-extrabold tracking-[-0.04em] text-[#34231a] sm:text-4xl">{estimatedPrice.toLocaleString("fr-FR")} DH</p>
              <p className="mt-2 font-poppins text-[10px] leading-4 text-[#806b5e]">Le prix final sera confirmé après étude de votre demande.</p>
            </div>

            <Button
              type="submit"
              className="mt-5 h-13 w-full rounded-none border border-[#34231a] bg-[#34231a] px-4 font-poppins text-[11px] font-bold uppercase tracking-[0.08em] text-white shadow-none transition-colors hover:border-[#b47720] hover:bg-[#b47720] disabled:opacity-60"
            >
              Préparer ma demande <ArrowRight className="h-4 w-4" />
            </Button>
            {preview && <div aria-live="polite" className="mt-4 space-y-4 bg-white p-4 text-sm text-[#34231a]">
              <p className="whitespace-pre-wrap break-words">{preview.message}</p>
              {!preview.link && <label>Message long. Copiez-le et collez-le dans WhatsApp.
                <textarea className="w-full" readOnly value={preview.message} onFocus={e => e.target.select()} />
              </label>}
              <p>Envoyez le message dans WhatsApp pour recevoir une réponse de notre équipe.</p>
              <a className="flex min-h-12 items-center justify-center bg-emerald-800 px-3 font-bold text-white" href={preview.link ?? orderChat} target="_blank" rel="noopener noreferrer">Ouvrir WhatsApp</a>
            </div>}
          </div>
        </div>
      </aside>
    </form>
  );
}

function FormField({
  id,
  label,
  icon: Icon,
  className,
  children,
}: {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <Label htmlFor={id} className={labelClassName}>{label}</Label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-[#a8742a]" />
        {children}
      </div>
    </div>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 py-3 font-poppins text-xs">
      <dt className="text-[#806b5e]">{label}</dt>
      <dd className="max-w-[55%] text-right font-bold text-[#34231a]">{value}</dd>
    </div>
  );
}
