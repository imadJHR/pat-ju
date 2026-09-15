"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Check, Minus, Plus, ShoppingBag, X } from "lucide-react";

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { Product } from "@/types/product";

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number) => void;
  isFavorited?: boolean;
  onToggleFavorite?: (productId: string) => void;
}
export function QuickViewModal({ product, isOpen, onClose, onAddToCart }: QuickViewModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const unit = (product as (Product & { normalizedUnit?: "kg" | "piece" }) | null)?.normalizedUnit || product?.unit || "kg";
  const quantityStep = product?.quantityStep || (unit === "piece" ? 1 : 0.5);
  const minimum = quantityStep;

  useEffect(() => {
    if (isOpen && product) {
      setQuantity(product.quantityStep || (product.unit === "piece" ? 1 : 0.5));
      setSelectedImageIndex(0);
    }
  }, [isOpen, product]);

  if (!product) return null;

  const name = product.name.fr || "";
  const description = product.description.fr || "";
  const category = product.category.fr || "";
  const ingredients = product.ingredients?.fr?.filter(Boolean).join(", ");
  const total = product.price * quantity;

  const decrease = () => {
    const next = Number((quantity - quantityStep).toFixed(2));
    if (next >= minimum) setQuantity(next);
  };

  const increase = () => {
    if (quantity < 100) setQuantity(Number((quantity + quantityStep).toFixed(2)));
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-h-[94dvh] w-[calc(100%-1rem)] max-w-6xl overflow-y-auto rounded-none border border-[#a8742a]/45 bg-[#fffaf2] p-0 shadow-[0_28px_90px_rgba(35,20,12,.3)] [&>[data-slot=dialog-close]]:hidden [&>button:last-child]:hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>{name}</DialogTitle>
        </DialogHeader>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="absolute right-3 top-3 z-30 grid h-11 w-11 place-items-center border border-[#a8742a]/40 bg-[#fffaf2] text-[#34231a] transition-colors hover:bg-[#34231a] hover:text-white sm:right-5 sm:top-5"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid min-h-[650px] grid-cols-1 lg:grid-cols-[1.03fr_.97fr]">
          <div className="border-b border-[#a8742a]/35 p-4 sm:p-7 lg:border-b-0 lg:border-r lg:p-9">
            <div className="relative aspect-square overflow-hidden bg-[#efede9]">
              <Image
                src={product.images[selectedImageIndex] || "/placeholder.svg"}
                alt={name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 95vw, 50vw"
              />
              {(product.isNew || product.isBestseller) && (
                <span className="absolute left-4 top-4 border border-[#a8742a]/45 bg-[#fffaf2] px-3 py-1.5 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#80511b]">
                  {product.isNew ? "Nouveau" : "Best seller"}
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto">
                {product.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`Voir image ${index + 1}`}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden border ${index === selectedImageIndex ? "border-[#34231a]" : "border-[#a8742a]/35"}`}
                  >
                    <Image src={image} alt="" fill className="object-cover" sizes="80px" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col p-5 sm:p-8 lg:p-10 xl:p-12">
            <div className="border-b border-[#a8742a]/30 pb-7">
              <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#a26b22]">{category}</p>
              <h2 className="mt-4 max-w-xl font-poppins text-[clamp(2.2rem,5vw,4.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.06em] text-[#34231a]">{name}</h2>
              <p className="mt-5 max-w-xl font-poppins text-sm leading-6 text-[#70574a] sm:text-base">{description}</p>
            </div>

            <div className="grid gap-5 border-b border-[#a8742a]/30 py-6 sm:grid-cols-2 sm:items-end">
              <div>
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Prix</p>
                <p className="mt-2 font-poppins text-3xl font-extrabold text-[#b47720]">
                  {product.price.toFixed(0)} MAD
                  <span className="ml-2 text-xs font-medium text-[#70574a]">/ {unit === "kg" ? "kg" : "pièce"}</span>
                </p>
              </div>

              <div>
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Quantité</p>
                <div className="mt-2 grid h-12 grid-cols-[48px_1fr_48px] border border-[#a8742a]/45 bg-white">
                  <button type="button" onClick={decrease} disabled={quantity <= minimum} aria-label="Diminuer" className="grid place-items-center border-r border-[#a8742a]/35 disabled:opacity-30"><Minus className="h-4 w-4" /></button>
                  <span className="grid place-items-center font-poppins text-sm font-bold text-[#34231a]">{unit === "piece" ? quantity : quantity.toFixed(2)} {unit === "kg" ? "kg" : ""}</span>
                  <button type="button" onClick={increase} disabled={!product.inStock || quantity >= 100} aria-label="Augmenter" className="grid place-items-center border-l border-[#a8742a]/35 disabled:opacity-30"><Plus className="h-4 w-4" /></button>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-b border-[#a8742a]/30 py-6">
              <span className="font-poppins text-xs font-bold uppercase tracking-[0.13em] text-[#604739]">Total</span>
              <strong className="font-poppins text-3xl font-extrabold text-[#34231a]">{total.toFixed(0)} MAD</strong>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product.id, quantity);
                onClose();
              }}
              disabled={!product.inStock}
              className="mt-6 inline-flex min-h-14 items-center justify-center gap-3 bg-[#34231a] px-6 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <ShoppingBag className="h-4 w-4" />
              {product.inStock ? "Ajouter au panier" : "Rupture de stock"}
            </button>

            <div className="mt-7 grid gap-5 sm:grid-cols-[1fr_auto]">
              {ingredients ? (
                <div>
                  <h3 className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a602c]">Ingrédients</h3>
                  <p className="mt-3 font-poppins text-xs leading-6 text-[#70574a]">{ingredients}</p>
                </div>
              ) : <div />}
              <div className="flex items-center gap-2 self-start border border-[#a8742a]/35 px-3 py-2 font-poppins text-[10px] font-semibold text-[#5f452f]">
                <Check className="h-3.5 w-3.5 text-[#a66b1f]" />
                {product.inStock ? "En stock" : "Indisponible"}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
