"use client";

import { memo, useCallback } from "react";
import Image from "next/image";
import { Eye, Plus } from "lucide-react";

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
  const { unit = "kg", quantityStep = unit === "kg" ? 0.5 : 1 } = product;
  const name = product.name[language] || product.name.fr || "";
  const description = product.description[language] || product.description.fr || "";
  const category = product.category[language] || product.category.fr || "";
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
    <article className="group grid h-full min-h-[390px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] transition-colors hover:bg-white sm:min-h-[430px] md:grid-cols-[44%_56%]">
      <div className="relative min-h-56 overflow-hidden bg-[#f1eee9] md:min-h-full">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={name}
            fill
            priority={isPriority}
            className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.035]"
            sizes="(max-width: 767px) 100vw, (max-width: 1279px) 42vw, 23vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/10 via-transparent to-transparent" />
        {(product.isNew || product.isBestseller) && (
          <span className="absolute left-3 top-3 border border-[#a8742a]/50 bg-[#fffaf2]/95 px-2.5 py-1 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717]">
            {product.isNew ? t.new : t.bestseller}
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-col p-5 sm:p-6">
        <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.18em] text-[#95672c]">{category}</p>
        <h3 className="mt-3 font-poppins text-xl font-bold leading-tight tracking-[-0.025em] text-[#34231a] sm:text-2xl">{name}</h3>
        <p className="mt-3 line-clamp-4 font-poppins text-xs leading-[1.65] text-[#735c4d] sm:text-sm">{description}</p>

        <button
          type="button"
          onClick={handleQuickView}
          className="mt-5 inline-flex w-fit items-center gap-2 border-b border-[#8e6228] pb-1 font-poppins text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5c3d1d] transition-colors hover:text-[#b47720]"
        >
          <Eye className="h-3.5 w-3.5" />
          {t.quickView}
        </button>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#b9812f]/25 pt-5">
          <div>
            <p className="font-poppins text-xl font-extrabold text-[#b47720] sm:text-2xl">{price}</p>
            <p className="mt-0.5 font-poppins text-[10px] text-[#806b5e]">/ {unit === "kg" ? t.perKg : t.perPiece}</p>
          </div>
          <button
            type="button"
            disabled={!product.inStock}
            onClick={handleAddToCart}
            className="inline-flex min-h-10 items-center gap-2 border border-[#8e6228] px-3 py-2 font-poppins text-[10px] font-bold uppercase tracking-[0.08em] text-[#4b3018] transition-colors hover:bg-[#34231a] hover:text-white disabled:cursor-not-allowed disabled:opacity-45 sm:px-4"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{product.inStock ? t.addToCart : t.outOfStock}</span>
          </button>
        </div>
      </div>
    </article>
  );
});
