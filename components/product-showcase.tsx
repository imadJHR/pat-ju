"use client"

import { useState } from "react"
import { ProductCard } from "./product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { products } from "@/data/products"

interface ProductShowcaseProps {
  onAddToCart: (productId: string, quantityInKg?: number) => void
  onQuickView: (productId: string) => void
}

const categoriesFR = {
  all: "Tous les Produits",
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  sale: "Salé",
  beldi: "Beldi",
}

export function ProductShowcase({ onAddToCart, onQuickView }: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [displayCount, setDisplayCount] = useState(8)

  const categories = [
    { key: "all", label: categoriesFR.all },
    { key: "patisseries", label: categoriesFR.patisseries },
    { key: "boulangerie", label: categoriesFR.boulangerie },
    { key: "viennoiserie", label: categoriesFR.viennoiserie },
    { key: "sale", label: categoriesFR.sale },
    { key: "beldi", label: categoriesFR.beldi },
  ]

  // Filtrer les produits selon la catégorie FR
  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "all") return true
    return product.category.fr === categoriesFR[selectedCategory as keyof typeof categoriesFR]
  })

  const displayedProducts = filteredProducts.slice(0, displayCount)

  return (
    <section id="products" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-great-vibes text-4xl md:text-5xl text-[#d0a84b] mb-4">
            Notre Collection Exquise
          </h2>
          <p className="font-playfair text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Fabriquées avec amour selon des recettes marocaines traditionnelles
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <Button
              key={category.key}
              variant={selectedCategory === category.key ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setSelectedCategory(category.key)
                setDisplayCount(8)
              }}
              className={`transition-all duration-200 ${
                selectedCategory === category.key
                  ? "bg-[#d0a84b] text-white border-[#d0a84b] hover:bg-[#c2905e]"
                  : "border-[#e6e0d4] hover:bg-[#d0a84b]/30 hover:text-primary"
              }`}
            >
              {category.label}
            </Button>
          ))}
        </div>

        {/* Résultats */}
        <div className="text-center mb-8">
          <Badge variant="secondary" className="text-sm bg-[#c2905e] text-white">
            Affichage de {displayedProducts.length} produits
          </Badge>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          {displayedProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <ProductCard
                product={product}
                language="fr"
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
              />
            </div>
          ))}
        </div>

        {/* Load More */}
        {displayCount < filteredProducts.length && (
          <div className="text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setDisplayCount(displayCount + 8)}
              className="bg-transparent border-[#d0a84b] text-[#d0a84b] hover:bg-[#d0a84b] hover:text-white transition-all duration-200"
            >
              Voir Plus de Produits
            </Button>
          </div>
        )}

        {/* Aucun produit */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">Aucun produit trouvé dans cette catégorie.</p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  )
}
