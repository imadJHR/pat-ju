"use client";

import { MoroccanDivider } from "@/components/moroccan-divider";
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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useCart } from "@/hooks/use-cart";
import { products } from "@/data/products";
import {
  Search,
  Filter,
  ChevronDown,
  X,
  Star,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";

const PRODUCTS_PER_PAGE = 12;
const LOCAL_STORAGE_PAGE_KEY = "productsCurrentPage";

const categoriesFR = {
  all: "Tous les Produits",
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  beldi: "Beldi",
  sale: "Salé",
} as const;

type CategoryKey = keyof typeof categoriesFR;

const t = {
  title: "Nos Pâtisseries",
  subtitle: "Collection Authentique",
  description:
    "Découvrez notre sélection raffinée de pâtisseries marocaines traditionnelles, préparées avec des ingrédients de première qualité et selon des recettes ancestrales transmises de génération en génération.",
  filters: {
    title: "Filtres",
    search: "Rechercher des produits...",
    category: "Catégorie",
    priceRange: "Gamme de prix",
    rating: "Note minimum",
    allRatings: "Toutes",
    clearAll: "Effacer tout",
    showFilters: "Afficher les filtres",
    hideFilters: "Masquer les filtres",
  },
  noResults: "Aucun produit trouvé.",
  resultsCount: (n: number) => `${n} produit${n > 1 ? "s" : ""}`,
};

export default function ProductsClient() {
  const searchParams = useSearchParams();

  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState("default");
  const [currentPage, setCurrentPage] = useState(1);

  const { addItem } = useCart();
  const isInitialMount = useRef(true);

  useEffect(() => {
    const param = searchParams.get("category") as CategoryKey | null;
    if (param && param in categoriesFR) {
      setSelectedCategory(param);
    }
  }, [searchParams]);

  useEffect(() => {
    const savedPage = localStorage.getItem(LOCAL_STORAGE_PAGE_KEY);
    if (savedPage) {
      try {
        const parsed = JSON.parse(savedPage);
        if (typeof parsed === "number") setCurrentPage(parsed);
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PAGE_KEY, JSON.stringify(currentPage));
  }, [currentPage]);

  useEffect(() => {
    if (isInitialMount.current) isInitialMount.current = false;
    else setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange, minRating, sortBy]);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (searchQuery) {
        const s = searchQuery.toLowerCase();
        const match =
          product.name.fr.toLowerCase().includes(s) ||
          product.description.fr.toLowerCase().includes(s) ||
          product.category.fr.toLowerCase().includes(s);
        if (!match) return false;
      }

      if (selectedCategory !== "all") {
        if (product.category.fr !== categoriesFR[selectedCategory]) return false;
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
  const currentProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  );

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId)
    : null;

  const handleAddToCart = useCallback(
    (productId: string, quantity?: number) => {
      const product = products.find((p) => p.id === productId);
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
    setPriceRange([0, 500]);
    setMinRating(0);
    setSortBy("default");
    setCurrentPage(1);
  };

  const handlePageChange = (n: number) => {
    if (n >= 1 && n <= totalPages) {
      setCurrentPage(n);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6]">
      {/* HERO HEADER */}
      <section className="relative overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-16">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-amber-200/20 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-orange-200/20 blur-3xl" />

        <div className="container relative mx-auto px-4">
          <nav className="mb-8 flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="transition-colors hover:text-amber-500">
              Accueil
            </Link>
            <span>/</span>
            <span className="font-medium text-amber-600">Produits</span>
          </nav>

          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white/70 px-4 py-2 text-sm font-medium text-amber-700 shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 fill-amber-400 text-amber-400" />
              Collection artisanale
            </div>

            <h1 className="font-great-vibes text-5xl text-amber-500 sm:text-6xl md:text-7xl">
              {t.title}
            </h1>

            <p className="mt-2 font-playfair text-xl text-amber-600 sm:text-2xl">
              {t.subtitle}
            </p>

            <MoroccanDivider className="mt-6" />

            <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-foreground/70 sm:text-lg">
              {t.description}
            </p>
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="pb-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-8 lg:flex-row lg:gap-10">
            {/* SIDEBAR */}
            <aside className="lg:w-[300px] lg:flex-shrink-0">
              <div className="lg:sticky lg:top-24">
                <div className="mb-4 lg:hidden">
                  <Button
                    variant="outline"
                    onClick={() => setShowFilters(!showFilters)}
                    className="w-full rounded-full border-amber-200 bg-white text-amber-600 hover:bg-amber-50"
                  >
                    <Filter className="mr-2 h-4 w-4" />
                    {showFilters ? t.filters.hideFilters : t.filters.showFilters}
                    <ChevronDown
                      className={`ml-2 h-4 w-4 transition-transform ${
                        showFilters ? "rotate-180" : ""
                      }`}
                    />
                  </Button>
                </div>

                <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
                  <Card className="rounded-3xl border border-amber-100 bg-white/80 shadow-sm backdrop-blur">
                    <CardHeader className="pb-4">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg text-amber-600">
                          {t.filters.title}
                        </CardTitle>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={clearAllFilters}
                          className="text-xs text-amber-600 hover:bg-amber-50"
                        >
                          <X className="mr-1 h-3.5 w-3.5" />
                          {t.filters.clearAll}
                        </Button>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-6">
                      {/* Search */}
                      <div>
                        <Label className="text-sm font-medium text-amber-700">
                          Recherche
                        </Label>
                        <div className="relative mt-2">
                          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <Input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder={t.filters.search}
                            className="rounded-full border-amber-200 bg-white pl-10 focus-visible:ring-amber-300"
                          />
                        </div>
                      </div>

                      {/* Category */}
                      <div>
                        <Label className="text-sm font-medium text-amber-700">
                          {t.filters.category}
                        </Label>
                        <Select
                          value={selectedCategory}
                          onValueChange={(v) => setSelectedCategory(v as CategoryKey)}
                        >
                          <SelectTrigger className="mt-2 rounded-full border-amber-200 bg-white text-foreground">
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
                        <Label className="text-sm font-medium text-amber-700">
                          {t.filters.priceRange}
                        </Label>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {priceRange[0]} MAD — {priceRange[1]} MAD
                        </p>
                        <Slider
                          value={priceRange}
                          onValueChange={(v) => setPriceRange(v as [number, number])}
                          max={500}
                          step={5}
                          className="mt-4"
                        />
                      </div>

                      {/* Rating */}
                      <div>
                        <Label className="text-sm font-medium text-amber-700">
                          {t.filters.rating} :{" "}
                          {minRating > 0 ? `${minRating}+` : t.filters.allRatings}
                        </Label>
                        <div className="mt-3 flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <button
                              key={rating}
                              onClick={() =>
                                setMinRating(minRating === rating ? 0 : rating)
                              }
                              className={`rounded-full p-1 transition-transform hover:scale-110 ${
                                minRating >= rating
                                  ? "text-amber-400"
                                  : "text-gray-300"
                              }`}
                            >
                              <Star className="h-5 w-5 fill-current" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </aside>

            {/* MAIN */}
            <main className="flex-1">
              {/* Toolbar */}
              <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-amber-100 bg-white/70 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between">
                <Badge className="w-fit rounded-full bg-amber-500 px-4 py-1.5 text-white">
                  {t.resultsCount(filteredAndSortedProducts.length)}
                </Badge>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <Label className="whitespace-nowrap text-sm text-amber-700">
                    Trier par :
                  </Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-full rounded-full border-amber-200 bg-white sm:w-56">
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
              </div>

              {/* Active filters */}
              <div className="mb-6 flex flex-wrap gap-2">
                {selectedCategory !== "all" && (
                  <Badge className="rounded-full bg-white text-amber-600 border border-amber-200">
                    {categoriesFR[selectedCategory]}
                  </Badge>
                )}
                {minRating > 0 && (
                  <Badge className="rounded-full bg-white text-amber-600 border border-amber-200">
                    {minRating}+ étoiles
                  </Badge>
                )}
                {searchQuery && (
                  <Badge className="rounded-full bg-white text-amber-600 border border-amber-200">
                    “{searchQuery}”
                  </Badge>
                )}
              </div>

              {/* Products */}
              {currentProducts.length > 0 ? (
                <>
                  <motion.div
                    layout
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3"
                  >
                    {currentProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: index * 0.04 }}
                      >
                        <ProductCard
                          product={product}
                          language="fr"
                          onAddToCart={handleAddToCart}
                          onQuickView={handleQuickView}
                          isPriority={index < 4}
                        />
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="rounded-full border-amber-200 bg-white hover:bg-amber-50"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </Button>

                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                        <Button
                          key={n}
                          variant="outline"
                          size="icon"
                          onClick={() => handlePageChange(n)}
                          className={`rounded-full ${
                            currentPage === n
                              ? "bg-amber-500 text-white border-amber-500 hover:bg-amber-600"
                              : "border-amber-200 bg-white text-foreground hover:bg-amber-50"
                          }`}
                        >
                          {n}
                        </Button>
                      ))}

                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="rounded-full border-amber-200 bg-white hover:bg-amber-50"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <div className="rounded-3xl border border-amber-100 bg-white/80 px-6 py-16 text-center shadow-sm">
                  <p className="text-lg font-medium text-amber-600">{t.noResults}</p>
                  <p className="mt-2 text-muted-foreground">
                    Essayez de modifier vos filtres ou votre recherche.
                  </p>
                </div>
              )}
            </main>
          </div>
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
              position: (currentPage - 1) * PRODUCTS_PER_PAGE + index + 1,
              item: {
                "@type": "Product",
                name: product.name.fr,
                category: product.category.fr,
                description: product.description.fr,
                image: product.images[0],
                offers: {
                  "@type": "Offer",
                  price: product.price,
                  priceCurrency: "MAD",
                  availability: product.inStock ? "InStock" : "OutOfStock",
                },
                aggregateRating: {
                  "@type": "AggregateRating",
                  ratingValue: product.rating,
                  reviewCount: product.reviewCount,
                },
              },
            })),
          }),
        }}
      />
    </div>
  );
}