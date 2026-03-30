"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";

interface ProductShowcaseProps {
  onAddToCart: (productId: string, quantityInKg?: number) => void;
  onQuickView: (productId: string) => void;
}

const categoriesFR = {
  all: "Tous les Produits",
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  sale: "Salé",
  beldi: "Beldi",
};

export function ProductShowcase({
  onAddToCart,
  onQuickView,
}: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [displayCount, setDisplayCount] = useState(8);

  const categories = [
    { key: "all", label: categoriesFR.all },
    { key: "patisseries", label: categoriesFR.patisseries },
    { key: "boulangerie", label: categoriesFR.boulangerie },
    { key: "viennoiserie", label: categoriesFR.viennoiserie },
    { key: "sale", label: categoriesFR.sale },
    { key: "beldi", label: categoriesFR.beldi },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedCategory === "all") return true;
      return (
        product.category.fr ===
        categoriesFR[selectedCategory as keyof typeof categoriesFR]
      );
    });
  }, [selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, displayCount);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6] py-16 sm:py-20 lg:py-24"
    >
      {/* Decorative background */}
      <div className="absolute left-0 top-0 h-64 w-64 rounded-full bg-amber-200/20 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
            
            Sélection artisanale
          </div>

          <h2 className="font-great-vibes text-4xl text-amber-500 sm:text-5xl md:text-6xl">
            Notre Collection Exquise
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-playfair text-base leading-7 text-foreground/70 sm:text-lg md:text-xl">
            Des créations délicates inspirées du savoir-faire marocain,
            préparées avec passion pour sublimer chaque instant gourmand.
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 sm:gap-3">
          {categories.map((category) => {
            const isActive = selectedCategory === category.key;

            return (
              <button
                key={category.key}
                onClick={() => {
                  setSelectedCategory(category.key);
                  setDisplayCount(8);
                }}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 sm:px-5 sm:py-2.5 ${
                  isActive
                    ? "border-amber-500 bg-amber-500 text-white shadow-md"
                    : "border-amber-200 bg-white/80 text-foreground/80 backdrop-blur hover:border-amber-300 hover:bg-amber-50 hover:text-amber-600"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Results */}
        <div className="mb-8 text-center">
          <Badge className="rounded-full bg-[#c2905e] px-4 py-1.5 text-sm text-white shadow-sm">
            Affichage de {displayedProducts.length} produit
            {displayedProducts.length > 1 ? "s" : ""}
            {selectedCategory !== "all" && (
              <span className="ml-1 opacity-90">
                · {categories.find((c) => c.key === selectedCategory)?.label}
              </span>
            )}
          </Badge>
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 16 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: "easeOut",
                  }}
                  className="h-full"
                >
                  <ProductCard
                    product={product}
                    language="fr"
                    onAddToCart={onAddToCart}
                    onQuickView={onQuickView}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="mx-auto max-w-xl rounded-3xl border border-amber-100 bg-white/80 px-6 py-14 text-center shadow-sm backdrop-blur">
            <h3 className="mb-2 text-xl font-semibold text-foreground">
              Aucun produit trouvé
            </h3>
            <p className="text-muted-foreground">
              Aucun produit n&apos;est disponible dans cette catégorie pour le
              moment.
            </p>
          </div>
        )}

        {/* Load More */}
        {displayCount < filteredProducts.length && (
          <div className="mt-10 text-center">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setDisplayCount((prev) => prev + 8)}
              className="rounded-full border-amber-400 bg-white/80 px-8 text-amber-600 shadow-sm backdrop-blur transition-all duration-300 hover:bg-amber-500 hover:text-white"
            >
              Voir Plus de Produits
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}