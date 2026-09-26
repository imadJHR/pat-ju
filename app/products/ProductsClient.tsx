"use client";

import { QuickViewModal } from "@/components/quick-view-modal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useCart } from "@/hooks/use-cart";
import { PRODUCT_PRICE_FILTER_MAX, PUBLIC_CATEGORIES, publicProducts, SITE_URL } from "@/lib/public-catalog";
import { getProductCategoryByKey } from "@/lib/product-categories";
import {
  Search,
  ChevronDown,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  CakeSlice,
  SlidersHorizontal,
} from "@/components/brand-icons";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const PRODUCTS_PER_PAGE = 12;

const categoriesFR = {
  all: "Tous les Produits",
  ...PUBLIC_CATEGORIES,
} as const;

type CategoryKey = keyof typeof categoriesFR;

const t = {
  title: "Nos pâtisseries, gâteaux et créations",
  subtitle: "Collection Les Jumeaux",
  description:
    "Parcourez le catalogue Les Jumeaux par catégories : pâtisseries, pâtisseries Beldi, viennoiseries, boulangerie et créations salées. Les informations affichées sont celles des fiches du catalogue.",
  filters: {
    title: "Filtres",
    search: "Rechercher des produits...",
    category: "Catégorie",
    priceRange: "Gamme de prix",
    rating: "Note minimum",
    allRatings: "Toutes",
    clearAll: "Effacer tout",
    showFilters: "Filtres",
    hideFilters: "Masquer",
  },
  noResults: "Aucun produit trouvé.",
  resultsCount: (n: number) => `${n} produit${n > 1 ? "s" : ""}`,
};

interface ProductsClientProps {
  initialPage: number;
  initialCategory: string;
  initialQuery: string;
}

export default function ProductsClient({ initialPage, initialCategory, initialQuery }: ProductsClientProps) {

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>(initialCategory in categoriesFR ? initialCategory as CategoryKey : "all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, PRODUCT_PRICE_FILTER_MAX]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(Math.max(1, initialPage));

  const { addItem } = useCart();
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) isInitialMount.current = false;
    else setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = publicProducts.filter((product) => {
      if (searchQuery) {
        const s = searchQuery.toLowerCase();
        const match =
          product.name.fr.toLowerCase().includes(s) ||
          product.description.fr.toLowerCase().includes(s) ||
          product.category.fr.toLowerCase().includes(s);
        if (!match) return false;
      }

      if (selectedCategory !== "all") {
        if (product.categoryKey !== selectedCategory) return false;
      }

      if (product.price < priceRange[0] || product.price > priceRange[1]) return false;
      if (product.rating < minRating) return false;

      return true;
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case "priceLowHigh":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "priceHighLow":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "name":
        sorted.sort((a, b) => a.name.fr.localeCompare(b.name.fr));
        break;
      case "newest":
        sorted.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0));
        break;
    }

    return sorted;
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE);
  const activePage = Math.min(currentPage, Math.max(totalPages, 1));
  const currentProducts = filteredAndSortedProducts.slice(
    (activePage - 1) * PRODUCTS_PER_PAGE,
    activePage * PRODUCTS_PER_PAGE
  );

  const selectedProduct = selectedProductId
    ? publicProducts.find((p) => p.id === selectedProductId)
    : null;

  const handleAddToCart = useCallback(
    (productId: string, quantity?: number) => {
      const product = publicProducts.find((p) => p.id === productId);
      if (!product) return;

      const prepared = {
        ...product,
        name: product.name.fr,
        description: product.description.fr,
        ingredients: product.ingredients?.fr,
      };

      addItem(prepared, quantity);
    },
    [addItem]
  );

  const handleQuickView = (productId: string) => {
    setSelectedProductId(productId);
    setIsQuickViewOpen(true);
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setPriceRange([0, PRODUCT_PRICE_FILTER_MAX]);
    setMinRating(0);
    setSortBy("default");
    setCurrentPage(1);
  };

  const pageHref = (page: number) => {
    const params = new URLSearchParams();
    if (page > 1) params.set("page", String(page));
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    const query = params.toString();
    return query ? `/products?${query}` : "/products";
  };

  const activeFiltersCount = [
    selectedCategory !== "all" ? 1 : 0,
    minRating > 0 ? 1 : 0,
    searchQuery ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  return (
    <div className="min-h-dvh bg-[#fffaf2]">
      {/* HERO HEADER */}
      <section className="relative overflow-hidden border-b border-[#b9812f]/35 bg-[#fffaf2] pb-14 pt-16 sm:pb-20 sm:pt-20">
        <div className="absolute -left-32 top-6 h-72 w-[620px] rounded-[50%] border border-[#b9812f]/20" />
        <div className="absolute -right-32 bottom-0 h-80 w-[680px] rounded-[50%] border border-[#b9812f]/20" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <nav className="mb-8 flex items-center gap-2 font-poppins text-sm text-neutral-600">
            <Link href="/" className="transition-colors hover:text-[#cbad8c]">
              Accueil
            </Link>
            <span>/</span>
            <span className="font-medium text-[#cbad8c]">Produits</span>
          </nav>

          <div className="max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 border border-[#b9812f]/35 bg-transparent px-4 py-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#80541f]"
            >
              <CakeSlice className="h-4 w-4 text-[#cbad8c]" />
              Collection artisanale
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4 font-poppins text-[clamp(3.4rem,8vw,8rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.065em] text-[#34231a]"
            >
              {t.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-7 font-poppins text-sm font-semibold uppercase tracking-[0.18em] text-[#a66b1f]"
            >
              {t.subtitle}
            </motion.p>

            <div className="mb-7 h-px max-w-lg bg-gradient-to-r from-[#b9812f] via-[#ddc9a8] to-transparent" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="max-w-3xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base"
            >
              {t.description}
            </motion.p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-poppins text-xs font-semibold text-[#5c3d1d]">
              <Link href="/demande-gateau-personnalise" className="underline underline-offset-4 hover:text-[#b47720]">Demander un gâteau personnalisé</Link>
              <Link href="/contact" className="underline underline-offset-4 hover:text-[#b47720]">Contacter Les Jumeaux</Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <nav aria-label="Catégories du catalogue" className="mb-6 flex flex-wrap gap-x-5 gap-y-2 border-b border-[#b9812f]/25 pb-5 font-poppins text-xs font-semibold text-[#5c3d1d]">
            <Link href="/products" className="underline underline-offset-4 hover:text-[#b47720]">Tous les produits</Link>
            {Object.entries(PUBLIC_CATEGORIES).map(([key, label]) => {
              const categoryPage = key === "sale" ? undefined : getProductCategoryByKey(key as Exclude<CategoryKey, "all" | "sale">);
              return <Link key={key} href={categoryPage ? `/products/${categoryPage.slug}` : `/products?category=${key}`} className="underline underline-offset-4 hover:text-[#b47720]">{label}</Link>;
            })}
          </nav>
          {/* CENTER FILTERS BAR */}
          <div className="mb-8">
            <Card className="overflow-hidden rounded-none border border-[#b9812f]/40 bg-[#fffaf2] shadow-none">
              <CardContent className="p-4 sm:p-6">
                {/* Mobile Filter Toggle */}
                <div className="mb-4 grid gap-3 sm:flex sm:items-center sm:justify-between lg:hidden">
                    <Badge className="rounded-none border border-[#b9812f]/35 bg-[#fffaf2] px-4 py-2 font-poppins text-sm font-semibold text-[#704717] shadow-none">
                    {t.resultsCount(filteredAndSortedProducts.length)}
                  </Badge>

                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="relative rounded-none border-[#b9812f]/40 bg-white font-poppins text-sm font-semibold text-[#704717] shadow-none hover:border-[#34231a] hover:bg-[#fffaf2]"
                  >
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    {t.filters.showFilters}
                    {activeFiltersCount > 0 && (
                      <Badge className="ml-2 h-5 w-5 rounded-full bg-[#cbad8c] p-0 text-[10px] text-white">
                        {activeFiltersCount}
                      </Badge>
                    )}
                    <ChevronDown
                      className={`ml-2 h-4 w-4 transition-transform ${
                        showFilters ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </div>

                {/* Desktop Always Visible Filters */}
                <div className="hidden lg:block">
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
                    {/* Search */}
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.filters.search}
                        className="rounded-none border-[#b9812f]/40 bg-white pl-10 font-poppins text-sm focus-visible:ring-[#b9812f]/30"
                      />
                    </div>

                    {/* Category */}
                    <Select
                      value={selectedCategory}
                      onValueChange={(v) => setSelectedCategory(v as CategoryKey)}
                    >
                      <SelectTrigger className="rounded-none border-[#b9812f]/40 bg-white font-poppins text-sm">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(categoriesFR).map(([key, label]) => (
                          <SelectItem key={key} value={key}>
                            {label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Price Range */}
                    <div className="flex flex-col gap-2">
                      <span className="font-poppins text-xs text-neutral-600">
                        {priceRange[0]} - {priceRange[1]} MAD
                      </span>
                      <Slider
                        value={priceRange}
                        onValueChange={(v) => setPriceRange(v as [number, number])}
                        max={PRODUCT_PRICE_FILTER_MAX}
                        step={5}
                        className="[&_[role=slider]]:bg-[#cbad8c]"
                      />
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                        className={`p-1.5 transition-colors ${
                            minRating >= rating ? "text-[#cbad8c]" : "text-neutral-300"
                          }`}
                        >
                          <Star className="h-4 w-4 fill-current" />
                        </button>
                      ))}
                    </div>

                    {/* Sort */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="rounded-none border-[#b9812f]/40 bg-white font-poppins text-sm">
                        <SelectValue placeholder="Trier par" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Par défaut</SelectItem>
                        <SelectItem value="priceLowHigh">Prix: Croissant</SelectItem>
                        <SelectItem value="priceHighLow">Prix: Décroissant</SelectItem>
                        <SelectItem value="rating">Note</SelectItem>
                        <SelectItem value="name">Nom</SelectItem>
                        <SelectItem value="newest">Plus récent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Active Filters & Clear */}
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {selectedCategory !== "all" && (
                        <Badge className="rounded-none border border-[#b9812f]/30 bg-[#ead4af]/20 font-poppins text-xs text-[#704717] shadow-none">
                          {categoriesFR[selectedCategory]}
                        </Badge>
                      )}
                      {minRating > 0 && (
                        <Badge className="rounded-none border border-[#b9812f]/30 bg-[#ead4af]/20 font-poppins text-xs text-[#704717] shadow-none">
                          {minRating}+ étoiles
                        </Badge>
                      )}
                      {searchQuery && (
                        <Badge className="rounded-none border border-[#b9812f]/30 bg-[#ead4af]/20 font-poppins text-xs text-[#704717] shadow-none">
                          &ldquo;{searchQuery}&rdquo;
                        </Badge>
                      )}
                    </div>

                    {activeFiltersCount > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={clearAllFilters}
                        className="rounded-none font-poppins text-sm text-[#704717] hover:bg-[#ead4af]/25"
                      >
                        <X className="mr-1 h-4 w-4" />
                        {t.filters.clearAll}
                      </Button>
                    )}
                  </div>
                </div>

                {/* Mobile Expandable Filters */}
                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden lg:hidden"
                    >
                      <div className="space-y-4 pt-4">
                        {/* Search */}
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                          <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t.filters.search}
                            className="rounded-none border-[#b9812f]/40 bg-white pl-10 font-poppins text-sm"
                          />
                        </div>

                        {/* Category */}
                        <div>
                          <Label className="mb-2 block font-poppins text-sm font-semibold text-[#8b7355]">
                            {t.filters.category}
                          </Label>
                          <Select
                            value={selectedCategory}
                            onValueChange={(v) => setSelectedCategory(v as CategoryKey)}
                          >
                            <SelectTrigger className="rounded-none border-[#b9812f]/40 bg-white font-poppins text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {Object.entries(categoriesFR).map(([key, label]) => (
                                <SelectItem key={key} value={key}>
                                  {label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Price */}
                        <div>
                          <Label className="mb-2 block font-poppins text-sm font-semibold text-[#8b7355]">
                            {t.filters.priceRange}
                          </Label>
                          <p className="mb-3 font-poppins text-sm text-neutral-600">
                            {priceRange[0]} MAD - {priceRange[1]} MAD
                          </p>
                          <Slider
                            value={priceRange}
                            onValueChange={(v) => setPriceRange(v as [number, number])}
                            max={PRODUCT_PRICE_FILTER_MAX}
                            step={5}
                          />
                        </div>

                        {/* Rating */}
                        <div>
                          <Label className="mb-2 block font-poppins text-sm font-semibold text-[#8b7355]">
                            {t.filters.rating}
                          </Label>
                          <div className="flex items-center gap-2">
                            {[1, 2, 3, 4, 5].map((rating) => (
                              <button
                                key={rating}
                                onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                            className={`p-2 transition-colors ${
                                  minRating >= rating ? "text-[#cbad8c]" : "text-neutral-300"
                                }`}
                              >
                                <Star className="h-5 w-5 fill-current" />
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Sort */}
                        <div>
                          <Label className="mb-2 block font-poppins text-sm font-semibold text-[#8b7355]">
                            Trier par
                          </Label>
                          <Select value={sortBy} onValueChange={setSortBy}>
                            <SelectTrigger className="rounded-none border-[#b9812f]/40 bg-white font-poppins text-sm">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="default">Par défaut</SelectItem>
                              <SelectItem value="priceLowHigh">Prix: Croissant</SelectItem>
                              <SelectItem value="priceHighLow">Prix: Décroissant</SelectItem>
                              <SelectItem value="rating">Note</SelectItem>
                              <SelectItem value="name">Nom</SelectItem>
                              <SelectItem value="newest">Plus récent</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Clear Button */}
                        {activeFiltersCount > 0 && (
                          <Button
                            onClick={clearAllFilters}
                            className="w-full rounded-none border border-[#b9812f]/40 bg-white font-poppins text-sm font-semibold text-[#704717] shadow-none hover:bg-[#ead4af]/25"
                          >
                            <X className="mr-2 h-4 w-4" />
                            {t.filters.clearAll}
                          </Button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </div>

          {/* Products Grid */}
          {currentProducts.length > 0 ? (
            <>
              <motion.div
                layout
                className="grid min-w-0 gap-4 sm:grid-cols-2"
              >
                {currentProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <ProductCard
                      product={product}
                      language="fr"
                      onAddToCart={handleAddToCart}
                      onQuickView={handleQuickView}
                      isPriority={index < 6}
                    />
                  </motion.div>
                ))}
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                  <Link aria-label="Page précédente" aria-disabled={activePage === 1} tabIndex={activePage === 1 ? -1 : undefined} href={pageHref(Math.max(1, activePage - 1))} className={`flex h-10 w-10 items-center justify-center border border-[#b9812f]/40 bg-white hover:border-[#34231a] hover:bg-[#fffaf2] ${activePage === 1 ? "pointer-events-none opacity-50" : ""}`}>
                    <ChevronLeft className="h-4 w-4" />
                  </Link>

                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (activePage <= 3) {
                      pageNum = i + 1;
                    } else if (activePage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = activePage - 2 + i;
                    }

                    return (
                      <Link
                        key={pageNum}
                        aria-current={activePage === pageNum ? "page" : undefined}
                        href={pageHref(pageNum)}
                        className={`flex h-10 w-10 items-center justify-center border font-poppins text-sm font-semibold transition-all ${
                          activePage === pageNum
                            ? "border-[#34231a] bg-[#34231a] text-white"
                            : "border-[#b9812f]/40 bg-white text-[#34231a] hover:border-[#34231a] hover:bg-[#fffaf2]"
                        }`}
                      >
                        {pageNum}
                      </Link>
                    );
                  })}

                  <Link aria-label="Page suivante" aria-disabled={activePage === totalPages} tabIndex={activePage === totalPages ? -1 : undefined} href={pageHref(Math.min(totalPages, activePage + 1))} className={`flex h-10 w-10 items-center justify-center border border-[#b9812f]/40 bg-white hover:border-[#34231a] hover:bg-[#fffaf2] ${activePage === totalPages ? "pointer-events-none opacity-50" : ""}`}>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="border border-[#b9812f]/40 bg-white px-8 py-20 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border border-[#b9812f]/40 bg-[#fffaf2]">
                <Search className="h-8 w-8 text-[#cbad8c]" />
              </div>
              <p className="mb-2 font-playfair text-xl font-semibold text-neutral-900">
                {t.noResults}
              </p>
              <p className="font-poppins text-sm text-neutral-600">
                Essayez de modifier vos filtres ou votre recherche.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Quick View */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={() => {
            setIsQuickViewOpen(false);
            setSelectedProductId(null);
          }}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Liste de Produits",
            numberOfItems: filteredAndSortedProducts.length,
            itemListElement: currentProducts.map((product, index) => ({
              "@type": "ListItem",
              position: (activePage - 1) * PRODUCTS_PER_PAGE + index + 1,
              item: {
                "@type": "Product",
                url: product.url,
                name: product.name.fr,
                category: product.category.fr,
                image: product.images[0].startsWith("http") ? product.images[0] : `${SITE_URL}${product.images[0]}`,
                offers: {
                  "@type": "Offer",
                  url: product.url,
                  price: product.price,
                  priceCurrency: "MAD",
                },
              },
            })),
          }),
        }}
      />
    </div>
  );
}
