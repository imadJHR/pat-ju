"use client"

import { MoroccanDivider } from "@/components/moroccan-divider"
import { QuickViewModal } from "@/components/quick-view-modal"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState, useEffect, useMemo, useCallback, useRef } from "react"
import { useCart } from "@/hooks/use-cart"
import { products } from "@/data/products"
import { Search, Filter, ChevronDown, X, Star, ChevronLeft, ChevronRight } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import Link from "next/link"
import React from "react"
import { useSearchParams } from "next/navigation"

// --- Constants ---
const PRODUCTS_PER_PAGE = 12
const LOCAL_STORAGE_PAGE_KEY = "productsCurrentPage"

// --- Catégories FR ---
const categoriesFR = {
  all: "Tous les Produits",
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  beldi: "Beldi",
  sale: "Salé",
}

// --- Textes FR ---
const t = {
  title: "Nos Pâtisseries",
  subtitle: "Collection Authentique",
  description:
    "Découvrez notre sélection raffinée de pâtisseries marocaines traditionnelles, préparées avec des ingrédients de première qualité et selon des recettes ancestrales transmises de génération en génération.",
  breadcrumb: { home: "Accueil", products: "Produits" },
  filters: {
    title: "Filtres",
    search: "Rechercher des produits...",
    category: "Catégorie",
    priceRange: "Gamme de prix",
    availability: "Disponibilité",
    inStock: "En stock",
    outOfStock: "Rupture de stock",
    special: "Spécial",
    new: "Nouveau",
    bestseller: "Bestseller",
    rating: "Note minimum",
    allRatings: "Toutes",
    sortBy: "Trier par",
    clearAll: "Effacer tout",
    showFilters: "Afficher les filtres",
    hideFilters: "Masquer les filtres",
  },
  sorting: {
    default: "Par défaut",
    priceLowHigh: "Prix: Croissant",
    priceHighLow: "Prix: Décroissant",
    rating: "Note",
    name: "Nom",
    newest: "Plus récent",
  },
  resultsCount: (n: number) => `Affichage de ${n} produits`,
  noResults: "Aucun produit trouvé.",
  pagination: { previous: "Précédent", next: "Suivant", page: "Page" },
}

export default function ProductsClient() {
  const searchParams = useSearchParams()

  // --- State ---
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)

  const [showFilters, setShowFilters] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 500])
  const [showInStock, setShowInStock] = useState(false)
  const [showOutOfStock, setShowOutOfStock] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showBestseller, setShowBestseller] = useState(false)
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState("default")
  const [currentPage, setCurrentPage] = useState(1)

  const { addItem } = useCart()
  const isInitialMount = useRef(true)

  // --- Category from URL ---
  useEffect(() => {
    const categoryFromUrl = searchParams.get("category")
    const validCats = Object.keys(categoriesFR)
    if (categoryFromUrl && validCats.includes(categoryFromUrl)) setSelectedCategory(categoryFromUrl)
  }, [searchParams])

  // --- Page Persistence ---
  useEffect(() => {
    const savedPage = localStorage.getItem(LOCAL_STORAGE_PAGE_KEY)
    if (savedPage) {
      try {
        const parsed = JSON.parse(savedPage)
        if (typeof parsed === "number") setCurrentPage(parsed)
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_PAGE_KEY, JSON.stringify(currentPage))
  }, [currentPage])

  // Reset page when filters change
  useEffect(() => {
    if (isInitialMount.current) isInitialMount.current = false
    else setCurrentPage(1)
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    showInStock,
    showOutOfStock,
    showNew,
    showBestseller,
    minRating,
    sortBy,
  ])

  // --- Filtering + Sorting ---
  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (searchQuery) {
        const s = searchQuery.toLowerCase()
        const match =
          product.name.fr.toLowerCase().includes(s) ||
          product.description.fr.toLowerCase().includes(s) ||
          product.category.fr.toLowerCase().includes(s)
        if (!match) return false
      }

      if (selectedCategory !== "all") {
        if (product.category.fr !== categoriesFR[selectedCategory]) return false
      }

      if (product.price < priceRange[0] || product.price > priceRange[1]) return false
      if (showInStock && !product.inStock) return false
      if (showOutOfStock && product.inStock) return false
      if (showNew && !product.isNew) return false
      if (showBestseller && !product.isBestseller) return false
      if (product.rating < minRating) return false

      return true
    })

    const sorted = [...filtered]
    switch (sortBy) {
      case "priceLowHigh":
        sorted.sort((a, b) => a.price - b.price)
        break
      case "priceHighLow":
        sorted.sort((a, b) => b.price - a.price)
        break
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case "name":
        sorted.sort((a, b) => a.name.fr.localeCompare(b.name.fr))
        break
      case "newest":
        sorted.sort((a, b) => Number(b.isNew ?? 0) - Number(a.isNew ?? 0))
        break
    }

    return sorted
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    showInStock,
    showOutOfStock,
    showNew,
    showBestseller,
    minRating,
    sortBy,
  ])

  // --- Pagination ---
  const totalPages = Math.ceil(filteredAndSortedProducts.length / PRODUCTS_PER_PAGE)
  const currentProducts = filteredAndSortedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  )

  // --- Quick View ---
  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId)
    : null

  const handleAddToCart = useCallback(
    (productId: string, quantity?: number) => {
      const product = products.find((p) => p.id === productId)
      if (!product) return

      const prepared = {
        ...product,
        name: product.name.fr,
        description: product.description.fr,
        ingredients: product.ingredients?.fr,
      }

      addItem(prepared, quantity)
    },
    [addItem]
  )

  const handleQuickView = (productId: string) => {
    setSelectedProductId(productId)
    setIsQuickViewOpen(true)
  }

  const clearAllFilters = () => {
    setSearchQuery("")
    setSelectedCategory("all")
    setPriceRange([0, 500])
    setShowInStock(false)
    setShowOutOfStock(false)
    setShowNew(false)
    setShowBestseller(false)
    setMinRating(0)
    setSortBy("default")
    setCurrentPage(1)
  }

  const handlePageChange = (n: number) => {
    if (n >= 1 && n <= totalPages) {
      setCurrentPage(n)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 pt-20 md:pt-24 pb-8">
        <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Link href="/" className="hover:text-[#d4b05d]">Accueil</Link>
          <span>/</span>
          <span className="text-[#d4b05d] font-medium">Produits</span>
        </nav>
      </div>

      {/* Header */}
      <section className="container mx-auto px-4 pb-12">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-great-vibes text-6xl text-[#d4b05d]">{t.title}</h1>
          <p className="font-playfair text-2xl text-[#d4b05d]">{t.subtitle}</p>
          <MoroccanDivider />
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mt-4">{t.description}</p>
        </div>
      </section>

      {/* Filters + Products */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12">

          {/* --- Sidebar Filters --- */}
          <aside className="lg:w-1/4">
            {/* Mobile toggle */}
            <div className="lg:hidden mb-4">
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full flex items-center justify-center gap-2"
              >
                <Filter className="h-4 w-4" />
                {showFilters ? t.filters.hideFilters : t.filters.showFilters}
                <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
              </Button>
            </div>

            <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
              <Card className="bg-[#f4ead5] border-none shadow-sm">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="text-lg text-[#d4b05d]">{t.filters.title}</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={clearAllFilters}
                      className="text-xs text-[#d4b05d]"
                    >
                      <X className="h-3 w-3 mr-1" />
                      {t.filters.clearAll}
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">

                  {/* Search */}
                  <div>
                    <Label className="text-sm text-[#d4b05d]">{t.filters.search}</Label>
                    <div className="relative mt-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.filters.search}
                        className="pl-10 border-[#d4b05d]"
                      />
                    </div>
                  </div>

                  {/* Category */}
                  <div>
                    <Label className="text-sm text-[#d4b05d]">{t.filters.category}</Label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="border-[#d4b05d] text-[#d4b05d] mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(categoriesFR).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price Range */}
                  <div>
                    <Label className="text-sm text-[#d4b05d]">{t.filters.priceRange}</Label>
                    <Label className="text-xs text-gray-700 mt-1 block">
                      {priceRange[0]} MAD — {priceRange[1]} MAD
                    </Label>

                    <Slider
                      value={priceRange}
                      onValueChange={setPriceRange}
                      max={500}
                      step={5}
                      className="mt-3"
                    />
                  </div>

                  {/* Availability */}
                  <div>
                    <Label className="text-sm text-[#d4b05d] mb-2 block">{t.filters.availability}</Label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <Checkbox checked={showInStock} onCheckedChange={(v) => setShowInStock(!!v)} />
                        <span className="text-[#d4b05d]">{t.filters.inStock}</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <Checkbox checked={showOutOfStock} onCheckedChange={(v) => setShowOutOfStock(!!v)} />
                        <span className="text-[#d4b05d]">{t.filters.outOfStock}</span>
                      </label>
                    </div>
                  </div>

                  {/* New / Bestseller */}
                  <div>
                    <Label className="text-sm text-[#d4b05d] mb-2 block">{t.filters.special}</Label>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <Checkbox checked={showNew} onCheckedChange={(v) => setShowNew(!!v)} />
                        <span className="text-[#d4b05d]">Nouveau</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <Checkbox checked={showBestseller} onCheckedChange={(v) => setShowBestseller(!!v)} />
                        <span className="text-[#d4b05d]">Bestseller</span>
                      </label>
                    </div>
                  </div>

                  {/* Rating */}
                  <div>
                    <Label className="text-sm text-[#d4b05d]">
                      {t.filters.rating} : {minRating > 0 ? `${minRating}+` : t.filters.allRatings}
                    </Label>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setMinRating(minRating === rating ? 0 : rating)}
                          className={`p-1 ${
                            minRating >= rating ? "text-yellow-400" : "text-gray-300"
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
          </aside>

          {/* --- Product Grid --- */}
          <main className="lg:w-3/4">

            {/* Sorting + Count */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <Badge className="bg-[#d4b05d] text-white">
                {t.resultsCount(filteredAndSortedProducts.length)}
              </Badge>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Label className="text-[#d4b05d]">Trier par :</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="border-[#d4b05d] text-[#d4b05d] w-48">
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

            {/* Product Results */}
            {currentProducts.length > 0 ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {currentProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="animate-fade-in-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <ProductCard
                        product={product}
                        language="fr"
                        onAddToCart={handleAddToCart}
                        onQuickView={handleQuickView}
                        isPriority={index < 4}
                      />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center mt-10 gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(currentPage - 1)}
                      disabled={currentPage === 1}
                      aria-label="Précédent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                      <Button
                        key={n}
                        variant={currentPage === n ? "default" : "outline"}
                        size="icon"
                        onClick={() => handlePageChange(n)}
                        className={
                          currentPage === n ? "bg-[#d4b05d] text-white" : ""
                        }
                      >
                        {n}
                      </Button>
                    ))}

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePageChange(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      aria-label="Suivant"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-16">
                <p className="text-[#d4b05d] text-lg">{t.noResults}</p>
              </div>
            )}
          </main>
        </div>
      </section>

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={() => {
            setIsQuickViewOpen(false)
            setSelectedProductId(null)
          }}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Schema.org JSON-LD */}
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
                  availability: product.inStock
                    ? "InStock"
                    : "OutOfStock",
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

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}