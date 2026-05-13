"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Star,
  ShoppingCart,
  Heart,
  Plus,
  Minus,
  X,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "@/types/product";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number) => void;
  isFavorited?: boolean;
  onToggleFavorite?: (productId: string) => void;
}

const calculateDiscount = (
  originalPrice: number,
  currentPrice: number
): number => {
  if (originalPrice === 0) return 0;

  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
};

export function QuickViewModal({
  product,
  isOpen,
  onClose,
  onAddToCart,
  isFavorited = false,
  onToggleFavorite,
}: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(isFavorited);

  const unit = product?.unit || "kg";
  const quantityStep = product?.quantityStep || (unit === "kg" ? 0.5 : 1);
  const minQuantity = quantityStep;

  useEffect(() => {
    if (isOpen && product) {
      setQuantity(product.quantityStep || (product.unit === "piece" ? 1 : 0.5));
      setSelectedImageIndex(0);
      setIsLiked(isFavorited);
    }
  }, [isOpen, product, isFavorited]);

  if (!product) return null;

  const name = product.name.fr || "";
  const description = product.description.fr || "";
  const category = product.category.fr || "";
  const ingredients = product.ingredients?.fr?.join(", ");

  const handleAddToCart = () => {
    onAddToCart(product.id, quantity);
    onClose();
  };

  const handleToggleFavorite = () => {
    setIsLiked((prev) => !prev);
    onToggleFavorite?.(product.id);
  };

  const discount = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const incrementQuantity = () => {
    if (quantity < 100) {
      setQuantity((prev) => parseFloat((prev + quantityStep).toFixed(2)));
    }
  };

  const decrementQuantity = () => {
    const newQuantity = parseFloat((quantity - quantityStep).toFixed(2));

    if (newQuantity >= minQuantity) {
      setQuantity(newQuantity);
    }
  };

  const totalPrice = product.price * quantity;

  return (
    <Dialog
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[95vh] max-w-5xl overflow-y-auto rounded-[32px] border-0 bg-white p-0 shadow-2xl [&>[data-slot=dialog-close]]:hidden [&>button:last-child]:hidden">
        {/* Custom Close Button */}
        <motion.button
          type="button"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-[#cbad8c]/20 bg-white/90 backdrop-blur-sm transition-all duration-300 hover:scale-110 hover:border-[#cbad8c]/40 hover:bg-white"
        >
          <X className="h-5 w-5 text-neutral-600" />
        </motion.button>

        <DialogHeader className="sr-only">
          <DialogTitle>{name}</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 md:grid-cols-2 lg:p-10">
          {/* Images Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-[#cbad8c]/15 bg-gradient-to-br from-[#faf9f7] to-[#f8f6f3] shadow-lg">
              <Image
                src={product.images[selectedImageIndex] || "/placeholder.svg"}
                alt={name}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                priority
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent" />

              {/* Top Badges */}
              <div className="absolute left-4 top-4 z-10 flex flex-col gap-2">
                {product.isNew && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                  >
                    <Badge className="rounded-full border-0 bg-gradient-to-r from-cyan-500 to-blue-500 px-3 py-1 font-poppins text-xs font-semibold text-white shadow-lg">
                      ✦ Nouveau
                    </Badge>
                  </motion.div>
                )}

                {product.isBestseller && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <Badge className="rounded-full border-0 bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-3 py-1 font-poppins text-xs font-semibold text-white shadow-lg">
                      ★ Populaire
                    </Badge>
                  </motion.div>
                )}
              </div>

              {/* Discount Badge */}
              {discount > 0 && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring" }}
                  className="absolute right-4 top-4 z-10"
                >
                  <Badge className="rounded-full border-0 bg-gradient-to-r from-red-500 to-red-600 px-3 py-1 font-poppins text-xs font-semibold text-white shadow-lg">
                    -{discount}%
                  </Badge>
                </motion.div>
              )}
            </div>

            {/* Image Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`h-20 w-20 flex-shrink-0 overflow-hidden rounded-2xl border-2 shadow-sm transition-all duration-300 hover:shadow-md ${
                      index === selectedImageIndex
                        ? "border-[#cbad8c] shadow-lg"
                        : "border-[#cbad8c]/20"
                    }`}
                    style={{ backgroundColor: "#faf9f7" }}
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`Voir image ${index + 1}`}
                  >
                    <div className="relative h-full w-full">
                      <Image
                        src={image}
                        alt={`${name} miniature ${index + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </motion.button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.1,
              ease: [0.25, 0.4, 0.25, 1],
            }}
            className="flex flex-col space-y-6"
          >
            {/* Category & Name */}
            <div>
              {category && (
                <div className="mb-3 inline-flex items-center rounded-full bg-[#cbad8c]/10 px-3 py-1.5">
                  <span className="font-poppins text-xs font-semibold uppercase tracking-[0.15em] text-[#8b7355]">
                    {category}
                  </span>
                </div>
              )}

              <h2 className="mb-3 font-playfair text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
                {name}
              </h2>

              <p className="font-poppins text-base leading-relaxed text-neutral-600">
                {description}
              </p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? "fill-[#cbad8c] text-[#cbad8c]"
                        : "fill-neutral-200 text-neutral-200"
                    }`}
                  />
                ))}
              </div>

              <span className="font-poppins text-sm font-medium text-neutral-600">
                {product.rating} ({product.reviewCount} avis)
              </span>
            </div>

            {/* Price Section */}
            <div className="rounded-2xl border border-[#cbad8c]/20 bg-gradient-to-br from-[#cbad8c]/5 to-[#cbad8c]/0 p-5 shadow-sm">
              <div className="flex items-baseline gap-2">
                <p className="font-playfair text-4xl font-bold text-[#cbad8c]">
                  {product.price.toFixed(2)} MAD
                </p>

                <span className="font-poppins text-sm text-neutral-600">
                  / {unit === "kg" ? "kg" : "pièce"}
                </span>
              </div>

            
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4 border-t border-neutral-100 pt-6">
              <label className="block font-poppins text-base font-semibold text-neutral-900">
                {unit === "kg" ? "Quantité (kg)" : "Quantité"}
              </label>

              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  disabled={quantity <= minQuantity}
                  className={`h-12 w-12 rounded-xl border-2 transition-all ${
                    quantity <= minQuantity
                      ? "border-neutral-200 bg-neutral-100 text-neutral-400"
                      : "border-[#cbad8c]/30 bg-white text-[#cbad8c] hover:border-[#cbad8c] hover:bg-[#cbad8c]/5"
                  }`}
                >
                  <Minus className="h-5 w-5" />
                </Button>

                <div className="flex-1 rounded-xl border-2 border-[#cbad8c]/30 bg-[#cbad8c]/5 p-4 text-center">
                  <span className="font-poppins text-xl font-semibold text-[#cbad8c]">
                    {unit === "piece" ? quantity : quantity.toFixed(2)}
                  </span>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  disabled={!product.inStock || quantity >= 100}
                  className={`h-12 w-12 rounded-xl border-2 transition-all ${
                    !product.inStock || quantity >= 100
                      ? "border-neutral-200 bg-neutral-100 text-neutral-400"
                      : "border-[#cbad8c]/30 bg-white text-[#cbad8c] hover:border-[#cbad8c] hover:bg-[#cbad8c]/5"
                  }`}
                >
                  <Plus className="h-5 w-5" />
                </Button>
              </div>

              {/* Total Price */}
              <div className="rounded-xl bg-gradient-to-r from-[#cbad8c] to-[#b89968] p-5 shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="font-poppins text-base font-semibold text-white/90">
                    Total :
                  </span>

                  <span className="font-playfair text-3xl font-bold text-white">
                    {totalPrice.toFixed(2)} MAD
                  </span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                type="button"
                className={`h-14 flex-1 rounded-xl font-poppins text-base font-semibold shadow-lg transition-all duration-300 ${
                  product.inStock
                    ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white hover:scale-[1.02] hover:shadow-xl"
                    : "cursor-not-allowed bg-neutral-200 text-neutral-400 shadow-none"
                }`}
                disabled={!product.inStock}
                onClick={handleAddToCart}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {product.inStock ? "Ajouter au panier" : "Rupture de stock"}
              </Button>

        
            </div>

            {/* Ingredients */}
            {ingredients && (
              <div className="space-y-3 border-t border-neutral-100 pt-6">
                <h4 className="font-poppins text-base font-semibold text-neutral-900">
                  Ingrédients
                </h4>

                <p className="font-poppins text-sm leading-relaxed text-neutral-600">
                  {ingredients}
                </p>
              </div>
            )}

            {/* Stock Info */}
            <div
              className={`flex items-center gap-3 rounded-xl border-2 p-4 ${
                product.inStock
                  ? "border-green-200 bg-green-50"
                  : "border-red-200 bg-red-50"
              }`}
            >
              {product.inStock ? (
                <CheckCircle className="h-5 w-5 flex-shrink-0 text-green-600" />
              ) : (
                <XCircle className="h-5 w-5 flex-shrink-0 text-red-600" />
              )}

              <p
                className={`font-poppins text-sm font-semibold ${
                  product.inStock ? "text-green-700" : "text-red-700"
                }`}
              >
                {product.inStock
                  ? "En stock et prêt à être expédié"
                  : "Actuellement en rupture de stock"}
              </p>
            </div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}