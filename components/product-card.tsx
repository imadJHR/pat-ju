"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Plus } from "@/components/brand-icons";
import { getPublicProductDescription } from "@/lib/product-copy";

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
  slug?: string;
  normalizedUnit?: "kg" | "piece";
  categoryLabel?: string;
}

const translations = {
  en: { addToCart: "Add to cart", quickView: "Product details", outOfStock: "Out of stock", new: "New", bestseller: "Best seller", perKg: "kg", perPiece: "piece" },
  fr: { addToCart: "Ajouter", quickView: "Détail produit", outOfStock: "Rupture", new: "Nouveau", bestseller: "Best seller", perKg: "kg", perPiece: "pièce" },
  ar: { addToCart: "أضف للسلة", quickView: "تفاصيل المنتج", outOfStock: "نفذ", new: "جديد", bestseller: "الأكثر مبيعاً", perKg: "كغ", perPiece: "قطعة" },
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
  const unit = product.normalizedUnit || product.unit || "kg";
  const quantityStep = product.quantityStep || (unit === "kg" ? 0.5 : 1);
  const name = product.name[language] || product.name.fr || "";
  const description = getPublicProductDescription(product.description[language] || product.description.fr || "");
  const category = product.categoryLabel || product.category[language] || product.category.fr || "";
  const t = translations[language];

  const handleQuickView = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onQuickView(product.id);
  }, [onQuickView, product.id]);

  const handleAddToCart = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    onAddToCart(product.id, unit === "piece" ? 1 : quantityStep);
  }, [onAddToCart, product.id, quantityStep, unit]);

  const price = new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "MAD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(product.price);

  return (
    <article className="group grid h-full min-h-[330px] min-w-0 overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] transition-colors hover:bg-white sm:min-h-[430px] md:grid-cols-[44%_56%]">
      <div className="relative min-h-36 overflow-hidden bg-[#f1eee9] sm:min-h-56 md:min-h-full">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={name}
            fill
            priority={isPriority}
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.035]"
            sizes="(max-width: 767px) 50vw, (max-width: 1279px) 42vw, 23vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/10 via-transparent to-transparent" />
        {(product.isNew || product.isBestseller) && (
          <span className="absolute left-3 top-3 border border-[#a8742a]/50 bg-[#fffaf2]/95 px-2.5 py-1 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717]">
            {product.isNew ? t.new : t.bestseller}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-col p-3 sm:p-6">
        <p className="truncate font-poppins text-[8px] font-semibold uppercase tracking-[0.16em] text-[#95672c] sm:text-[10px]">{category}</p>
        <h3 className="mt-2 line-clamp-2 font-poppins text-base font-bold leading-tight tracking-[-0.025em] text-[#34231a] sm:mt-3 sm:text-2xl">{name}</h3>
        {description ? <p className="mt-2 line-clamp-2 font-poppins text-[11px] leading-[1.55] text-[#735c4d] sm:mt-3 sm:line-clamp-4 sm:text-sm">{description}</p> : null}

        <button
          type="button"
          onClick={handleQuickView}
          className="mt-3 inline-flex w-fit items-center gap-1.5 border-b border-[#8e6228] pb-1 font-poppins text-[8px] font-semibold uppercase tracking-[0.1em] text-[#5c3d1d] transition-colors hover:text-[#b47720] sm:mt-5 sm:gap-2 sm:text-[10px]"
        >
          <Eye className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
          {t.quickView}
        </button>

        {product.slug ? (
          <Link href={`/products/${product.slug}`} className="mt-2 inline-flex w-fit border-b border-[#8e6228] pb-1 font-poppins text-[8px] font-semibold uppercase tracking-[0.1em] text-[#5c3d1d] transition-colors hover:text-[#b47720] sm:mt-3 sm:text-[10px]">
            Voir la page produit
          </Link>
        ) : null}

        <div className="mt-auto flex flex-col items-start gap-3 border-t border-[#b9812f]/25 pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-3 sm:pt-5">
          <div>
            <p className="font-poppins text-base font-extrabold text-[#b47720] sm:text-2xl">{price}</p>
            {product.unit ? <p className="mt-0.5 font-poppins text-[10px] text-[#806b5e]">/ {unit === "kg" ? t.perKg : t.perPiece}</p> : null}
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 border border-[#8e6228] px-2 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.06em] text-[#4b3018] transition-colors hover:bg-[#34231a] hover:text-white disabled:cursor-not-allowed disabled:opacity-45 sm:min-h-10 sm:w-auto sm:gap-2 sm:px-4 sm:text-[10px]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{product.inStock ? t.addToCart : t.outOfStock}</span>
          </button>
        </div>
      </div>
    </article>
  );
});
