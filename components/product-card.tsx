"use client";

import { useState, useCallback, memo } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Language = "en" | "fr" | "ar";

export interface Product {
  id: string;
  name: { [key in Language]: string };
  description: { [key in Language]: string };
  category: { [key in Language]: string };
  images: string[];
  price: number;
  inStock: boolean;
  rating: number;
  reviewCount: number;
  isNew?: boolean;
  isBestseller?: boolean;
  unit?: "kg" | "piece";
  quantityStep?: number;
}

const translations = {
  en: {
    addToCart: "Add to Cart",
    quickView: "Quick View",
    outOfStock: "Out of Stock",
    new: "New",
    bestseller: "Bestseller",
    perKg: "kg",
    perPiece: "piece",
  },
  fr: {
    addToCart: "Ajouter",
    quickView: "Aperçu",
    outOfStock: "Rupture",
    new: "Nouveau",
    bestseller: "Best Seller",
    perKg: "kg",
    perPiece: "pièce",
  },
  ar: {
    addToCart: "أضف",
    quickView: "عرض",
    outOfStock: "نفذ",
    new: "جديد",
    bestseller: "الأكثر مبيعاً",
    perKg: "كغ",
    perPiece: "قطعة",
  },
};

interface ProductCardProps {
  product: Product;
  language: Language;
  onAddToCart: (productId: string, quantity: number) => void;
  onQuickView: (productId: string) => void;
  isPriority?: boolean;
}

export const ProductCard = memo(function ProductCard({
  product,
  language,
  onAddToCart,
  onQuickView,
  isPriority = false,
}: ProductCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const { unit = "kg", quantityStep = unit === "kg" ? 0.5 : 1 } = product;

  const name = product.name[language] || product.name.fr || "";
  const description =
    product.description[language] || product.description.fr || "";
  const category = product.category[language] || product.category.fr || "";
  const t = translations[language];

  const handleQuickView = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onQuickView(product.id);
    },
    [onQuickView, product.id]
  );

  const handleAddToCart = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      const quantityToAdd = unit === "piece" ? 1 : quantityStep;
      onAddToCart(product.id, quantityToAdd);
    },
    [onAddToCart, product.id, unit, quantityStep]
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("fr-FR", {
      style: "currency",
      currency: "MAD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="h-full"
    >
      <Card
        className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-[#cbad8c]/15 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#cbad8c]/30 hover:shadow-xl hover:shadow-[#cbad8c]/10"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* IMAGE */}
        <div className="relative shrink-0 overflow-hidden rounded-t-[28px]">
          <div className="relative aspect-[4/3.6] overflow-hidden bg-[#f8f6f3]">
            <Image
              src={product.images[currentImageIndex] || "/placeholder.svg"}
              alt={name}
              fill
              priority={isPriority}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Soft Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

            {/* BADGES */}
            <div className="absolute left-4 top-4 z-20 flex max-w-[calc(100%-2rem)] flex-wrap gap-2">
              {product.isNew && (
                <Badge className="rounded-full border-0 bg-white px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-wide text-[#8b7355] shadow-md">
                  {t.new}
                </Badge>
              )}

              {product.isBestseller && (
                <Badge className="rounded-full border-0 bg-[#cbad8c] px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-wide text-white shadow-md">
                  ★ {t.bestseller}
                </Badge>
              )}

              {!product.inStock && (
                <Badge className="rounded-full border-0 bg-red-500 px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-wide text-white shadow-md">
                  {t.outOfStock}
                </Badge>
              )}
            </div>

            {/* QUICK VIEW */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 z-10 flex items-center justify-center bg-black/10 backdrop-blur-[2px]"
                >
                  <motion.div
                    initial={{ scale: 0.9, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.9, y: 10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleQuickView}
                      className="rounded-full bg-white px-5 font-poppins text-sm font-medium text-neutral-900 shadow-lg transition-all hover:bg-[#cbad8c] hover:text-white"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      {t.quickView}
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* IMAGE DOTS */}
            {product.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 rounded-full bg-white/80 px-3 py-2 backdrop-blur-md">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Image ${index + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentImageIndex === index
                        ? "w-5 bg-[#cbad8c]"
                        : "w-2 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <CardContent className="relative z-10 flex min-h-[260px] flex-1 flex-col p-5">
          {/* CATEGORY */}
          <div className="mb-3 min-h-[24px]">
            {category && (
              <span className="inline-flex max-w-full rounded-full bg-[#cbad8c]/10 px-3 py-1 font-poppins text-[10px] font-semibold uppercase tracking-[0.15em] text-[#8b7355]">
                <span className="truncate">{category}</span>
              </span>
            )}
          </div>

          {/* TITLE */}
          <h3 className="line-clamp-2 min-h-[56px] break-words font-playfair text-xl font-semibold leading-[1.35] text-neutral-900">
            {name}
          </h3>

          {/* DESCRIPTION */}
          <p className="mt-2 line-clamp-2 min-h-[44px] break-words font-poppins text-sm leading-relaxed text-neutral-600">
            {description}
          </p>

          {/* RATING */}
          <div className="mt-4 flex items-center gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-[#cbad8c] text-[#cbad8c]"
                      : "fill-neutral-200 text-neutral-200"
                  }`}
                />
              ))}
            </div>

            <span className="font-poppins text-xs text-neutral-500">
              ({product.reviewCount})
            </span>
          </div>

          {/* FOOTER */}
          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            {/* PRICE */}
            <div className="min-w-0">
              <p className="truncate font-playfair text-2xl font-semibold text-[#cbad8c]">
                {formatPrice(product.price)}
              </p>
              <span className="font-poppins text-xs text-neutral-500">
                / {unit === "kg" ? t.perKg : t.perPiece}
              </span>
            </div>

            {/* BUTTON */}
            <Button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`h-10 shrink-0 rounded-full px-4 font-poppins text-sm font-semibold transition-all duration-300 sm:px-5 ${
                product.inStock
                  ? "bg-[#cbad8c] text-white shadow-md hover:bg-[#b89968] hover:shadow-lg"
                  : "cursor-not-allowed bg-neutral-200 text-neutral-400"
              }`}
            >
              <ShoppingCart className="mr-2 h-4 w-4" />
              {t.addToCart}
            </Button>
          </div>
        </CardContent>

        {/* Decorative blur */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#cbad8c]/5 blur-3xl" />
      </Card>
    </motion.div>
  );
});