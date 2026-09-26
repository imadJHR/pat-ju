"use client";

import { Minus, Plus, ShoppingBag } from "@/components/brand-icons";
import { useMemo, useState } from "react";

import { useCart } from "@/hooks/use-cart";

type DetailProduct = {
  id: string;
  name: string;
  price: number;
  unit: "kg" | "piece";
  displayUnit?: "kg" | "piece";
  quantityStep: number;
  inStock: boolean;
  images: string[];
  category: {
    en: string;
    fr: string;
    ar: string;
  };
};

type ProductDetailActionsProps = {
  product: DetailProduct;
};

export function ProductDetailActions({ product }: ProductDetailActionsProps) {
  const { addItem, openCart } = useCart();
  const step = product.unit === "piece" ? Math.max(1, Math.round(product.quantityStep || 1)) : product.quantityStep || 0.5;
  const [quantity, setQuantity] = useState(step);

  const total = useMemo(() => product.price * quantity, [product.price, quantity]);

  const updateQuantity = (direction: 1 | -1) => {
    setQuantity((current) => {
      const next = current + direction * step;
      const safeNext = Math.max(step, next);
      return product.unit === "piece" ? Math.round(safeNext) : Number(safeNext.toFixed(2));
    });
  };

  const handleAdd = () => {
    if (!product.inStock) return;
    addItem(product, quantity);
    openCart();
  };

  return (
    <div className="mt-9 border border-[#b9812f]/40 bg-white/45 p-4 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Commande</p>
          <p className="mt-2 font-poppins text-sm leading-6 text-[#70574a]">
            Choisissez la quantité, puis ajoutez ce produit à votre panier.
          </p>
        </div>

        <div className="flex w-full items-center justify-between border border-[#b9812f]/35 bg-[#fffaf2] sm:w-auto">
          <button
            type="button"
            onClick={() => updateQuantity(-1)}
            disabled={!product.inStock || quantity <= step}
            aria-label="Réduire la quantité"
            className="grid h-12 w-12 place-items-center text-[#34231a] transition-colors hover:bg-[#ead4af]/35 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-28 px-3 text-center font-poppins text-sm font-extrabold text-[#34231a]">
            {product.displayUnit === "piece"
              ? `${Math.round(quantity)} pièce${Math.round(quantity) > 1 ? "s" : ""}`
              : product.displayUnit === "kg"
                ? `${quantity.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} kg`
                : quantity.toLocaleString("fr-FR", { maximumFractionDigits: 2 })}
          </span>
          <button
            type="button"
            onClick={() => updateQuantity(1)}
            disabled={!product.inStock}
            aria-label="Augmenter la quantité"
            className="grid h-12 w-12 place-items-center text-[#34231a] transition-colors hover:bg-[#ead4af]/35 disabled:cursor-not-allowed disabled:opacity-35"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#b9812f]/25 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Total estimé</p>
          <p className="mt-1 font-poppins text-2xl font-extrabold text-[#b47720]">
            {total.toLocaleString("fr-FR", { maximumFractionDigits: 0 })} MAD
          </p>
        </div>
        <button
          type="button"
          disabled={!product.inStock}
          onClick={handleAdd}
          className="inline-flex min-h-13 w-full items-center justify-center gap-3 bg-[#34231a] px-6 py-4 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720] disabled:cursor-not-allowed disabled:opacity-45 sm:w-auto"
        >
          <ShoppingBag className="h-4 w-4" />
          {product.inStock ? "Ajouter au panier" : "Indisponible"}
        </button>
      </div>
    </div>
  );
}
