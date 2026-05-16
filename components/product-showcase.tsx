"use client";

import { useMemo, useState } from "react";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  ChevronDown,
  Grid3X3,
  LayoutGrid,
  Star,
} from "lucide-react";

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
} as const;

type CategoryKey = keyof typeof categoriesFR;

const categoryDescriptions: Record<CategoryKey, string> = {
  all: "Toute notre collection",
  patisseries: "Douceurs raffinées",
  boulangerie: "Pain artisanal",
  viennoiserie: "Feuilletés dorés",
  sale: "Saveurs salées",
  beldi: "Tradition marocaine",
};

// Table de correspondance inverse : libellé français → clé de catégorie
const frToCategoryKey = Object.fromEntries(
  Object.entries(categoriesFR).map(([key, label]) => [label, key])
) as Record<string, CategoryKey>;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: 12,
    scale: 0.94,
    transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const shuffleProducts = <T,>(items: T[]): T[] => {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export function ProductShowcase({
  onAddToCart,
  onQuickView,
}: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");
  const [displayCount, setDisplayCount] = useState(12);
  const [isCompact, setIsCompact] = useState(false);

  const categories = (Object.keys(categoriesFR) as CategoryKey[]).map(
    (key) => ({
      key,
      label: categoriesFR[key],
      description: categoryDescriptions[key],
    })
  );

  const randomProducts = useMemo(() => shuffleProducts(products), []);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return randomProducts;
    // Filtre basé sur la clé de catégorie, pas sur le libellé exact
    return randomProducts.filter((p) => {
      const productCategoryKey = frToCategoryKey[p.category.fr];
      return productCategoryKey === selectedCategory;
    });
  }, [randomProducts, selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const remaining = filteredProducts.length - displayCount;

  const handleCategoryChange = (key: CategoryKey) => {
    setSelectedCategory(key);
    setDisplayCount(12);
  };

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-[#faf9f7] py-16 sm:py-20 md:py-24 lg:py-28"
    >
      {/* ── Decorative background ── */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Top-left blob */}
        <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-[#cbad8c]/12 to-transparent blur-3xl" />
        {/* Bottom-right blob */}
        <div className="absolute -bottom-40 -right-40 h-[600px] w-[600px] rounded-full bg-gradient-to-tl from-[#cbad8c]/10 to-transparent blur-3xl" />
        {/* Center subtle wash */}
        <div className="absolute left-1/2 top-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-amber-50/40 to-transparent blur-3xl" />
        {/* Grain texture overlay */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.018]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <filter id="noise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noise)" />
        </svg>
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ══════════════════════════════════════
            HEADER
        ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14 md:mb-16 lg:mb-20"
        >
         

          {/* Headline */}
          <h2 className="mb-5 font-playfair text-4xl font-semibold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Nos Créations
            <br />
            <span className="relative inline-block font-great-vibes text-5xl font-normal leading-snug text-[#cbad8c] sm:text-6xl lg:text-7xl">
              Artisanales
              {/* Underline accent */}
              <span className="absolute -bottom-1 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#cbad8c]/60 to-transparent" />
            </span>
          </h2>

          {/* Ornament divider */}
          <div className="my-6 flex items-center justify-center gap-3">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#cbad8c]/40" />
            <div className="flex items-center gap-1.5">
              <div className="h-1 w-1 rounded-full bg-[#cbad8c]/40" />
              <div className="h-1.5 w-1.5 rounded-full bg-[#cbad8c]" />
              <div className="h-1 w-1 rounded-full bg-[#cbad8c]/40" />
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#cbad8c]/40" />
          </div>

          <p className="mx-auto max-w-xl font-poppins text-sm leading-relaxed text-neutral-500 sm:text-base">
            Des créations délicates inspirées du savoir-faire marocain,
            préparées avec passion pour sublimer vos moments gourmands.
          </p>
        </motion.div>

        {/* ══════════════════════════════════════
            CATEGORY FILTERS
        ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="mb-10 sm:mb-12"
        >
          {/* Filter pill row */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => handleCategoryChange(cat.key)}
                  className={`
                    group relative flex items-center gap-2 rounded-full px-4 py-2.5
                    font-poppins text-[11px] font-medium transition-all duration-300
                    sm:px-5 sm:py-3 sm:text-xs
                    ${
                      isActive
                        ? "bg-gradient-to-r from-[#cbad8c] to-[#b8976f] text-white shadow-lg shadow-[#cbad8c]/30"
                        : "border border-[#cbad8c]/20 bg-white/70 text-neutral-600 backdrop-blur-sm hover:border-[#cbad8c]/40 hover:bg-white hover:text-neutral-800 hover:shadow-md"
                    }
                  `}
                >
                  <span className="tracking-wide">{cat.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="activePill"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b8976f]"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active category description */}
          <AnimatePresence mode="wait">
            <motion.p
              key={selectedCategory}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="mt-4 text-center font-poppins text-xs text-neutral-400"
            >
              {categoryDescriptions[selectedCategory]}
            </motion.p>
          </AnimatePresence>
        </motion.div>

        {/* ══════════════════════════════════════
            TOOLBAR  (count + grid toggle)
        ══════════════════════════════════════ */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 sm:mb-10"
        >
          {/* Product count */}
          <div className="flex items-center gap-2 rounded-full border border-[#cbad8c]/20 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-sm">
            <span className="font-poppins text-xs text-neutral-500">
              <span className="font-semibold text-[#cbad8c]">
                {displayedProducts.length}
              </span>
              <span className="mx-1 text-neutral-300">·</span>
              {filteredProducts.length} produit
              {filteredProducts.length > 1 ? "s" : ""} au total
            </span>
          </div>

          {/* Grid density toggle */}
          <div className="flex items-center gap-1 rounded-full border border-[#cbad8c]/20 bg-white/80 p-1 shadow-sm backdrop-blur-sm">
            <button
              onClick={() => setIsCompact(false)}
              className={`rounded-full p-2 transition-all duration-200 ${
                !isCompact
                  ? "bg-[#cbad8c] text-white shadow-sm"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
              aria-label="Grille large"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setIsCompact(true)}
              className={`rounded-full p-2 transition-all duration-200 ${
                isCompact
                  ? "bg-[#cbad8c] text-white shadow-sm"
                  : "text-neutral-400 hover:text-neutral-700"
              }`}
              aria-label="Grille compacte"
            >
              <Grid3X3 className="h-3.5 w-3.5" />
            </button>
          </div>
        </motion.div>

        {/* ══════════════════════════════════════
            PRODUCTS GRID
        ══════════════════════════════════════ */}
        {filteredProducts.length > 0 ? (
          <>
            <motion.div
              layout
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className={`
                mb-12 grid gap-4
                sm:gap-5 md:gap-6
                ${
                  isCompact
                    ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
                    : "grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
                }
              `}
            >
              <AnimatePresence mode="popLayout">
                {displayedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    layout
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={{ delay: (index % 12) * 0.04 }}
                    className="min-w-0"
                  >
                    <ProductCard
                      product={product}
                      language="fr"
                      onAddToCart={onAddToCart}
                      onQuickView={onQuickView}
                      isPriority={index < 8}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* ── Load More ── */}
            {remaining > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="flex flex-col items-center gap-3"
              >
                {/* Progress bar */}
                <div className="w-full max-w-xs overflow-hidden rounded-full bg-[#cbad8c]/10">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(displayedProducts.length / filteredProducts.length) * 100}%`,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-1 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b8976f]"
                  />
                </div>
                <p className="font-poppins text-xs text-neutral-400">
                  {displayedProducts.length} / {filteredProducts.length}{" "}
                  produits affichés
                </p>

                <Button
                  onClick={() => setDisplayCount((prev) => prev + 12)}
                  variant="outline"
                  className="group mt-2 h-12 rounded-full border-2 border-[#cbad8c]/30 bg-white px-8 font-poppins text-xs font-semibold uppercase tracking-widest text-[#8b7355] shadow-md transition-all duration-300 hover:border-[#cbad8c] hover:bg-gradient-to-r hover:from-[#cbad8c] hover:to-[#b8976f] hover:text-white hover:shadow-lg hover:shadow-[#cbad8c]/25 sm:h-13 sm:text-sm"
                >
                  <span>Voir {Math.min(remaining, 12)} produits de plus</span>
                  <ChevronDown className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                </Button>
              </motion.div>
            )}

            {/* All loaded message */}
            {remaining <= 0 && filteredProducts.length > 12 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mt-6 text-center"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-[#cbad8c]/20 bg-white/80 px-5 py-2.5 font-poppins text-xs text-neutral-400 shadow-sm">
                  <Sparkles className="h-3.5 w-3.5 text-[#cbad8c]" />
                  Tous les produits sont affichés
                </span>
              </motion.div>
            )}
          </>
        ) : (
          /* ── Empty state ── */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-12 max-w-sm rounded-3xl border border-[#cbad8c]/15 bg-white/80 px-8 py-16 text-center shadow-xl shadow-neutral-100 backdrop-blur-sm"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#cbad8c]/15 to-[#cbad8c]/5 text-3xl shadow-inner">
              {/* Icône neutre, par exemple une étoile */}
              <Star className="h-8 w-8 text-[#cbad8c]" />
            </div>
            <h3 className="mb-2 font-playfair text-xl font-semibold text-neutral-800">
              Aucun produit trouvé
            </h3>
            <p className="mb-6 font-poppins text-sm leading-relaxed text-neutral-500">
              Cette catégorie ne contient pas encore de produits.
            </p>
            <button
              onClick={() => handleCategoryChange("all")}
              className="rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b8976f] px-6 py-2.5 font-poppins text-xs font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-[#cbad8c]/30"
            >
              Voir tous les produits
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}