"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Filter } from "lucide-react";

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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.4, 0.25, 1],
    },
  },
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
      className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      {/* Subtle decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[600px] w-[600px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#cbad8c]/5 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[700px] w-[700px] translate-x-1/3 translate-y-1/3 rounded-full bg-[#cbad8c]/5 blur-3xl" />
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#cbad8c]/30 bg-gradient-to-r from-[#cbad8c]/8 to-[#cbad8c]/5 px-5 py-2.5 shadow-sm">
            <Sparkles className="h-4 w-4 text-[#cbad8c]" />
            <span className="font-poppins text-xs font-semibold uppercase tracking-[0.2em] text-[#8b7355]">
              Collection Premium
            </span>
          </div>

          {/* Title */}
          <h2 className="mb-4 font-playfair text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Nos Créations
            <span className="mt-2 block font-great-vibes text-5xl font-normal text-[#cbad8c] sm:text-6xl lg:text-7xl">
              Artisanales
            </span>
          </h2>

          {/* Divider */}
          <div className="my-6 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#cbad8c]/40" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#cbad8c]/40" />
          </div>

          {/* Description */}
          <p className="mx-auto max-w-2xl font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg">
            Des créations délicates inspirées du savoir-faire marocain,
            préparées avec passion pour sublimer vos moments gourmands.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-neutral-600">
            <Filter className="h-4 w-4 text-[#cbad8c]" />
            <span className="font-poppins font-medium">Filtrer par catégorie</span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((category, index) => {
              const isActive = selectedCategory === category.key;

              return (
                <motion.button
                  key={category.key}
                  variants={itemVariants}
                  onClick={() => {
                    setSelectedCategory(category.key);
                    setDisplayCount(8);
                  }}
                  className={`rounded-full border-2 px-5 py-2.5 font-poppins text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "border-[#cbad8c] bg-[#cbad8c] text-white shadow-lg shadow-[#cbad8c]/25"
                      : "border-[#cbad8c]/20 bg-white text-neutral-700 hover:border-[#cbad8c]/50 hover:bg-[#cbad8c]/5"
                  }`}
                >
                  {category.label}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Results Counter */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#cbad8c]/20 bg-white px-5 py-2.5 shadow-sm">
            <span className="font-poppins text-sm text-neutral-600">
              <span className="font-semibold text-[#cbad8c]">
                {displayedProducts.length}
              </span>{" "}
              produit{displayedProducts.length > 1 ? "s" : ""}
              {selectedCategory !== "all" && (
                <span className="ml-2 text-neutral-500">
                  · {categories.find((c) => c.key === selectedCategory)?.label}
                </span>
              )}
            </span>
          </div>
        </motion.div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="mb-16 grid grid-cols-1 gap-6 xs:grid-cols-2 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {displayedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.9 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.05,
                    ease: [0.25, 0.4, 0.25, 1],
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="mx-auto mb-16 max-w-lg rounded-2xl border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#cbad8c]/5 px-8 py-16 text-center shadow-lg"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#cbad8c]/10">
              <Filter className="h-8 w-8 text-[#cbad8c]" />
            </div>
            <h3 className="mb-2 font-playfair text-xl font-semibold text-neutral-900">
              Aucun produit trouvé
            </h3>
            <p className="font-poppins text-sm text-neutral-600">
              Aucun produit n&apos;est disponible dans cette catégorie pour le
              moment.
            </p>
          </motion.div>
        )}

        {/* Load More Button */}
        {displayCount < filteredProducts.length && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <Button
              onClick={() => setDisplayCount((prev) => prev + 8)}
              size="lg"
              className="group h-14 rounded-full border-2 border-[#cbad8c]/30 bg-white px-8 font-poppins text-sm font-semibold uppercase tracking-wider text-[#8b7355] shadow-lg transition-all duration-300 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-white hover:shadow-xl hover:shadow-[#cbad8c]/20"
            >
              Voir Plus de Produits
              <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Button>
          </motion.div>
        )}
      </div>
    </section>
  );
}