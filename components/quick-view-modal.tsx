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

  // Quantité en nombre ou kg selon le produit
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
  onAddToCart,
  isFavorited = false,
  onToggleFavorite
}: QuickViewModalProps) {

  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const unit = product?.unit || 'kg'
  const quantityStep = product?.quantityStep || (unit === 'kg' ? 0.1 : 1)
  const minQuantity = quantityStep

  // 🔁 Reset lorsque le produit change
  useEffect(() => {
    if (isOpen && product) {
      setQuantity(product.quantityStep || (product.unit === 'piece' ? 1 : 0.5))
      setSelectedImageIndex(0)
    }
  }, [isOpen, product])

  if (!product) return null

  const name = product.name.fr
  const description = product.description.fr
  const category = product.category.fr
  const ingredients = product.ingredients?.fr.join(', ')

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

  const incrementQuantity = () => {
    if (quantity < 100) {
      setQuantity(prev => parseFloat((prev + quantityStep).toFixed(2)))
    }
  }

  const decrementQuantity = () => {
    const newQuantity = parseFloat((quantity - quantityStep).toFixed(2))
    if (newQuantity >= minQuantity) {
      setQuantity(newQuantity)
    }
  }

  const totalPrice = product.price * quantity

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-playfair text-2xl text-[#d0a84b] sr-only">
            {name}
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-8 p-2">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src={product.images[selectedImageIndex] || "/placeholder.svg"}
                alt={name}
                fill
                className="object-cover"
              />

              <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
                {product.isNew && <Badge>Nouveau</Badge>}
                {product.isBestseller && (
                  <Badge className="bg-[#d0a84b] hover:bg-[#d0a84b]/90">
                    Bestseller
                  </Badge>
                )}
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
                    className={`flex-shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors ${
                      index === selectedImageIndex ? "border-primary" : "border-transparent"
                    }`}
                    onClick={() => setSelectedImageIndex(index)}
                  >
                    <div className="relative w-full h-full">
                      <Image src={image} alt={`${name} miniature ${index + 1}`} fill className="object-cover" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Détails du produit */}
          <div className="space-y-4 flex flex-col">
            <div>
              <p className="text-sm text-muted-foreground font-medium mb-1">{category}</p>
              <h2 className="font-playfair text-3xl font-bold text-foreground mb-2">{name}</h2>
              <p className="text-muted-foreground leading-relaxed">{description}</p>
            </div>

            {/* Étoiles */}
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(product.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviewCount} avis)
              </span>
            </div>

            {/* Prix */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-[#d0a84b]">
                {product.price.toFixed(2)} MAD
              </span>
              <span className="text-sm text-muted-foreground">
                {unit === "kg" ? "/kg" : "/pièce"}
              </span>
            </div>

            <div className="flex-grow"></div>

            {/* Quantité */}
            <div className="space-y-4 pt-4 border-t">
              <div className="flex items-center gap-4">
                <span className="font-medium text-sm">
                  {unit === "kg" ? "Quantité (kg)" : "Quantité"} :
                </span>

                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={decrementQuantity}
                    disabled={quantity <= minQuantity}
                    className="h-10 w-10"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>

                  <span className="px-4 py-2 font-medium min-w-[6ch] text-center">
                    {unit === "piece" ? quantity : quantity.toFixed(2)}
                  </span>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={incrementQuantity}
                    disabled={!product.inStock || quantity >= 100}
                    className="h-10 w-10"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Total */}
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Total :</span>
                <span className="text-xl font-bold text-[#d0a84b]">
                  {totalPrice.toFixed(2)} MAD
                </span>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex gap-3">
              <Button
                className="flex-1 bg-[#d0a84b] hover:bg-[#d0a84b]/90 text-primary-foreground"
                disabled={!product.inStock}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                {product.inStock ? "Ajouter au panier" : "Rupture de stock"}
              </Button>

              <Button
                variant="outline"
                size="icon"
                onClick={handleToggleFavorite}
              >
                <Heart
                  className={`h-5 w-5 ${
                    isFavorited ? "fill-red-500 text-red-500" : "text-muted-foreground"
                  }`}
                />
              </Button>
            </div>

            {ingredients && (
              <div className="space-y-3 pt-4 border-t">
                <h4 className="font-semibold mb-2">Ingrédients</h4>
                <p className="text-sm text-muted-foreground">{ingredients}</p>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
