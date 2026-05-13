"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  CalendarIcon,
  Phone,
  User,
  Check,
  Upload,
  ChefHat,
  IceCream,
  Crown,
  Info,
  ArrowRight,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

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

export function CustomCakeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedType, setSelectedType] = useState<string>(CAKE_TYPES[0].id);
  const [guestCount, setGuestCount] = useState<number>(10);
  const [selectedFileName, setSelectedFileName] = useState<string>("");

  const selectedTypeData = useMemo(
    () => CAKE_TYPES.find((t) => t.id === selectedType),
    [selectedType]
  );

  const estimatedPrice = useMemo(
    () => (selectedTypeData?.price || 0) * guestCount,
    [selectedTypeData, guestCount]
  );

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);

      formData.set("eventType", selectedType);
      formData.set("guests", String(guestCount));
      formData.set("totalPrice", String(estimatedPrice));

      const response = await fetch("/api/custom-cake", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi.");
      }

      setIsSubmitted(true);

      if (data?.whatsappUrl) {
        window.open(data.whatsappUrl, "_blank");
      }
    } catch (error) {
      console.error("Custom cake submit error:", error);
      alert("Une erreur est survenue lors de l'envoi de votre demande.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "h-12 rounded-2xl border-[#cbad8c]/20 bg-white/85 px-4 font-poppins text-sm shadow-sm transition-all duration-300 placeholder:text-neutral-400 focus-visible:border-[#cbad8c]/50 focus-visible:ring-[#cbad8c]/25 sm:h-13";

  const inputWithIconClassName =
    "h-12 rounded-2xl border-[#cbad8c]/20 bg-white/85 pl-11 pr-4 font-poppins text-sm shadow-sm transition-all duration-300 placeholder:text-neutral-400 focus-visible:border-[#cbad8c]/50 focus-visible:ring-[#cbad8c]/25 sm:h-13";

  const textareaClassName =
    "min-h-[130px] resize-none rounded-2xl border-[#cbad8c]/20 bg-white/85 px-4 py-3 font-poppins text-sm shadow-sm transition-all duration-300 placeholder:text-neutral-400 focus-visible:border-[#cbad8c]/50 focus-visible:ring-[#cbad8c]/25 sm:min-h-[150px]";

  const labelClassName = "font-poppins text-sm font-semibold text-[#8b7355]";

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="
          relative flex min-h-[520px] flex-col items-center justify-center overflow-hidden
          rounded-[2rem] border border-[#cbad8c]/20 bg-white/85 px-5 py-12
          text-center shadow-xl backdrop-blur-xl sm:px-8 lg:min-h-[620px]
        "
      >
        <div className="pointer-events-none absolute -top-24 right-[-80px] h-64 w-64 rounded-full bg-[#cbad8c]/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-100px] left-[-80px] h-72 w-72 rounded-full bg-[#b89968]/15 blur-3xl" />

        <div className="relative mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-gradient-to-br from-[#cbad8c] to-[#b89968] shadow-xl shadow-[#cbad8c]/25 sm:h-28 sm:w-28">
          <Check className="h-12 w-12 text-white sm:h-14 sm:w-14" />
        </div>

        <h2 className="relative font-playfair text-3xl font-bold text-[#cbad8c] sm:text-4xl">
          Demande Reçue !
        </h2>

        <p className="relative mt-4 max-w-md font-poppins text-sm leading-7 text-neutral-600 sm:text-base">
          Merci ! Notre chef pâtissier étudie votre demande et vous contactera
          bientôt par téléphone ou WhatsApp pour confirmer les détails.
        </p>

        <Button
          onClick={() => window.location.reload()}
          className="
            relative mt-8 h-12 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968]
            px-7 font-poppins text-sm font-semibold text-white shadow-lg
            transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
            sm:h-14 sm:px-8 sm:text-base
          "
        >
          Créer un autre gâteau
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="w-full">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 xl:gap-12"
      >
        <input type="hidden" name="eventType" value={selectedType} />
        <input type="hidden" name="guests" value={guestCount} />
        <input type="hidden" name="totalPrice" value={estimatedPrice} />

        {/* COLONNE GAUCHE */}
        <div className="space-y-8 lg:col-span-7 lg:space-y-10">
          {/* Étape 1 */}
          <section
            className="
              relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
              bg-white/75 p-4 shadow-sm backdrop-blur-xl sm:p-6
            "
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/50 to-transparent" />

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#cbad8c] to-[#b89968] font-poppins text-sm font-bold text-white shadow-md">
                1
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl">
                  Choisissez votre style
                </h3>
                <p className="mt-1 font-poppins text-sm text-neutral-500">
                  Sélectionnez le type de gâteau souhaité.
                </p>
              </div>
            </div>

            <RadioGroup
              defaultValue={selectedType}
              onValueChange={setSelectedType}
              className="grid grid-cols-1 gap-4 sm:grid-cols-3"
            >
              {CAKE_TYPES.map((type) => {
                const Icon = type.icon;
                const isSelected = selectedType === type.id;

                return (
                  <div key={type.id} className="relative">
                    <RadioGroupItem
                      value={type.id}
                      id={type.id}
                      className="peer sr-only"
                    />

                    <Label
                      htmlFor={type.id}
                      className={cn(
                        `
                          group flex h-full min-h-[190px] cursor-pointer flex-col items-center justify-center
                          gap-4 rounded-3xl border bg-white/85 p-5 text-center shadow-sm
                          backdrop-blur-xl transition-all duration-300 hover:-translate-y-1
                          hover:shadow-xl sm:min-h-[210px] sm:p-6
                        `,
                        isSelected
                          ? "border-[#cbad8c]/70 bg-[#cbad8c]/7 shadow-lg shadow-[#cbad8c]/10"
                          : "border-[#cbad8c]/20 hover:border-[#cbad8c]/45"
                      )}
                    >
                      <div
                        className={cn(
                          "rounded-2xl p-3 shadow-sm transition-all duration-500",
                          isSelected
                            ? "scale-110 rotate-6 bg-gradient-to-br from-[#cbad8c] to-[#b89968] text-white shadow-[#cbad8c]/25"
                            : "bg-[#cbad8c]/10 text-[#cbad8c] group-hover:scale-105"
                        )}
                      >
                        <Icon className="h-7 w-7" />
                      </div>

                      <div>
                        <span
                          className={cn(
                            "mb-2 block font-poppins text-sm font-bold leading-5 sm:text-base",
                            isSelected ? "text-[#8b7355]" : "text-neutral-800"
                          )}
                        >
                          {type.label}
                        </span>

                        <span className="line-clamp-2 font-poppins text-xs leading-relaxed text-neutral-600">
                          {type.description}
                        </span>

                        <span className="mt-3 inline-flex rounded-full bg-[#cbad8c]/10 px-3 py-1 font-poppins text-xs font-semibold text-[#8b7355]">
                          {type.price} DH / pers.
                        </span>
                      </div>
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </section>

          {/* Étape 2 */}
          <section
            className="
              relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
              bg-white/75 p-4 shadow-sm backdrop-blur-xl sm:p-6
            "
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/50 to-transparent" />

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#cbad8c] to-[#b89968] font-poppins text-sm font-bold text-white shadow-md">
                2
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl">
                  Personnalisation du gâteau
                </h3>
                <p className="mt-1 font-poppins text-sm text-neutral-500">
                  Parfum, message, design et image d&apos;inspiration.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              <div className="space-y-2">
                <Label htmlFor="guestsDisplay" className={labelClassName}>
                  Nombre d&apos;invités
                </Label>

                <Input
                  id="guestsDisplay"
                  type="number"
                  min={10}
                  required
                  value={guestCount}
                  onChange={(e) =>
                    setGuestCount(Math.max(10, parseInt(e.target.value) || 10))
                  }
                  className={cn(inputClassName, "text-base font-bold")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="flavor" className={labelClassName}>
                  Parfum souhaité
                </Label>

                <Input
                  id="flavor"
                  name="flavor"
                  required
                  placeholder="Ex: Vanille-Amande, Chocolat..."
                  className={inputClassName}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="cakeMessage" className={labelClassName}>
                  Message sur le gâteau
                </Label>

                <Input
                  id="cakeMessage"
                  name="cakeMessage"
                  placeholder='Ex: "Joyeux anniversaire Sara"'
                  className={inputClassName}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="design" className={labelClassName}>
                  Détails du design
                </Label>

                <Textarea
                  id="design"
                  name="design"
                  rows={4}
                  required
                  placeholder="Couleurs, thème, étage, fleurs, style souhaité..."
                  className={textareaClassName}
                />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="notes" className={labelClassName}>
                  Notes supplémentaires
                </Label>

                <Textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Toute précision utile pour votre commande..."
                  className={textareaClassName}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  className="
                    group flex min-h-40 w-full cursor-pointer flex-col items-center justify-center
                    rounded-3xl border border-dashed border-[#cbad8c]/35 bg-white/85 px-5 py-7
                    text-center shadow-sm backdrop-blur-xl transition-all duration-300
                    hover:-translate-y-0.5 hover:border-[#cbad8c]/60 hover:bg-[#cbad8c]/5 hover:shadow-md
                  "
                >
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-[#cbad8c]/20 bg-[#cbad8c]/10 transition-transform duration-300 group-hover:scale-105">
                    <Upload className="h-6 w-6 text-[#cbad8c]" />
                  </div>

                  <p className="font-poppins text-sm font-bold text-[#8b7355]">
                    Image d&apos;inspiration
                    <span className="ml-1 font-normal text-neutral-400">
                      (Optionnel)
                    </span>
                  </p>

                  <p className="mt-1 max-w-xs font-poppins text-xs leading-5 text-neutral-500">
                    Ajoutez une photo de référence pour mieux comprendre le style
                    souhaité.
                  </p>

                  {selectedFileName && (
                    <p className="mt-3 max-w-full truncate rounded-full bg-[#cbad8c]/10 px-4 py-1.5 font-poppins text-xs font-semibold text-[#8b7355]">
                      {selectedFileName}
                    </p>
                  )}

                  <input
                    id="referenceImage"
                    name="referenceImage"
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) =>
                      setSelectedFileName(e.target.files?.[0]?.name || "")
                    }
                  />
                </label>
              </div>
            </div>
          </section>

          {/* Étape 3 */}
          <section
            className="
              relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
              bg-white/75 p-4 shadow-sm backdrop-blur-xl sm:p-6
            "
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/50 to-transparent" />

            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#cbad8c] to-[#b89968] font-poppins text-sm font-bold text-white shadow-md">
                3
              </div>

              <div>
                <h3 className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl">
                  Vos coordonnées
                </h3>
                <p className="mt-1 font-poppins text-sm text-neutral-500">
                  Nous vous contacterons pour confirmer la demande.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="group relative sm:col-span-2">
                <User className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="name"
                  required
                  placeholder="Votre nom complet"
                  className={inputWithIconClassName}
                />
              </div>

              <div className="group relative">
                <Phone className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="phone"
                  required
                  placeholder="Téléphone"
                  className={inputWithIconClassName}
                />
              </div>

              <div className="group relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="email"
                  type="email"
                  required
                  placeholder="Adresse email"
                  className={inputWithIconClassName}
                />
              </div>

              <div className="group relative">
                <CalendarIcon className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="eventDate"
                  required
                  type="date"
                  className={inputWithIconClassName}
                />
              </div>

              <div className="group relative">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="city"
                  placeholder="Ville"
                  className={inputWithIconClassName}
                />
              </div>

              <div className="group relative sm:col-span-2">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cbad8c]" />
                <Input
                  name="address"
                  placeholder="Adresse complète (optionnel)"
                  className={inputWithIconClassName}
                />
              </div>
            </div>
          </section>
        </div>

        {/* COLONNE DROITE - STICKY SIDEBAR */}
        <div className="relative lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div
              className="
                relative overflow-hidden rounded-[2rem] border border-[#cbad8c]/20
                bg-white/90 shadow-xl backdrop-blur-xl
              "
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/60 to-transparent" />

              {/* Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-[#cbad8c] to-[#b89968] p-6 text-white sm:p-8">
                <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-white/15 blur-2xl" />
                <div className="absolute -bottom-24 left-[-70px] h-56 w-56 rounded-full bg-black/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/15 backdrop-blur-md">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>

                  <h4 className="font-great-vibes text-4xl leading-tight sm:text-5xl">
                    Résumé de votre commande
                  </h4>

                  <p className="mt-2 font-poppins text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                    Pâtisserie Les Jumeaux
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-5 p-5 sm:p-7">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3">
                    <span className="font-poppins text-xs text-neutral-600 sm:text-sm">
                      Type de gâteau
                    </span>
                    <span className="text-right font-poppins text-xs font-bold text-[#8b7355] sm:text-sm">
                      {selectedTypeData?.label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3">
                    <span className="font-poppins text-xs text-neutral-600 sm:text-sm">
                      Prix au convive
                    </span>
                    <span className="font-poppins text-xs font-semibold text-neutral-950 sm:text-sm">
                      {selectedTypeData?.price} DH
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#cbad8c]/15 bg-[#fbf7f1]/75 px-4 py-3">
                    <span className="font-poppins text-xs text-neutral-600 sm:text-sm">
                      Nombre d&apos;invités
                    </span>
                    <span className="font-poppins text-xs font-bold text-[#8b7355] sm:text-sm">
                      {guestCount} pers.
                    </span>
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-gradient-to-br from-[#cbad8c]/10 to-[#b89968]/5 px-4 py-6 text-center shadow-sm">
                  <span className="mb-2 block font-poppins text-sm text-neutral-600">
                    Total estimé
                  </span>

                  <span className="font-playfair text-5xl font-bold text-[#cbad8c] sm:text-6xl">
                    {estimatedPrice}
                    <span className="ml-2 font-poppins text-lg font-bold text-[#b89968]">
                      DH
                    </span>
                  </span>
                </div>

                <div className="flex gap-3 rounded-2xl border border-[#cbad8c]/15 bg-[#cbad8c]/7 p-4">
                  <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#cbad8c]" />
                  <p className="font-poppins text-xs leading-6 text-[#8b7355]">
                    Le prix final peut varier en fonction des décorations
                    spécifiques, du niveau de détail et des éléments premium.
                  </p>
                </div>

                <div className="flex gap-3 rounded-2xl border border-[#cbad8c]/20 bg-white/80 p-4 shadow-sm">
                  <MessageSquare className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#cbad8c]" />
                  <p className="font-poppins text-xs leading-6 text-[#8b7355]">
                    Après validation, une confirmation peut s&apos;ouvrir via
                    WhatsApp automatiquement.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || guestCount < 10}
                  className="
                    group h-14 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968]
                    font-poppins text-base font-bold text-white shadow-lg shadow-[#cbad8c]/25
                    transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
                    disabled:cursor-not-allowed disabled:opacity-50 sm:h-16 sm:text-lg
                  "
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      Valider ma demande
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </Button>

                <p className="text-center font-poppins text-[11px] leading-5 text-neutral-500">
                  Aucun paiement n&apos;est requis à cette étape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}