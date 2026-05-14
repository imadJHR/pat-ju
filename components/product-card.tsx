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
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="h-full min-w-0"
    >
      <Card
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="
          group relative flex h-full min-w-0 flex-col overflow-hidden
          rounded-[22px] border border-[#cbad8c]/15 bg-white shadow-[0_8px_30px_rgba(30,20,10,0.06)]
          transition-all duration-500
          hover:-translate-y-1 hover:border-[#cbad8c]/35 hover:shadow-[0_20px_55px_rgba(203,173,140,0.18)]
          sm:rounded-[26px]
          lg:rounded-[30px]
        "
      >
        {/* IMAGE */}
        <div className="relative shrink-0 overflow-hidden rounded-t-[22px] sm:rounded-t-[26px] lg:rounded-t-[30px]">
          <div
            className="
              relative overflow-hidden bg-[#f8f6f3]
              aspect-[1/0.92]
              sm:aspect-[4/3.45]
              md:aspect-[4/3.35]
              lg:aspect-[4/3.25]
              xl:aspect-[4/3.15]
            "
          >
            <Image
              src={product.images[currentImageIndex] || "/placeholder.svg"}
              alt={name}
              fill
              priority={isPriority}
              sizes="
                (max-width: 480px) 50vw,
                (max-width: 640px) 50vw,
                (max-width: 768px) 50vw,
                (max-width: 1024px) 33vw,
                (max-width: 1280px) 25vw,
                20vw
              "
              className="
                object-cover object-center transition-transform duration-700 ease-out
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent" />

            {/* BADGES */}
            <div
              className="
                absolute left-2 top-2 z-20 flex max-w-[calc(100%-1rem)] flex-wrap gap-1.5
                sm:left-3 sm:top-3 sm:gap-2
                lg:left-4 lg:top-4
              "
            >
              {product.isNew && (
                <Badge
                  className="
                    rounded-full border-0 bg-white px-2 py-0.5 font-poppins
                    text-[8px] font-semibold uppercase tracking-wide text-[#8b7355] shadow-md
                    sm:px-3 sm:py-1 sm:text-[10px]
                  "
                >
                  {t.new}
                </Badge>
              )}

              {product.isBestseller && (
                <Badge
                  className="
                    rounded-full border-0 bg-[#cbad8c] px-2 py-0.5 font-poppins
                    text-[8px] font-semibold uppercase tracking-wide text-white shadow-md
                    sm:px-3 sm:py-1 sm:text-[10px]
                  "
                >
                  ★ {t.bestseller}
                </Badge>
              )}

              {!product.inStock && (
                <Badge
                  className="
                    rounded-full border-0 bg-red-500 px-2 py-0.5 font-poppins
                    text-[8px] font-semibold uppercase tracking-wide text-white shadow-md
                    sm:px-3 sm:py-1 sm:text-[10px]
                  "
                >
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
                  className="absolute inset-0 z-10 hidden items-center justify-center bg-black/10 backdrop-blur-[2px] sm:flex"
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
                      className="
                        rounded-full bg-white px-4 font-poppins text-xs font-medium text-neutral-900 shadow-lg
                        transition-all hover:bg-[#cbad8c] hover:text-white
                        md:px-5 md:text-sm
                      "
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      {t.quickView}
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* MOBILE QUICK VIEW BUTTON */}
            <button
              type="button"
              onClick={handleQuickView}
              className="
                absolute right-2 top-2 z-20 flex h-8 w-8 items-center justify-center rounded-full
                bg-white/90 text-neutral-900 shadow-md backdrop-blur
                transition active:scale-95 sm:hidden
              "
              aria-label={t.quickView}
            >
              <Eye className="h-4 w-4" />
            </button>

            {/* IMAGE DOTS */}
            {product.images.length > 1 && (
              <div
                className="
                  absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 rounded-full
                  bg-white/85 px-2 py-1.5 backdrop-blur-md
                  sm:bottom-4 sm:gap-2 sm:px-3 sm:py-2
                "
              >
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={`Image ${index + 1}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-300 sm:h-2 ${
                      currentImageIndex === index
                        ? "w-4 bg-[#cbad8c] sm:w-5"
                        : "w-1.5 bg-neutral-300 sm:w-2"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <CardContent
          className="
            relative z-10 flex flex-1 flex-col
            p-3
            sm:p-4
            md:p-5
            lg:p-5
          "
        >
          {/* CATEGORY */}
          <div className="mb-2 min-h-[22px] sm:mb-3 sm:min-h-[24px]">
            {category && (
              <span
                className="
                  inline-flex max-w-full rounded-full bg-[#cbad8c]/10
                  px-2.5 py-1 font-poppins text-[8px] font-semibold uppercase tracking-[0.14em] text-[#8b7355]
                  sm:px-3 sm:text-[10px]
                "
              >
                <span className="truncate">{category}</span>
              </span>
            )}
          </div>

          {/* TITLE */}
          <h3
            className="
              line-clamp-2 min-h-[44px] break-words font-playfair
              text-[17px] font-semibold leading-[1.28] text-neutral-900
              sm:min-h-[52px] sm:text-xl sm:leading-[1.32]
              lg:text-[21px]
            "
          >
            {name}
          </h3>

          {/* DESCRIPTION */}
          <p
            className="
              mt-2 line-clamp-2 min-h-[38px] break-words font-poppins
              text-[12px] leading-relaxed text-neutral-600
              sm:min-h-[44px] sm:text-sm
            "
          >
            {description}
          </p>

          {/* RATING */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 sm:mt-4 sm:gap-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-[#cbad8c] text-[#cbad8c]"
                      : "fill-neutral-200 text-neutral-200"
                  }`}
                />
              ))}
            </div>

            <span className="font-poppins text-[11px] text-neutral-500 sm:text-xs">
              ({product.reviewCount})
            </span>
          </div>

          {/* FOOTER */}
          <div
            className="
              mt-auto flex items-end justify-between gap-2 pt-4
              sm:gap-3 sm:pt-5
            "
          >
            {/* PRICE */}
            <div className="min-w-0 flex-1">
              <p
                className="
                  max-w-full truncate font-playfair text-[20px] font-semibold leading-none text-[#cbad8c]
                  sm:text-2xl
                "
              >
                {formatPrice(product.price)}
              </p>

              <span className="mt-1 block font-poppins text-[11px] text-neutral-500 sm:text-xs">
                / {unit === "kg" ? t.perKg : t.perPiece}
              </span>
            </div>

            {/* BUTTON */}
            <Button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`
                h-9 shrink-0 rounded-full px-3 font-poppins text-xs font-semibold
                transition-all duration-300
                sm:h-10 sm:px-4 sm:text-sm
                md:px-5
                ${
                  product.inStock
                    ? "bg-[#cbad8c] text-white shadow-md hover:bg-[#b89968] hover:shadow-lg"
                    : "cursor-not-allowed bg-neutral-200 text-neutral-400"
                }
              `}
            >
              <ShoppingCart className="mr-1.5 h-3.5 w-3.5 sm:mr-2 sm:h-4 sm:w-4" />
              <span className="max-w-[68px] truncate sm:max-w-none">
                {t.addToCart}
              </span>
            </Button>
          </div>
        </CardContent>

        {/* Decorative blur */}
        <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#cbad8c]/5 blur-3xl sm:h-32 sm:w-32" />
      </Card>
    </motion.div>
  );
});