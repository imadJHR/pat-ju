"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2 } from "@/components/brand-icons";

import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { SHIPPING_CONFIG } from "@/data/business";
import { useCart } from "@/hooks/use-cart";

type Language = "en" | "fr" | "ar";
type Translatable = { [key in Language]?: string };

export interface CartItem {
  id: string;
  name: string | Translatable;
  category?: string | Translatable;
  image?: string;
  price: number;
  quantity: number;
  unit: "kg" | "piece";
}
interface CartDrawerProps {
  language: Language;
}

const translations = {
  en: { cart: "Cart", empty: "Your cart is empty", emptyDescription: "Add your favorite pastries to get started.", continueShopping: "Continue shopping", subtotal: "Subtotal", shipping: "Shipping", total: "Total", checkout: "Proceed to checkout", free: "Free", items: "items", item: "item", totalWeight: "Total weight", totalPieces: "Total pieces", freeShippingThreshold: "Add {amount} {currency} more for free shipping", decreaseQuantity: "Decrease quantity", increaseQuantity: "Increase quantity", removeItem: "Remove item" },
  fr: { cart: "Panier", empty: "Votre panier est vide", emptyDescription: "Ajoutez vos pâtisseries préférées pour commencer.", continueShopping: "Continuer mes achats", subtotal: "Sous-total", shipping: "Livraison", total: "Total", checkout: "Finaliser la commande", free: "Gratuit", items: "articles", item: "article", totalWeight: "Poids total", totalPieces: "Total pièces", freeShippingThreshold: "Ajoutez {amount} {currency} pour la livraison gratuite", decreaseQuantity: "Diminuer la quantité", increaseQuantity: "Augmenter la quantité", removeItem: "Supprimer l’article" },
  ar: { cart: "السلة", empty: "سلتك فارغة", emptyDescription: "أضف حلوياتك المفضلة للبدء.", continueShopping: "متابعة التسوق", subtotal: "المجموع الفرعي", shipping: "التوصيل", total: "المجموع", checkout: "إتمام الطلب", free: "مجاني", items: "عناصر", item: "عنصر", totalWeight: "الوزن الإجمالي", totalPieces: "مجموع القطع", freeShippingThreshold: "أضف {amount} {currency} للحصول على توصيل مجاني", decreaseQuantity: "تقليل الكمية", increaseQuantity: "زيادة الكمية", removeItem: "حذف المنتج" },
};

export function CartDrawer({ language }: CartDrawerProps) {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getItemCount, getSubtotal, getWeightTotal, getPieceTotal } = useCart();
  const t = translations[language];
  const safeItems: CartItem[] = Array.isArray(items) ? items : [];
  const itemCount = getItemCount?.() || 0;
  const subtotal = getSubtotal?.() || 0;
  const totalWeight = getWeightTotal?.() || 0;
  const totalPieces = getPieceTotal?.() || 0;
  const shipping = subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold ? SHIPPING_CONFIG.fee : 0;
  const total = subtotal + shipping;
  const isRTL = language === "ar";

  const formatPrice = (price: number) => new Intl.NumberFormat(language === "ar" ? "ar-MA" : "fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);

  const translate = (value: string | Translatable | undefined, fallback: string) => {
    if (!value) return fallback;
    if (typeof value === "string") return value;
    return value[language] || value.fr || value.en || fallback;
  };

  const changeQuantity = (item: CartItem, direction: "increase" | "decrease") => {
    const step = item.unit === "piece" ? 1 : 0.1;
    const current = item.unit === "piece" ? Math.round(item.quantity) : item.quantity;
    const next = Number((current + (direction === "increase" ? step : -step)).toFixed(2));
    const minimum = item.unit === "piece" ? 1 : 0.05;
    if (next < minimum) removeItem(item.id);
    else updateQuantity(item.id, next);
  };

  const remaining = Math.max(0, SHIPPING_CONFIG.freeThreshold - subtotal);
  const shippingMessage = t.freeShippingThreshold
    .replace("{amount}", formatPrice(remaining))
    .replace("{currency}", SHIPPING_CONFIG.currency);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side={isRTL ? "left" : "right"}
        aria-label={t.cart}
        className={`flex h-dvh w-full flex-col overflow-y-auto border-[#a8742a]/45 bg-[#fffaf2] p-0 shadow-2xl sm:max-w-[500px] ${isRTL ? "rtl" : "ltr"} [&>button]:right-5 [&>button]:top-5 [&>button]:rounded-none [&>button]:border [&>button]:border-[#a8742a]/40 [&>button]:p-2.5`}
      >
        <SheetHeader className="border-b border-[#a8742a]/35 px-5 py-5 pr-16 sm:px-7 sm:py-6">
          <SheetTitle className="flex items-end justify-between gap-4 text-left">
            <span>
              <span className="block font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#a36c23]">Votre sélection</span>
              <span className="mt-1 block font-poppins text-3xl font-extrabold uppercase tracking-[-0.05em] text-[#34231a]">{t.cart}</span>
            </span>
            <span className="font-poppins text-xs font-semibold text-[#745749]">
              {itemCount} {itemCount === 1 ? t.item : t.items}
            </span>
          </SheetTitle>
          <SheetDescription className="sr-only">{t.emptyDescription}</SheetDescription>
        </SheetHeader>

        {safeItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-7 text-center">
            <div className="grid h-20 w-20 place-items-center border border-[#a8742a]/40 text-[#a36c23]"><ShoppingBag className="h-8 w-8" /></div>
            <h3 className="mt-7 font-poppins text-2xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a]">{t.empty}</h3>
            <p className="mt-3 max-w-xs font-poppins text-sm leading-6 text-[#70574a]">{t.emptyDescription}</p>
            <button type="button" onClick={closeCart} className="mt-8 border-b border-[#34231a] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.12em]">{t.continueShopping}</button>
          </div>
        ) : (
          <>
            <div className="min-h-32 flex-1 divide-y divide-[#a8742a]/30 overflow-y-auto" role="list">
              {safeItems.map((item) => {
                const name = translate(item.name, "Produit");
                const category = translate(item.category, "");
                return (
                  <article key={item.id} role="listitem" className="grid grid-cols-[88px_1fr] gap-4 p-5 sm:grid-cols-[108px_1fr] sm:p-7">
                    <div className="relative aspect-square overflow-hidden border border-[#a8742a]/30 bg-[#efede9]">
                      <Image src={item.image || "/placeholder.svg"} alt={name} fill className="object-cover" sizes="108px" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-[#a36c23]">{category}</p>
                          <h3 className="mt-1 truncate font-poppins text-base font-bold text-[#34231a] sm:text-lg">{name}</h3>
                          <p className="mt-1 font-poppins text-xs text-[#755d50]">{formatPrice(item.price)} {SHIPPING_CONFIG.currency} / {item.unit === "kg" ? "kg" : "pièce"}</p>
                        </div>
                        <button type="button" onClick={() => removeItem(item.id)} aria-label={`${t.removeItem} ${name}`} className="grid h-9 w-9 shrink-0 place-items-center border border-[#a8742a]/35 text-[#7b4d24] hover:bg-[#34231a] hover:text-white"><Trash2 className="h-4 w-4" /></button>
                      </div>

                      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                        <div className="grid h-10 grid-cols-[38px_58px_38px] border border-[#a8742a]/40">
                          <button type="button" onClick={() => changeQuantity(item, "decrease")} aria-label={t.decreaseQuantity} className="grid place-items-center border-r border-[#a8742a]/30"><Minus className="h-3.5 w-3.5" /></button>
                          <span className="grid place-items-center font-poppins text-xs font-bold">{item.unit === "piece" ? Math.round(item.quantity) : item.quantity.toFixed(2)}{item.unit === "kg" ? " kg" : ""}</span>
                          <button type="button" onClick={() => changeQuantity(item, "increase")} disabled={item.quantity >= 10} aria-label={t.increaseQuantity} className="grid place-items-center border-l border-[#a8742a]/30 disabled:opacity-30"><Plus className="h-3.5 w-3.5" /></button>
                        </div>
                        <p className="font-poppins text-lg font-extrabold text-[#b47720]">{formatPrice(item.price * item.quantity)} {SHIPPING_CONFIG.currency}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="border-t border-[#a8742a]/40 bg-[#f7eedf] p-5 sm:p-7">
              <div className="space-y-2.5 font-poppins text-sm text-[#60483b]">
                {totalWeight > 0 && <div className="flex justify-between"><span>{t.totalWeight}</span><strong>{totalWeight.toFixed(2)} kg</strong></div>}
                {totalPieces > 0 && <div className="flex justify-between"><span>{t.totalPieces}</span><strong>{Math.round(totalPieces)}</strong></div>}
                <div className="flex justify-between border-t border-[#a8742a]/25 pt-3"><span>{t.subtotal}</span><strong>{formatPrice(subtotal)} {SHIPPING_CONFIG.currency}</strong></div>
                <div className="flex justify-between"><span>{t.shipping}</span><strong>{shipping === 0 ? t.free : `${formatPrice(shipping)} ${SHIPPING_CONFIG.currency}`}</strong></div>
                {remaining > 0 && <p className="border border-[#a8742a]/30 bg-[#fffaf2] px-3 py-2 text-center text-[11px] leading-5">{shippingMessage}</p>}
              </div>

              <div className="mt-4 flex items-end justify-between border-t border-[#a8742a]/35 pt-4">
                <span className="font-poppins text-xs font-bold uppercase tracking-[0.12em]">{t.total}</span>
                <strong className="font-poppins text-3xl font-extrabold text-[#34231a]">{formatPrice(total)} <span className="text-xs">{SHIPPING_CONFIG.currency}</span></strong>
              </div>

              <Link href="/checkout/whatsapp" onClick={closeCart} className="mt-4 flex min-h-12 items-center justify-center bg-emerald-800 px-3 text-center font-poppins text-sm font-semibold text-white hover:bg-emerald-900">
                {language === "ar" ? "الطلب عبر واتساب" : language === "en" ? "Order via WhatsApp" : "Commander sur WhatsApp"}
              </Link>
              <Link href="/checkout" onClick={closeCart} className="mt-2 flex min-h-14 w-full items-center justify-center gap-3 bg-[#34231a] px-5 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720]">
                <ShoppingBag className="h-4 w-4" />
                {t.checkout}
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
