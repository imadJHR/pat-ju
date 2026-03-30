"use client";

import { useState, useCallback, memo } from "react";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, ShoppingCart, Eye, Heart } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

type Language = "en" | "fr" | "ar";

const translations = {
  en: {
    addToCart: "Add ",
    quickView: "Quick View",
    outOfStock: "Out of Stock",
    new: "New",
    bestseller: "Bestseller",
    reviews: "reviews",
    perKg: "kg",
    perPiece: "piece",
  },
  fr: {
    addToCart: "Ajouter ",
    quickView: "Aperçu",
    outOfStock: "Rupture",
    new: "Nouveau",
    bestseller: "Bestseller",
    reviews: "avis",
    perKg: "kg",
    perPiece: "pièce",
  },
  ar: {
    addToCart: "أضف للسلة",
    quickView: "عرض",
    outOfStock: "نفذ",
    new: "جديد",
    bestseller: "الأكثر مبيعاً",
    reviews: "تقييم",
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
  const [isLiked, setIsLiked] = useState(false);

  const { unit = "kg", quantityStep = unit === "kg" ? 0.5 : 1 } = product;
  const isRTL = language === "ar";
  const name = product.name[language];
  const description = product.description[language];
  const category = product.category[language];
  const t = translations[language];

  // ✅ FIX: Moved inside component with access to all variables
  const getButtonText = useCallback(() => {
    if (!product.inStock) return t.outOfStock;
    if (unit === "kg") return `${t.addToCart} (${quantityStep} ${t.perKg})`;
    return t.addToCart;
  }, [product.inStock, unit, quantityStep, t]);

  // ✅ FIX: Moved inside component with access to all variables
  const getButtonAriaLabel = useCallback(() => {
    if (!product.inStock) return t.outOfStock;
    if (unit === "kg") return `${t.addToCart} ${name} (${quantityStep} ${t.perKg})`;
    return `${t.addToCart} ${name} (1 ${t.perPiece})`;
  }, [product.inStock, unit, quantityStep, t, name]);

  // Detect mobile for better touch experience
  const isMobile = typeof window !== "undefined" && window.innerWidth < 640;

  const handleQuickView = useCallback(
    (e: React.MouseEvent | React.KeyboardEvent) => {
      e.stopPropagation();
      onQuickView(product.id);
    },
    [onQuickView, product.id]
  );

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const quantityToAdd = unit === "piece" ? 1 : quantityStep;
      onAddToCart(product.id, quantityToAdd);
    },
    [onAddToCart, product.id, unit, quantityStep]
  );

  const handleImageSelect = useCallback((index: number) => {
    setCurrentImageIndex(index);
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      language === "ar" ? "ar-MA" : language === "fr" ? "fr-FR" : "en-US",
      {
        style: "currency",
        currency: "MAD",
        minimumFractionDigits: 0,
      }
    ).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="h-full w-full"
    >
      <Card
        className={`group relative h-full w-full overflow-hidden rounded-[20px] sm:rounded-[28px] border-0 bg-gradient-to-b from-white via-[#fefdfb] to-[#fff9f3] shadow-[0_8px_30px_rgba(212,176,93,0.12)] transition-all duration-500 hover:shadow-[0_20px_50px_rgba(212,176,93,0.20)] hover:-translate-y-1 sm:hover:-translate-y-2 ${
          isRTL ? "rtl" : "ltr"
        }`}
        style={{ direction: isRTL ? "rtl" : "ltr" }}
        role="article"
        aria-label={name}
        onMouseEnter={() => !isMobile && setIsHovered(true)}
        onMouseLeave={() => !isMobile && setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        {/* GLOW EFFECT */}
        <div className="absolute -inset-1 bg-gradient-to-r from-amber-200/0 via-amber-300/10 to-amber-200/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100 pointer-events-none" />

        {/* IMAGE SECTION */}
        <div className="relative overflow-hidden rounded-t-[20px] sm:rounded-t-[28px]">
          {/* Image Container - Responsive Aspect Ratio */}
          <div className="relative w-full overflow-hidden bg-gradient-to-br from-[#f5f0e8] to-[#ebe5dc] aspect-[4/3] sm:aspect-[4/3] md:aspect-square">
            <Image
              src={product.images[currentImageIndex] || "/placeholder.svg"}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-all duration-700 group-hover:scale-110"
              priority={isPriority}
              loading={isPriority ? "eager" : "lazy"}
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />

            {/* TOP BADGES - Responsive Positioning */}
            <div className="absolute left-2 right-2 top-2 sm:left-3 sm:top-3 z-10 flex flex-wrap gap-1.5 sm:gap-2">
              {product.isNew && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                >
                  <Badge className="rounded-full bg-gradient-to-r from-sky-400 to-sky-500 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-semibold text-white shadow-lg whitespace-nowrap">
                    ✦ {t.new}
                  </Badge>
                </motion.div>
              )}

              {product.isBestseller && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring" }}
                >
                  <Badge className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-semibold text-white shadow-lg whitespace-nowrap">
                    ★ {t.bestseller}
                  </Badge>
                </motion.div>
              )}

              {!product.inStock && (
                <Badge className="rounded-full bg-red-500 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-semibold text-white shadow-lg whitespace-nowrap">
                  {t.outOfStock}
                </Badge>
              )}
            </div>

          

            {/* QUICK ACTIONS OVERLAY - Show on hover OR touch */}
            <AnimatePresence>
              {(isHovered || isMobile) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-2 bg-gradient-to-t from-black/60 to-transparent px-3 pb-3 pt-10 sm:px-4 sm:pb-4 sm:pt-12"
                >
                  <Button
                    size="sm"
                    className="rounded-full bg-white/95 px-3 py-1.5 sm:px-5 sm:py-2 text-xs sm:text-sm font-medium text-foreground shadow-lg backdrop-blur-sm hover:bg-white active:scale-95 min-h-[36px] sm:min-h-[40px]"
                    onClick={handleQuickView}
                    aria-label={t.quickView}
                  >
                    <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline ml-1.5">{t.quickView}</span>
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* IMAGE DOTS - Responsive */}
            {product.images.length > 1 && (
              <div className="absolute bottom-2 left-1/2 z-10 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/30 px-2 py-1 sm:px-2.5 sm:py-1.5 backdrop-blur-sm">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    className={`rounded-full transition-all duration-300 active:scale-125 ${
                      index === currentImageIndex
                        ? "h-2 w-4 sm:h-2.5 sm:w-5 bg-white"
                        : "h-2 w-2 sm:h-2.5 sm:w-2.5 bg-white/60 hover:bg-white/90"
                    }`}
                    onClick={() => handleImageSelect(index)}
                    aria-label={`View image ${index + 1}`}
                    aria-pressed={index === currentImageIndex}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* CONTENT SECTION - Responsive Padding */}
        <CardContent className="relative p-3.5 sm:p-5">
          {/* CATEGORY */}
          <div className="mb-2">
            <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-amber-600 whitespace-nowrap">
              {category}
            </span>
          </div>

          {/* TITLE - Responsive Font Size */}
          <h3 className="font-playfair text-base sm:text-lg md:text-xl font-bold leading-tight text-foreground line-clamp-1 min-h-[1.5rem] sm:min-h-[1.75rem]">
            {name}
          </h3>

          {/* DESCRIPTION - Better Mobile Readability */}
          <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-5 sm:leading-6 text-muted-foreground line-clamp-2 sm:line-clamp-2 md:line-clamp-3">
            {description}
          </p>

          {/* RATING - Compact on Mobile */}
          <div className="mt-2 sm:mt-3 flex items-center gap-1.5 sm:gap-2">
            <div className="flex items-center gap-0.5" aria-hidden="true">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${
                    i < Math.floor(product.rating)
                      ? "fill-amber-400 text-amber-400"
                      : "text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* PRICE & CTA - Stack on Very Small Screens */}
          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 sm:gap-3">
            {/* Price */}
            <div className="flex items-baseline gap-1">
              <p className="text-xl sm:text-2xl font-bold text-amber-500 leading-none">
                {formatPrice(product.price)}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground whitespace-nowrap">
                / {unit === "kg" ? t.perKg : t.perPiece}
              </p>
            </div>

            {/* Add to Cart Button - Full Width on Mobile */}
            <Button
              className={`w-full sm:w-auto rounded-full px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-semibold shadow-md transition-all duration-300 min-h-[40px] sm:min-h-[44px] active:scale-95 ${
                product.inStock
                  ? "bg-gradient-to-r from-amber-500 to-amber-600 text-white hover:from-amber-600 hover:to-amber-700 hover:shadow-lg"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              disabled={!product.inStock}
              onClick={handleAddToCart}
              aria-label={getButtonAriaLabel()}
            >
              <ShoppingCart className="h-4 w-4 sm:mr-1.5" />
              <span className="hidden sm:inline ml-1.5">{getButtonText()}</span>
              <span className="sm:hidden ml-1.5">
                {unit === "kg" ? `${quantityStep} ${t.perKg}` : "1"}
              </span>
            </Button>
          </div>
        </CardContent>

        {/* DECORATIVE CORNER - Hide on Very Small Screens */}
        <div className="hidden sm:block absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br from-amber-100/40 to-transparent blur-xl pointer-events-none" />
        <div className="hidden sm:block absolute -bottom-8 -left-8 h-24 w-24 rounded-full bg-gradient-to-tr from-amber-100/40 to-transparent blur-xl pointer-events-none" />
      </Card>
    </motion.div>
  );
});