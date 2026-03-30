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

      // Ensure API receives the exact names it expects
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

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center p-12 bg-white rounded-[32px] border border-amber-100 shadow-2xl"
      >
        <div className="w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-amber-200">
          <Check className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-playfair font-bold text-amber-600 mb-4">
          Demande Reçue !
        </h2>
        <p className="text-muted-foreground max-w-sm mb-8">
          Merci ! Notre chef pâtissier étudie votre demande et vous contactera
          bientôt par téléphone ou WhatsApp pour confirmer les détails.
        </p>
        <Button
          onClick={() => window.location.reload()}
          className="rounded-full bg-amber-500 hover:bg-amber-600 px-8 py-6 h-auto text-lg"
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
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
      >
        <input type="hidden" name="eventType" value={selectedType} />
        <input type="hidden" name="guests" value={guestCount} />
        <input type="hidden" name="totalPrice" value={estimatedPrice} />

        {/* COLONNE GAUCHE */}
        <div className="lg:col-span-7 space-y-10">
          {/* Étape 1 */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">
                1
              </div>
              <h3 className="font-playfair text-2xl font-bold text-foreground">
                Choisissez votre style
              </h3>
            </div>

            <RadioGroup
              defaultValue={selectedType}
              onValueChange={setSelectedType}
              className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4"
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
                        "flex flex-col h-full items-center text-center gap-3 p-5 rounded-[24px] border-2 cursor-pointer transition-all duration-300 bg-white shadow-sm",
                        isSelected
                          ? "border-amber-500 bg-amber-50/50 shadow-amber-100"
                          : "border-amber-50 hover:border-amber-200"
                      )}
                    >
                      <div
                        className={cn(
                          "p-3 rounded-2xl transition-all duration-500",
                          isSelected
                            ? "bg-amber-500 text-white rotate-6 scale-110"
                            : "bg-amber-50 text-amber-500"
                        )}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span
                          className={cn(
                            "block font-bold text-base mb-1",
                            isSelected ? "text-amber-700" : "text-gray-700"
                          )}
                        >
                          {type.label}
                        </span>
                        <span className="text-xs text-muted-foreground leading-tight line-clamp-2">
                          {type.description}
                        </span>
                      </div>
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </section>

          {/* Étape 2 */}
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">
                2
              </div>
              <h3 className="font-playfair text-2xl font-bold text-foreground">
                Personnalisation du gâteau
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/50 p-6 rounded-[28px] border border-amber-100/50 shadow-inner">
              <div className="space-y-2">
                <Label htmlFor="guestsDisplay" className="text-sm font-semibold text-amber-800">
                  Nombre d'invités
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
                  className="rounded-xl border-amber-100 focus:ring-amber-500 h-12 text-lg font-bold"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="flavor" className="text-sm font-semibold text-amber-800">
                  Parfum souhaité
                </Label>
                <Input
                  id="flavor"
                  name="flavor"
                  required
                  placeholder="Ex: Vanille-Amande, Chocolat..."
                  className="rounded-xl border-amber-100 h-12"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="cakeMessage" className="text-sm font-semibold text-amber-800">
                  Message sur le gâteau
                </Label>
                <Input
                  id="cakeMessage"
                  name="cakeMessage"
                  placeholder='Ex: "Joyeux anniversaire Sara"'
                  className="rounded-xl border-amber-100 h-12"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="design" className="text-sm font-semibold text-amber-800">
                  Détails du design
                </Label>
                <Textarea
                  id="design"
                  name="design"
                  rows={4}
                  required
                  placeholder="Couleurs, thème, étage, fleurs, style souhaité..."
                  className="rounded-2xl border-amber-100 focus:ring-amber-500 resize-none"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="notes" className="text-sm font-semibold text-amber-800">
                  Notes supplémentaires
                </Label>
                <Textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  placeholder="Toute précision utile pour votre commande..."
                  className="rounded-2xl border-amber-100 focus:ring-amber-500 resize-none"
                />
              </div>

              <div className="md:col-span-2">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-amber-200 rounded-[20px] cursor-pointer bg-white hover:bg-amber-50 transition-colors">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2 text-amber-400" />
                    <p className="text-sm text-amber-600 font-medium">
                      Image d'inspiration (Optionnel)
                    </p>
                    {selectedFileName && (
                      <p className="text-xs text-amber-500 mt-1">
                        {selectedFileName}
                      </p>
                    )}
                  </div>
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
          <section className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white font-bold text-sm shadow-md">
                3
              </div>
              <h3 className="font-playfair text-2xl font-bold text-foreground">
                Vos coordonnées
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative group md:col-span-2">
                <User className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="name"
                  required
                  placeholder="Votre nom complet"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>

              <div className="relative group">
                <Phone className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="phone"
                  required
                  placeholder="Téléphone"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>

              <div className="relative group">
                <Mail className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="email"
                  type="email"
                  required
                  placeholder="Adresse email"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>

              <div className="relative group">
                <CalendarIcon className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="eventDate"
                  required
                  type="date"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>

              <div className="relative group">
                <MapPin className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="city"
                  placeholder="Ville"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>

              <div className="relative group md:col-span-2">
                <MapPin className="absolute left-4 top-4 h-4 w-4 text-amber-400" />
                <Input
                  name="address"
                  placeholder="Adresse complète (optionnel)"
                  className="pl-11 rounded-xl h-12 border-amber-100 focus:ring-amber-500"
                />
              </div>
            </div>
          </section>
        </div>

        {/* COLONNE DROITE */}
        <div className="lg:col-span-5 relative mt-10 lg:mt-0">
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-[32px] bg-white border border-amber-100 shadow-2xl">
              <div className="bg-amber-600 p-8 text-white">
                <h4 className="font-great-vibes text-4xl mb-1">
                  Résumé de l'œuvre
                </h4>
                <p className="text-amber-100 text-xs tracking-widest uppercase">
                  Pâtisserie Les Jumeaux
                </p>
              </div>

              <div className="p-8 space-y-6">
                <div className="flex justify-between items-center text-sm border-b border-amber-50 pb-4">
                  <span className="text-muted-foreground italic">Type de gâteau</span>
                  <span className="font-bold text-amber-700">
                    {selectedTypeData?.label}
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm border-b border-amber-50 pb-4">
                  <span className="text-muted-foreground italic">Prix au convive</span>
                  <span className="font-medium text-foreground">
                    {selectedTypeData?.price} DH
                  </span>
                </div>

                <div className="flex justify-between items-center text-sm border-b border-amber-50 pb-4">
                  <span className="text-muted-foreground italic">Nombre d'invités</span>
                  <span className="font-bold text-amber-700">
                    {guestCount} pers.
                  </span>
                </div>

                <div className="py-4 text-center">
                  <span className="block text-sm text-muted-foreground mb-1">
                    Total estimé
                  </span>
                  <span className="text-5xl font-playfair font-bold text-amber-600">
                    {estimatedPrice}{" "}
                    <span className="text-lg font-sans text-amber-400">DH</span>
                  </span>
                </div>

                <div className="rounded-2xl bg-amber-50 p-4 flex gap-3">
                  <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-amber-800 leading-relaxed italic">
                    Le prix final peut varier en fonction des décorations
                    spécifiques, du niveau de détail et des éléments premium.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-amber-100 p-4 flex gap-3">
                  <MessageSquare className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-amber-700 leading-relaxed italic">
                    Après validation, une confirmation peut s’ouvrir via WhatsApp
                    automatiquement.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || guestCount < 10}
                  className="w-full h-16 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-lg font-bold shadow-lg shadow-amber-200 group"
                >
                  {isSubmitting ? "Envoi en cours..." : "Valider ma demande"}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <p className="text-center text-[10px] text-muted-foreground mt-4">
                  Aucun paiement n'est requis à cette étape.
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}