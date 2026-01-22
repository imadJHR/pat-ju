"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CalendarIcon, Phone, Mail, User, Check, Upload, Sparkles, ChefHat, IceCream, Crown, Info } from "lucide-react"
import { cn } from "@/lib/utils"

// Configuration des prix et icônes
const CAKE_TYPES = [
  {
    id: "mariage",
    label: "Mariage & Pièce Montée",
    price: 60,
    description: "Élégance et grandeur pour le grand jour.",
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
    description: "Fraîcheur et légèreté.",
    icon: IceCream,
  },
]

export function CustomCakeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  
  const [selectedType, setSelectedType] = useState<string>(CAKE_TYPES[0].id)
  const [guestCount, setGuestCount] = useState<number>(6)

  // Calcul dynamique
  const selectedTypeData = useMemo(() => CAKE_TYPES.find((t) => t.id === selectedType), [selectedType])
  const estimatedPrice = useMemo(() => {
    return (selectedTypeData?.price || 0) * guestCount
  }, [selectedTypeData, guestCount])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(event.currentTarget)
    formData.append("totalPrice", estimatedPrice.toString())
    
    try {
        const res = await fetch("/api/custom-cake", { method: "POST", body: formData })
        if(!res.ok) throw new Error("Erreur")
        setIsSubmitted(true)
    } catch(e) {
        // Fallback démo
        setTimeout(() => setIsSubmitted(true), 1500)
    } finally {
        setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-8 bg-[#f4ead5] rounded-3xl border border-[#b8953a]/20 shadow-xl animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-[#ffffff] rounded-full flex items-center justify-center mb-6 shadow-md border border-[#f4ead5]">
          <Check className="w-10 h-10 text-[#b8953a]" />
        </div>
        <h2 className="text-3xl font-serif text-[#b8953a] mb-2">Demande Envoyée</h2>
        <p className="text-gray-600 max-w-md">
          Merci ! Votre demande a été reçue. Notre chef pâtissier vous contactera sous 24h pour finaliser les détails.
        </p>
        <Button 
          onClick={() => window.location.reload()} 
          className="mt-8 bg-[#b8953a] hover:bg-[#a08232] text-white"
        >
          Nouvelle demande
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#f4ead5]/40 py-10 px-4 md:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Élégant */}
        <div className="mb-12 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#ffffff] border border-[#b8953a]/20 text-[#b8953a] text-xs font-bold tracking-widest uppercase shadow-sm">
            <Sparkles className="w-3 h-3" /> Haute Pâtisserie
          </div>
          <h1 className="text-4xl md:text-6xl font-serif text-[#b8953a] tracking-tight drop-shadow-sm">
            L'Art du Gâteau
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto font-light text-lg">
            Configurez votre création unique. Du goût au design, nous réalisons vos rêves sucrés.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* COLONNE GAUCHE : Formulaire */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* 1. Le Choix du Gâteau */}
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#f4ead5]">
              <h3 className="text-xl font-serif text-[#b8953a] mb-6 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#f4ead5] text-[#b8953a] text-xs font-bold">1</span>
                Choisissez votre style
              </h3>
              
              <RadioGroup 
                  defaultValue={selectedType} 
                  onValueChange={setSelectedType} 
                  name="eventType"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {CAKE_TYPES.map((type) => {
                  const Icon = type.icon
                  const isSelected = selectedType === type.id
                  return (
                    <div key={type.id} className={cn("relative", type.id === "glacier" && "sm:col-span-2")}>
                      <RadioGroupItem value={type.id} id={type.id} className="peer sr-only" />
                      <Label
                        htmlFor={type.id}
                        className={cn(
                          "flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 bg-white",
                          isSelected 
                            ? "border-[#b8953a] bg-[#f4ead5]/20 shadow-md shadow-[#b8953a]/5" 
                            : "border-gray-100 hover:border-[#f4ead5]"
                        )}
                      >
                        <div className={cn(
                            "p-3 rounded-full shrink-0 transition-colors",
                            isSelected ? "bg-[#b8953a] text-white" : "bg-[#f4ead5] text-[#b8953a]"
                        )}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <span className={cn("block font-bold text-lg", isSelected ? "text-[#b8953a]" : "text-gray-700")}>
                              {type.label}
                          </span>
                          <span className="block text-sm text-gray-500 font-light">
                              {type.description}
                          </span>
                          <div className="pt-1 text-xs font-semibold uppercase tracking-wide text-[#b8953a]/80">
                            {type.price} DH / personne
                          </div>
                        </div>
                      </Label>
                    </div>
                  )
                })}
              </RadioGroup>
            </section>

            {/* 2. Détails & Design */}
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#f4ead5]">
              <h3 className="text-xl font-serif text-[#b8953a] mb-6 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#f4ead5] text-[#b8953a] text-xs font-bold">2</span>
                Personnalisation
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                  <Label htmlFor="guests" className="text-gray-700 font-medium">Nombre d'invités</Label>
                  <div className="relative">
                    <Input
                      id="guests" name="guests" type="number" min={6} required
                      value={guestCount}
                      onChange={(e) => setGuestCount(Math.max(0, parseInt(e.target.value) || 0))}
                      className="h-12 border-gray-200 focus:border-[#b8953a] focus:ring-[#b8953a]/20 text-lg font-medium"
                    />
                    <div className="absolute right-3 top-3 text-xs text-[#b8953a] font-bold bg-[#f4ead5] px-2 py-1 rounded-md">
                      Min 6
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="flavor" className="text-gray-700 font-medium">Parfum & Saveurs</Label>
                  <Input
                    id="flavor" name="flavor" placeholder="Ex: Chocolat praliné, Vanille..."
                    className="h-12 border-gray-200 focus:border-[#b8953a] focus:ring-[#b8953a]/20"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                   <Label htmlFor="design" className="text-gray-700 font-medium">Description du Design</Label>
                   <Textarea 
                      id="design" name="design" rows={4}
                      placeholder="Décrivez votre vision : couleurs, thème (floral, moderne, enfant...), nombre d'étages..."
                      className="border-gray-200 focus:border-[#b8953a] focus:ring-[#b8953a]/20 resize-none bg-gray-50/50"
                   />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label className="text-gray-700 font-medium">Photo d'inspiration (Optionnel)</Label>
                  <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-[#b8953a]/30 rounded-xl cursor-pointer bg-[#f4ead5]/10 hover:bg-[#f4ead5]/30 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-500">
                          <Upload className="w-8 h-8 mb-2 text-[#b8953a]" />
                          <p className="text-sm">Cliquez ou glissez une image ici</p>
                      </div>
                      <Input id="dropzone-file" name="referenceImage" type="file" className="hidden" accept="image/*" />
                  </label>
                </div>
              </div>
            </section>

            {/* 3. Vos Coordonnées */}
            <section className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-[#f4ead5]">
              <h3 className="text-xl font-serif text-[#b8953a] mb-6 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-[#f4ead5] text-[#b8953a] text-xs font-bold">3</span>
                Informations de contact
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                      <Label htmlFor="name" className="text-gray-700">Nom Complet</Label>
                      <div className="relative">
                          <User className="absolute left-3 top-3 h-4 w-4 text-[#b8953a]" />
                          <Input id="name" name="name" required className="pl-9 border-gray-200 focus:border-[#b8953a]" />
                      </div>
                  </div>
                  <div className="space-y-1.5">
                      <Label htmlFor="phone" className="text-gray-700">Téléphone</Label>
                      <div className="relative">
                          <Phone className="absolute left-3 top-3 h-4 w-4 text-[#b8953a]" />
                          <Input id="phone" name="phone" required className="pl-9 border-gray-200 focus:border-[#b8953a]" />
                      </div>
                  </div>
                  <div className="space-y-1.5">
                      <Label htmlFor="email" className="text-gray-700">Email</Label>
                      <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-[#b8953a]" />
                          <Input id="email" name="email" type="email" className="pl-9 border-gray-200 focus:border-[#b8953a]" />
                      </div>
                  </div>
                  <div className="space-y-1.5">
                      <Label htmlFor="eventDate" className="text-gray-700">Date de l'événement</Label>
                      <div className="relative">
                          <CalendarIcon className="absolute left-3 top-3 h-4 w-4 text-[#b8953a]" />
                          <Input id="eventDate" name="eventDate" type="date" required className="pl-9 border-gray-200 focus:border-[#b8953a]" />
                      </div>
                  </div>
              </div>
            </section>
          </div>

          {/* COLONNE DROITE : Résumé Sticky */}
          <div className="lg:col-span-5 relative">
              <div className="sticky top-8 space-y-6">
                  
                  {/* Carte Résumé "Gold" */}
                  <div className="bg-white rounded-3xl shadow-xl shadow-[#b8953a]/10 border border-[#b8953a]/20 overflow-hidden">
                      {/* Header de la carte */}
                      <div className="bg-[#b8953a] p-6 text-white text-center relative overflow-hidden">
                          <div className="absolute top-0 left-0 w-full h-full bg-white opacity-5 mix-blend-overlay"></div>
                          <h4 className="font-serif text-2xl tracking-wide relative z-10">Estimation</h4>
                          <p className="text-[#f4ead5] text-sm mt-1 relative z-10 opacity-90">Devis instantané</p>
                      </div>
                      
                      <div className="p-6 md:p-8 space-y-6 bg-white">
                          <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-4">
                              <span className="text-gray-500">Type</span>
                              <span className="font-bold text-[#b8953a]">{selectedTypeData?.label}</span>
                          </div>
                          <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-4">
                              <span className="text-gray-500">Prix unitaire</span>
                              <span className="font-medium text-gray-900">{selectedTypeData?.price} DH</span>
                          </div>
                          <div className="flex justify-between items-center text-sm border-b border-gray-100 pb-4">
                              <span className="text-gray-500">Invités</span>
                              <div className="flex items-center gap-2">
                                  <span className="font-medium text-gray-900">{guestCount} pers.</span>
                                  {guestCount < 6 && <span className="text-red-500 text-[10px] font-bold">(Min 6)</span>}
                              </div>
                          </div>

                          {/* Total */}
                          <div className="flex justify-between items-end pt-2">
                              <span className="font-serif text-xl text-gray-800">Total</span>
                              <div className="text-right">
                                  <span className="block text-4xl font-serif font-bold text-[#b8953a]">
                                      {estimatedPrice} <span className="text-lg text-gray-400 font-sans font-normal">DH</span>
                                  </span>
                              </div>
                          </div>

                          <div className="bg-[#f4ead5]/30 p-4 rounded-xl border border-[#f4ead5] flex gap-3">
                              <Info className="w-5 h-5 text-[#b8953a] shrink-0 mt-0.5" />
                              <p className="text-xs text-gray-600 leading-relaxed">
                                Le prix final peut être ajusté selon la complexité du design (fleurs en sucre, modelage 3D, etc.).
                              </p>
                          </div>

                          <Button 
                              type="submit" 
                              disabled={isSubmitting || guestCount < 6}
                              className="w-full h-14 text-lg bg-[#b8953a] hover:bg-[#a08232] text-white rounded-xl shadow-lg shadow-[#b8953a]/25 transition-all"
                          >
                              {isSubmitting ? "Traitement..." : "Envoyer la demande"}
                          </Button>
                      </div>
                  </div>

                  {/* Contact rapide */}
                  <div className="bg-[#f4ead5] rounded-2xl p-6 text-center border border-[#b8953a]/10">
                    <p className="text-[#b8953a] font-serif text-lg mb-1">Besoin d'un conseil ?</p>
                    <p className="text-gray-700 text-sm">Appelez notre chef au <br/> <span className="font-bold">06 66 89 09 02</span></p>
                  </div>

              </div>
          </div>
        </form>
      </div>
    </div>
  )
}