"use client"

import { Card, CardContent } from "@/components/ui/card"
import { MoroccanDivider } from "./moroccan-divider"

export function AboutSection() {
  return (
    <section id="about" className="py-20 moroccan-section-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-great-vibes text-4xl md:text-5xl text-[#d0a84b] mb-4">Notre Héritage</h2>
          <p className="font-playfair text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Un Voyage à Travers la Tradition Culinaire Marocaine
          </p>
        </div>

        <MoroccanDivider symbol="✦" className="mb-16" />

        {/* Story */}
        <div className="max-w-4xl mx-auto mb-16">
          <div className="relative">
            <div className="absolute inset-0 moroccan-geometric opacity-30"></div>

            <Card className="moroccan-card relative z-10 bg-[#f4ead7]/80 backdrop-blur-sm">
              <CardContent className="p-8 md:p-12">
                <p className="font-playfair text-lg md:text-xl leading-relaxed text-center text-foreground">
                  Depuis des générations, Pâtisseries Les Jumeaux perpétue l&apos;art de la confection des
                  pâtisseries marocaines authentiques, en suivant des recettes ancestrales transmises à
                  travers les siècles. Chaque création raffinée reflète le riche patrimoine culinaire du
                  Maroc et raconte une histoire de tradition et de passion.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Méthodes Traditionnelles */}
          <Card
            className="moroccan-card text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-background/80 backdrop-blur-sm"
            style={{ animationDelay: "0ms" }}
          >
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 float-animation">
                <span className="text-3xl">🏺</span>
              </div>
              <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">Méthodes Traditionnelles</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nous utilisons uniquement des techniques traditionnelles et des ingrédients authentiques
                importés directement du Maroc.
              </p>
            </CardContent>
          </Card>

          {/* Ingrédients Premium */}
          <Card
            className="moroccan-card text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-background/80 backdrop-blur-sm"
            style={{ animationDelay: "100ms" }}
          >
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 float-animation">
                <span className="text-3xl">⭐</span>
              </div>
              <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">Ingrédients Premium</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Chaque pâtisserie est faite avec les meilleures amandes, miel et épices provenant de
                fournisseurs marocains de confiance.
              </p>
            </CardContent>
          </Card>

          {/* Artisanat d'Art */}
          <Card
            className="moroccan-card text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-background/80 backdrop-blur-sm"
            style={{ animationDelay: "200ms" }}
          >
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 float-animation">
                <span className="text-3xl">👨&zwj;🍳</span>
              </div>
              <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">Artisanat d&apos;Art</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Nos maîtres pâtissiers ont été formés aux méthodes traditionnelles de la confiserie
                marocaine.
              </p>
            </CardContent>
          </Card>

          {/* Années d'Expérience */}
          <Card
            className="moroccan-card text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2 bg-background/80 backdrop-blur-sm"
            style={{ animationDelay: "300ms" }}
          >
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 float-animation">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="font-playfair text-lg font-semibold text-foreground mb-3">Années d&apos;Expérience</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Des décennies d&apos;expertise dans la création de l&apos;équilibre parfait des saveurs et des
                textures.
              </p>
            </CardContent>
          </Card>

        </div>

      </div>
    </section>
  )
}