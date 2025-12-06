"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, Phone, Mail, User } from "lucide-react"

export function CustomCakeForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  event.preventDefault()
  setIsSubmitting(true)
  setIsSubmitted(false)

  const formData = new FormData(event.currentTarget)

  const res = await fetch("/api/custom-cake", {
    method: "POST",
    body: formData,
  })

  if (!res.ok) {
    alert("Erreur lors de l’envoi. Réessayez.")
    setIsSubmitting(false)
    return
  }

  setIsSubmitting(false)
  setIsSubmitted(true)
  event.currentTarget.reset()
}


  return (
    <form
      onSubmit={handleSubmit}
      className="moroccan-card bg-background/80 backdrop-blur-sm rounded-2xl border border-[#e4d6bd] p-6 md:p-8 space-y-6 shadow-sm"
    >
      {/* Infos client */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Nom complet</Label>
          <div className="relative">
            <Input id="name" name="name" required placeholder="Votre nom complet" className="pl-9" />
            <User className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Téléphone</Label>
          <div className="relative">
            <Input
              id="phone"
              name="phone"
              type="tel"
              required
              placeholder="+212 6 XX XX XX XX"
              className="pl-9"
            />
            <Phone className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email (optionnel)</Label>
          <div className="relative">
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="vous@example.com"
              className="pl-9"
            />
            <Mail className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="eventDate">Date de l’événement</Label>
          <div className="relative">
            <Input id="eventDate" name="eventDate" type="date" required className="pl-9" />
            <CalendarIcon className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* Détails gâteau */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="eventType">Type d’événement</Label>
          <Select name="eventType">
            <SelectTrigger id="eventType">
              <SelectValue placeholder="Sélectionnez un événement" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="anniversaire">Anniversaire</SelectItem>
              <SelectItem value="mariage">Mariage</SelectItem>
              <SelectItem value="bapteme">Baptême</SelectItem>
              <SelectItem value="entreprise">Événement d’entreprise</SelectItem>
              <SelectItem value="autre">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="guests">Nombre de personnes</Label>
          <Input
            id="guests"
            name="guests"
            type="number"
            min={4}
            max={300}
            placeholder="Ex : 12"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="flavor">Saveur principale</Label>
          <Input
            id="flavor"
            name="flavor"
            placeholder="Ex : chocolat, vanille, amandes, pistache…"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="budget">Budget approximatif (MAD)</Label>
          <Input
            id="budget"
            name="budget"
            type="number"
            min={0}
            placeholder="Ex : 400"
          />
        </div>
      </div>

      {/* Design & message */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="design">Description du design souhaité</Label>
          <Textarea
            id="design"
            name="design"
            rows={4}
            placeholder="Couleurs, thème (traditionnel marocain, moderne, floral, enfant, etc.), niveaux, formes..."
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cakeMessage">Message à inscrire sur le gâteau</Label>
          <Input
            id="cakeMessage"
            name="cakeMessage"
            maxLength={80}
            placeholder="Ex : Joyeux anniversaire Salma ❤️"
          />
          <p className="text-xs text-muted-foreground">
            Maximum 80 caractères.
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="referenceImage">Image de référence (optionnel)</Label>
          <Input id="referenceImage" name="referenceImage" type="file" accept="image/*" />
          <p className="text-xs text-muted-foreground">
            Vous pouvez ajouter une photo d’inspiration (modèle trouvé sur internet, croquis, etc.).
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="notes">Informations complémentaires</Label>
          <Textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Allergies, contraintes particulières, décoration spécifique, heure souhaitée de retrait / livraison…"
          />
        </div>
      </div>

      {/* Submit */}
      <div className="pt-4 border-t border-[#e4d6bd] flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
          Votre demande sera traitée par notre équipe, qui vous contactera pour confirmer le design,
          le prix final et les détails de l’événement.
        </p>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#d0a84b] hover:bg-[#c2905e] text-white px-6"
        >
          {isSubmitting ? "Envoi en cours..." : "Envoyer la demande"}
        </Button>
      </div>

      {isSubmitted && (
        <p className="text-sm text-emerald-600 mt-2">
          Merci ! Votre demande a été envoyée. Nous vous contacterons rapidement pour la confirmer.
        </p>
      )}
    </form>
  )
}
