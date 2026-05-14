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
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  },
};

const shuffleProducts = <T,>(items: T[]) => {
  const shuffled = [...items];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[i],
    ];
  }

  return shuffled;
};

export function ProductShowcase({
  onAddToCart,
  onQuickView,
}: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [displayCount, setDisplayCount] = useState(12);

  const categories = [
    { key: "all", label: categoriesFR.all },
    { key: "patisseries", label: categoriesFR.patisseries },
    { key: "boulangerie", label: categoriesFR.boulangerie },
    { key: "viennoiserie", label: categoriesFR.viennoiserie },
    { key: "sale", label: categoriesFR.sale },
    { key: "beldi", label: categoriesFR.beldi },
  ];

  const randomProducts = useMemo(() => {
    return shuffleProducts(products);
  }, []);

  const filteredProducts = useMemo(() => {
    return randomProducts.filter((product) => {
      if (selectedCategory === "all") return true;

      return (
        product.category.fr ===
        categoriesFR[selectedCategory as keyof typeof categoriesFR]
      );
    });
  }, [randomProducts, selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, displayCount);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-white py-14 sm:py-20 md:py-24 lg:py-28 xl:py-32"
    >
      {/* Subtle decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/5 blur-3xl sm:h-[500px] sm:w-[500px] lg:h-[600px] lg:w-[600px]" />
        <div className="absolute bottom-0 right-0 h-[360px] w-[360px] translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/5 blur-3xl sm:h-[560px] sm:w-[560px] lg:h-[700px] lg:w-[700px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-3 sm:px-5 md:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12 md:mb-14 lg:mb-16"
        >
          {/* Badge */}
          <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#cbad8c]/30 bg-gradient-to-r from-[#cbad8c]/10 to-[#cbad8c]/5 px-4 py-2 shadow-sm sm:mb-6 sm:gap-2.5 sm:px-5 sm:py-2.5">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#cbad8c] sm:h-4 sm:w-4" />
            <span className="truncate font-poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8b7355] sm:text-xs sm:tracking-[0.2em]">
              Collection Premium
            </span>
          </div>

          {/* Title */}
          <h2 className="mb-4 font-playfair text-[34px] font-semibold leading-[1.05] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Nos Créations
            <span className="mt-1 block font-great-vibes text-[44px] font-normal leading-none text-[#cbad8c] sm:mt-2 sm:text-6xl lg:text-7xl">
              Artisanales
            </span>
          </h2>

          {/* Divider */}
          <div className="my-5 flex items-center justify-center gap-3 sm:my-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#cbad8c]/40 sm:w-16" />
            <div className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#cbad8c]/40 sm:w-16" />
          </div>

          {/* Description */}
          <p className="mx-auto max-w-2xl px-1 font-poppins text-sm leading-relaxed text-neutral-600 sm:text-base md:text-lg">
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
          className="mb-8 sm:mb-10 md:mb-12"
        >
          <div className="mb-4 flex items-center justify-center gap-2 text-sm text-neutral-600">
            <Filter className="h-4 w-4 shrink-0 text-[#cbad8c]" />
            <span className="font-poppins text-xs font-medium sm:text-sm">
              Filtrer par catégorie
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {categories.map((category) => {
              const isActive = selectedCategory === category.key;

              return (
                <motion.button
                  key={category.key}
                  variants={itemVariants}
                  onClick={() => {
                    setSelectedCategory(category.key);
                    setDisplayCount(12);
                  }}
                  className={`rounded-full border-2 px-3.5 py-2 font-poppins text-[11px] font-medium transition-all duration-300 sm:px-5 sm:py-2.5 sm:text-sm ${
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
          className="mb-8 text-center sm:mb-10"
        >
          <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#cbad8c]/20 bg-white px-4 py-2 shadow-sm sm:px-5 sm:py-2.5">
            <span className="truncate font-poppins text-xs text-neutral-600 sm:text-sm">
              <span className="font-semibold text-[#cbad8c]">
                {displayedProducts.length}
              </span>{" "}
              produit{displayedProducts.length > 1 ? "s" : ""}
              {selectedCategory !== "all" && (
                <span className="ml-1 text-neutral-500 sm:ml-2">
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
            className="
              mb-12 grid min-w-0 grid-cols-2 gap-3
              sm:mb-14 sm:gap-5
              md:grid-cols-3 md:gap-6
              lg:mb-16 lg:grid-cols-4 lg:gap-6
              xl:gap-7
            "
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
                    delay: index * 0.04,
                    ease: [0.25, 0.4, 0.25, 1] as const,
                  }}
                  className="h-full min-w-0"
                >
                  <ProductCard
                    product={product}
                    language="fr"
                    onAddToCart={onAddToCart}
                    onQuickView={onQuickView}
                    isPriority={index < 6}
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
            className="mx-auto mb-12 max-w-lg rounded-2xl border border-[#cbad8c]/20 bg-gradient-to-br from-white to-[#cbad8c]/5 px-5 py-12 text-center shadow-lg sm:mb-16 sm:px-8 sm:py-16"
          >
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#cbad8c]/10 sm:h-16 sm:w-16">
              <Filter className="h-7 w-7 text-[#cbad8c] sm:h-8 sm:w-8" />
            </div>

            <h3 className="mb-2 font-playfair text-lg font-semibold text-neutral-900 sm:text-xl">
              Aucun produit trouvé
            </h3>

            <p className="font-poppins text-sm leading-relaxed text-neutral-600">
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
            className="flex justify-center px-4"
          >
            <Button
              onClick={() => setDisplayCount((prev) => prev + 12)}
              size="lg"
              className="group h-12 w-full max-w-xs rounded-full border-2 border-[#cbad8c]/30 bg-white px-6 font-poppins text-xs font-semibold uppercase tracking-wider text-[#8b7355] shadow-lg transition-all duration-300 hover:border-[#cbad8c] hover:bg-[#cbad8c] hover:text-white hover:shadow-xl hover:shadow-[#cbad8c]/20 sm:h-14 sm:w-auto sm:max-w-none sm:px-8 sm:text-sm"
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