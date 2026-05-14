"use client";

import { memo, useCallback, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ShoppingCart, Star } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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
    addToCart: "Add",
    quickView: "Quick View",
    outOfStock: "Out",
    new: "New",
    bestseller: "Best Seller",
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
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="h-full min-w-0"
    >
      <Card
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="
          group relative flex h-full min-w-0 flex-col overflow-hidden
          rounded-[20px] border border-[#cbad8c]/15 bg-white
          shadow-[0_8px_28px_rgba(30,20,10,0.06)]
          transition-all duration-500
          hover:-translate-y-1 hover:border-[#cbad8c]/35
          hover:shadow-[0_20px_55px_rgba(203,173,140,0.18)]
          xs:rounded-[22px]
          sm:rounded-[26px]
          lg:rounded-[30px]
        "
      >
        {/* Image */}
        <div className="relative shrink-0 overflow-hidden rounded-t-[20px] xs:rounded-t-[22px] sm:rounded-t-[26px] lg:rounded-t-[30px]">
          <div
            className="
              relative overflow-hidden bg-[#f8f6f3]
              aspect-[1/0.9]
              xs:aspect-square
              sm:aspect-[4/3.45]
              md:aspect-[4/3.25]
              xl:aspect-[4/3.1]
            "
          >
            <Image
              src={product.images[currentImageIndex] || "/placeholder.svg"}
              alt={name}
              fill
              priority={isPriority}
              sizes="
                (max-width: 380px) 50vw,
                (max-width: 640px) 50vw,
                (max-width: 768px) 33vw,
                (max-width: 1024px) 25vw,
                20vw
              "
              className="
                object-cover object-center
                transition-transform duration-700 ease-out
                group-hover:scale-105
              "
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/5" />

            {/* Badges */}
            <div
              className="
                absolute left-2 top-2 z-20 flex max-w-[calc(100%-3.25rem)]
                flex-wrap gap-1
                sm:left-3 sm:top-3 sm:gap-1.5
                lg:left-4 lg:top-4
              "
            >
              {product.isNew && (
                <Badge
                  className="
                    h-6 rounded-full border-0 bg-white px-2
                    font-poppins text-[7px] font-bold uppercase tracking-[0.12em]
                    text-[#8b7355] shadow-md
                    sm:h-7 sm:px-3 sm:text-[9px]
                  "
                >
                  {t.new}
                </Badge>
              )}

              {product.isBestseller && (
                <Badge
                  className="
                    h-6 rounded-full border-0 bg-[#cbad8c] px-2
                    font-poppins text-[7px] font-bold uppercase tracking-[0.12em]
                    text-white shadow-md
                    sm:h-7 sm:px-3 sm:text-[9px]
                  "
                >
                  ★ {t.bestseller}
                </Badge>
              )}

              {!product.inStock && (
                <Badge
                  className="
                    h-6 rounded-full border-0 bg-red-500 px-2
                    font-poppins text-[7px] font-bold uppercase tracking-[0.12em]
                    text-white shadow-md
                    sm:h-7 sm:px-3 sm:text-[9px]
                  "
                >
                  {t.outOfStock}
                </Badge>
              )}
            </div>

            {/* Mobile quick view */}
            <button
              type="button"
              onClick={handleQuickView}
              aria-label={t.quickView}
              className="
                absolute right-2 top-2 z-30 grid h-8 w-8 place-items-center
                rounded-full bg-white/90 text-neutral-900 shadow-md backdrop-blur
                transition active:scale-95
                sm:h-9 sm:w-9
              "
            >
              <Eye className="h-4 w-4" />
            </button>

            {/* Desktop hover quick view */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="
                    absolute inset-0 z-10 hidden items-center justify-center
                    bg-black/10 backdrop-blur-[2px]
                    md:flex
                  "
                >
                  <motion.div
                    initial={{ scale: 0.92, y: 8 }}
                    animate={{ scale: 1, y: 0 }}
                    exit={{ scale: 0.92, y: 8 }}
                    transition={{ duration: 0.22 }}
                  >
                    <Button
                      type="button"
                      size="sm"
                      onClick={handleQuickView}
                      className="
                        rounded-full bg-white px-5 font-poppins text-sm
                        font-semibold text-neutral-900 shadow-lg
                        transition-all hover:bg-[#cbad8c] hover:text-white
                      "
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      {t.quickView}
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Image dots */}
            {product.images.length > 1 && (
              <div
                className="
                  absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2
                  gap-1 rounded-full bg-white/85 px-2 py-1.5 backdrop-blur-md
                  sm:bottom-3 sm:gap-1.5 sm:px-3 sm:py-2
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
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentImageIndex === index
                        ? "w-4 bg-[#cbad8c]"
                        : "w-1.5 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        <CardContent
          className="
            relative z-10 flex flex-1 flex-col
            p-3
            xs:p-3.5
            sm:p-4
            lg:p-5
          "
        >
          {/* Category */}
          <div className="mb-2 min-h-[22px]">
            {category && (
              <span
                className="
                  inline-flex max-w-full rounded-full bg-[#cbad8c]/10
                  px-2.5 py-1 font-poppins text-[7px] font-bold uppercase
                  tracking-[0.13em] text-[#8b7355]
                  sm:px-3 sm:text-[9px]
                "
              >
                <span className="truncate">{category}</span>
              </span>
            )}
          </div>

          {/* Name */}
          <h3
            title={name}
            className="
              line-clamp-2 min-h-[39px] break-words font-playfair
              text-[15px] font-semibold leading-[1.3] text-neutral-900
              xs:min-h-[42px] xs:text-[16px]
              sm:min-h-[50px] sm:text-[19px]
              lg:text-[21px]
            "
          >
            {name}
          </h3>

          {/* Description */}
          <p
            title={description}
            className="
              mt-2 line-clamp-2 min-h-[34px] break-words font-poppins
              text-[11px] leading-relaxed text-neutral-600
              xs:text-[11.5px]
              sm:min-h-[42px] sm:text-sm
            "
          >
            {description}
          </p>

          {/* Rating */}
          <div className="mt-3 flex min-w-0 items-center gap-1.5 sm:mt-4 sm:gap-2">
            <div className="flex shrink-0 items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 sm:h-4 sm:w-4 ${
                    i < Math.floor(product.rating)
                      ? "fill-[#cbad8c] text-[#cbad8c]"
                      : "fill-neutral-200 text-neutral-200"
                  }`}
                />
              ))}
            </div>

            <span className="truncate font-poppins text-[10px] text-neutral-500 sm:text-xs">
              ({product.reviewCount})
            </span>
          </div>

          {/* Footer */}
          <div
            className="
              mt-auto grid gap-3 pt-4
              min-[390px]:grid-cols-[1fr_auto] min-[390px]:items-end
              sm:pt-5
            "
          >
            {/* Price */}
            <div className="min-w-0">
              <p
                className="
                  truncate font-playfair text-[18px] font-semibold leading-none
                  text-[#cbad8c]
                  sm:text-2xl
                "
              >
                {formatPrice(product.price)}
              </p>

              <span className="mt-1 block truncate font-poppins text-[10px] text-neutral-500 sm:text-xs">
                / {unit === "kg" ? t.perKg : t.perPiece}
              </span>
            </div>

            {/* Add button */}
            <Button
              type="button"
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`
                h-9 w-full shrink-0 rounded-full px-3 font-poppins
                text-xs font-bold transition-all duration-300
                min-[390px]:w-auto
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
              <span className="truncate">{t.addToCart}</span>
            </Button>
          </div>
        </CardContent>

        <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#cbad8c]/5 blur-3xl sm:h-32 sm:w-32" />
      </Card>
    </motion.article>
  );
});