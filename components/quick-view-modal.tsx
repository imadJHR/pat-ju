"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, ShoppingCart, Heart, Plus, Minus } from "lucide-react"
import type { Product } from "@/types/product"

interface QuickViewModalProps {
  product: Product | null
  isOpen: boolean
  onClose: () => void
  language: "en" | "fr" | "ar"
  // 👇 MODIFICATION 1: `quantityInKg` renamed to `quantity` for clarity
  onAddToCart: (productId: string, quantity: number) => void
  isFavorited?: boolean
  onToggleFavorite?: (productId: string) => void
}

const calculateDiscount = (originalPrice: number, currentPrice: number): number => {
  if (originalPrice === 0) return 0
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
}

export function QuickViewModal({
  product,
  isOpen,
  onClose,
  language,
  onAddToCart,
  isFavorited = false,
  onToggleFavorite
}: QuickViewModalProps) {
  // 👇 MODIFICATION 2: State renamed and will be set dynamically
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  // Destructure unit and step with defaults
  const unit = product?.unit || 'kg'
  const quantityStep = product?.quantityStep || (unit === 'kg' ? 0.1 : 1)
  const minQuantity = quantityStep

  const translations = useMemo(() => ({
    en: {
      addToCart: "Add to Cart",
      quantityKg: "Quantity (kg)",
      quantityPiece: "Quantity", // Simpler label for pieces
      outOfStock: "Out of Stock",
      new: "New",
      bestseller: "Bestseller",
      reviews: "reviews",
      ingredients: "Ingredients",
      addToFavorites: "Add to Favorites",
      kg: "kg",
      piece: "piece(s)",
      perKg: "per kg",
      perPiece: "per piece",
      totalFor: "Total for",
    },
    fr: {
      addToCart: "Ajouter au Panier",
      quantityKg: "Quantité (kg)",
      quantityPiece: "Quantité",
      outOfStock: "Rupture de Stock",
      new: "Nouveau",
      bestseller: "Bestseller",
      reviews: "avis",
      ingredients: "Ingrédients",
      addToFavorites: "Ajouter aux Favoris",
      kg: "kg",
      piece: "pièce(s)",
      perKg: "par kg",
      perPiece: "la pièce",
      totalFor: "Total pour",
    },
    ar: {
      addToCart: "أضف للسلة",
      quantityKg: "الكمية (كجم)",
      quantityPiece: "الكمية",
      outOfStock: "نفد المخزون",
      new: "جديد",
      bestseller: "الأكثر مبيعاً",
      reviews: "تقييم",
      ingredients: "المكونات",
      addToFavorites: "أضف للمفضلة",
      kg: "كجم",
      piece: "قطع",
      perKg: "لكل كجم",
      perPiece: "للقطعة",
      totalFor: "المجموع لـ",
    },
  }), [])

  // 👇 MODIFICATION 3: Use useEffect to reset state when the product changes
  useEffect(() => {
    if (isOpen && product) {
      // Set initial quantity based on product's unit
      setQuantity(product.quantityStep || (product.unit === 'piece' ? 1 : 0.5))
      setSelectedImageIndex(0)
    }
  }, [isOpen, product])


  if (!product) return null

  const isRTL = language === "ar"
  const t = translations[language]
  const name = product.name[language]
  const description = product.description[language]
  const category = product.category[language]
  const ingredients = product.ingredients?.[language].join(', ')


  const handleAddToCart = () => {
    onAddToCart(product.id, quantity)
    onClose()
  }

  const handleToggleFavorite = () => {
    onToggleFavorite?.(product.id)
  }

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0

  // 👇 MODIFICATION 4: Increment/decrement logic is now dynamic
  const incrementQuantity = () => {
    if (quantity < 100) { // Max limit
      setQuantity(prev => parseFloat((prev + quantityStep).toFixed(2)))
    }
  }

  const decrementQuantity = () => {
    // Prevents going below the minimum step
    const newQuantity = parseFloat((quantity - quantityStep).toFixed(2))
    if (newQuantity >= minQuantity) {
      setQuantity(newQuantity)
    }
  }

  const totalPrice = product.price * quantity

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className={`max-w-4xl max-h-[90vh] overflow-y-auto ${isRTL ? "rtl" : "ltr"}`}>
        <DialogHeader>
          <DialogTitle className="font-playfair text-2xl text-[#d0a84b] sr-only">
            {name}
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8 p-2">
          {/* Image Section */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src={product.images[selectedImageIndex] || "/placeholder.svg"}
                alt={name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                {product.isNew && <Badge>{t.new}</Badge>}
                {product.isBestseller && <Badge className="bg-[#d0a84b] hover:bg-[#d0a84b]/90">{t.bestseller}</Badge>}
              </div>
              {discount > 0 && (
                <div className="absolute top-3 right-3 z-10">
                  <Badge variant="destructive">-{discount}%</Badge>
                </div>
              )}
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${index === selectedImageIndex ? "border-primary" : "border-transparent"}`}
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-current={index === selectedImageIndex}
                  >
                    <div className="relative w-full h-full">
                      <Image src={image} alt={`${name} thumbnail ${index + 1}`} fill className="object-cover" sizes="64px" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-4 flex flex-col">
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-1">{category}</p>
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-2">{name}</h2>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex" aria-label={`Rating: ${product.rating} out of 5 stars`}>
                {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`} />)}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating} ({product.reviewCount} {t.reviews})</span>
            </div>

            {/* 👇 MODIFICATION 5: Price display is now conditional */}
            <div className="flex items-baseline gap-2 flex-wrap">
              <span className="text-3xl font-bold text-[#d0a84b]">
                {product.price.toFixed(2)} MAD
              </span>
              <span className="text-sm font-normal text-muted-foreground">
                {unit === 'kg' ? `/${t.perKg}` : `/${t.perPiece}`}
              </span>
            </div>

            <div className="flex-grow"></div> {/* Spacer */}

            {/* 👇 MODIFICATION 6: Quantity selector UI is now conditional */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center gap-4">
                <span className="font-medium text-sm">
                  {unit === 'kg' ? t.quantityKg : t.quantityPiece}:
                </span>
                <div className="flex items-center border rounded-md">
                  <Button variant="ghost" size="icon" className="h-10 w-10" onClick={decrementQuantity} disabled={quantity <= minQuantity} aria-label="Decrease quantity">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-4 py-2 font-medium min-w-[6ch] text-center" aria-live="polite">
                    {unit === 'piece' ? quantity : quantity.toFixed(2)}
                  </span>
                  <Button variant="ghost" size="icon" className="h-10 w-10" onClick={incrementQuantity} disabled={!product.inStock || quantity >= 100} aria-label="Increase quantity">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="bg-muted p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">{t.totalFor}:</span>
                <span className="text-xl font-bold text-[#d0a84b]">
                  {totalPrice.toFixed(2)} MAD
                </span>
              </div>
            </div>

            {/* 👇 MODIFICATION 7: "Add to Cart" button text is now conditional */}
            <div className="flex gap-3">
              <Button className="flex-1 bg-[#d0a84b] hover:bg-[#d0a84b]/90 text-primary-foreground" disabled={!product.inStock} onClick={handleAddToCart}>
                <ShoppingCart className="h-4 w-4 mr-2" />
                {product.inStock ? t.addToCart : t.outOfStock}
              </Button>
              <Button variant="outline" size="icon" onClick={handleToggleFavorite} aria-label={isFavorited ? "Remove from favorites" : t.addToFavorites}>
                <Heart className={`h-5 w-5 ${isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"}`} />
              </Button>
            </div>

            {ingredients && (
              <div className="space-y-3 pt-4 border-t">
                <div>
                  <h4 className="font-semibold mb-2">{t.ingredients}</h4>
                  <p className="text-sm text-muted-foreground">{ingredients}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
