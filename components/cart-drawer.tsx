"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Plus, Minus, Trash2 } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import Link from "next/link"
import Image from "next/image"

type Language = "en" | "fr" | "ar"

type Translatable = {
  [key in Language]?: string
}

export interface CartItem {
  id: string
  name: string | Translatable
  category?: string | Translatable
  image?: string
  price: number
  quantity: number
  unit: "kg" | "piece"
}

const translations = {
  en: {
    cart: "Shopping Cart",
    empty: "Your cart is empty",
    emptyDescription: "Add some delicious pastries to get started",
    continueShopping: "Continue Shopping",
    subtotal: "Subtotal",
    shipping: "Shipping",
    total: "Total",
    checkout: "Proceed to Checkout",
    remove: "Remove",
    quantity: "Quantity",
    free: "Free",
    decreaseQuantity: "Decrease quantity",
    increaseQuantity: "Increase quantity",
    removeItem: "Remove item",
    items: "items",
    item: "item",
    kg: "kg",
    piece: "piece(s)",
    perKg: "per kg",
    perPiece: "per piece",
    totalWeight: "Total Weight",
    totalPieces: "Total Pieces",
    freeShippingThreshold: "Add {amount} {currency} more for free shipping",
  },
  fr: {
    cart: "Panier",
    empty: "Votre panier est vide",
    emptyDescription: "Ajoutez de délicieuses pâtisseries pour commencer",
    continueShopping: "Continuer les Achats",
    subtotal: "Sous-total",
    shipping: "Livraison",
    total: "Total",
    checkout: "Procéder au Paiement",
    remove: "Supprimer",
    quantity: "Quantité",
    free: "Gratuit",
    decreaseQuantity: "Diminuer la quantité",
    increaseQuantity: "Augmenter la quantité",
    removeItem: "Supprimer l'article",
    items: "articles",
    item: "article",
    kg: "kg",
    piece: "pièce(s)",
    perKg: "par kg",
    perPiece: "la pièce",
    totalWeight: "Poids Total",
    totalPieces: "Total Pièces",
    freeShippingThreshold: "Ajoutez {amount} {currency} de plus pour la livraison gratuite",
  },
  ar: {
    cart: "سلة التسوق",
    empty: "سلتك فارغة",
    emptyDescription: "أضف بعض المعجنات اللذيذة للبدء",
    continueShopping: "متابعة التسوق",
    subtotal: "المجموع الفرعي",
    shipping: "الشحن",
    total: "المجموع",
    checkout: "المتابعة للدفع",
    remove: "إزالة",
    quantity: "الكمية",
    free: "مجاني",
    decreaseQuantity: "تقليل الكمية",
    increaseQuantity: "زيادة الكمية",
    removeItem: "إزالة العنصر",
    items: "عناصر",
    item: "عنصر",
    kg: "كجم",
    piece: "قطع",
    perKg: "للكجم",
    perPiece: "للقطعة",
    totalWeight: "الوزن الإجمالي",
    totalPieces: "مجموع القطع",
    freeShippingThreshold: "أضف {amount} {currency} أخرى للحصول على شحن مجاني",
  },
}

const SHIPPING_CONFIG = {
  fee: 30,
  freeThreshold: 500,
  currency: "MAD"
} as const

export function CartDrawer({ language }: CartDrawerProps) {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getItemCount, getSubtotal, getWeightTotal, getPieceTotal } = useCart()

  const t = translations[language]
  const isRTL = language === "ar"

  const safeItems: CartItem[] = Array.isArray(items) ? items : []
  const itemCount = getItemCount?.() || 0
  const subtotal = getSubtotal?.() || 0
  const totalWeight = getWeightTotal?.() || 0
  const totalPieces = getPieceTotal?.() || 0

  const shipping = subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold ? SHIPPING_CONFIG.fee : 0
  const total = subtotal + shipping

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(language === 'ar' ? 'ar-MA' : language === 'fr' ? 'fr-FR' : 'en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price)
  }

  const getSafeTranslatedValue = (value: string | Translatable | undefined, fallback: string): string => {
    if (!value) return fallback
    if (typeof value === 'object' && value !== null) {
      const translations = value as Translatable
      return translations[language] || translations.fr || translations.en || fallback
    }
    return value.toString()
  }

  const getSafeProductName = (item: CartItem): string => getSafeTranslatedValue(item.name, "Product")
  const getSafeCategory = (item: CartItem): string => getSafeTranslatedValue(item.category, "")

  // 👇 CORRECTION FINALE : Une logique de mise à jour plus robuste
  const handleQuantityChange = (item: CartItem, direction: 'increase' | 'decrease') => {
    const isPiece = item.unit === 'piece';
    const step = isPiece ? 1 : 0.1;

    // Pour les pièces, on s'assure de travailler avec des entiers en arrondissant d'abord.
    // Cela corrige les données incorrectes comme 0.5.
    const currentQuantity = isPiece ? Math.round(item.quantity) : item.quantity;

    let newQuantity = direction === 'increase'
      ? currentQuantity + step
      : currentQuantity - step;

    if (isPiece && newQuantity < 1) {
      removeItem(item.id);
      return;
    }
    if (!isPiece && newQuantity < 0.05) {
      removeItem(item.id);
      return;
    }

    updateQuantity(item.id, parseFloat(newQuantity.toFixed(2)));
  }


  const getItemCountText = () => {
    if (itemCount === 1) return `1 ${t.item}`
    return `${itemCount} ${t.items}`
  }

  const getFreeShippingMessage = () => {
    const remainingAmount = formatPrice(SHIPPING_CONFIG.freeThreshold - subtotal);
    return t.freeShippingThreshold
      .replace('{amount}', remainingAmount)
      .replace('{currency}', SHIPPING_CONFIG.currency);
  };

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent
        side={isRTL ? "left" : "right"}
        className={`w-full sm:max-w-lg bg-[#e6d7c3] ${isRTL ? "rtl" : "ltr"} flex flex-col`}
        aria-label={t.cart}
      >
        <SheetHeader className="px-6 pt-6 pb-4 border-b border-[#d4b05d]/20">
          <SheetTitle className="font-playfair text-2xl font-semibold text-[#d4b05d] flex items-center gap-3">
            <ShoppingCart className="h-6 w-6 text-[#d4b05d]" aria-hidden="true" />
            {t.cart}
            {itemCount > 0 && (
              <Badge
                className="bg-[#d4b05d] text-white ml-2"
                aria-label={getItemCountText()}
              >
                {itemCount}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        {safeItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center">
            <ShoppingCart className="h-20 w-20 text-[#d4b05d]/30 mb-6" aria-hidden="true" />
            <h3 className="font-playfair text-xl font-semibold text-black mb-2">{t.empty}</h3>
            <p className="text-black/70 mb-8 max-w-sm">{t.emptyDescription}</p>
            <Button
              onClick={closeCart}
              className="bg-[#d4b05d] hover:bg-[#d4b05d]/90 text-white font-medium transition-colors focus:ring-2 focus:ring-[#d4b05d] focus:ring-offset-2"
            >
              {t.continueShopping}
            </Button>
          </div>
        ) : (
          <>
            <div
              className="flex-1 overflow-y-auto px-4 py-6 space-y-4"
              aria-live="polite"
              aria-label={`${getItemCountText()} in cart`}
            >
              {safeItems.map((item) => {
                const productName = getSafeProductName(item)
                const category = getSafeCategory(item)

                return (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 bg-white rounded-lg shadow-sm border border-black/10"
                    role="listitem"
                  >
                    <div className="relative w-20 h-20 flex-shrink-0">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={productName}
                        fill
                        sizes="80px"
                        className="object-cover rounded-md"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="font-medium text-lg text-black line-clamp-1">{productName}</h4>
                      {category && (
                        <p className="text-sm text-black/60">{category}</p>
                      )}

                      <div className="flex justify-between items-center mt-2">
                        <div className="text-sm text-black/70">
                          {formatPrice(item.price)} / {item.unit === 'piece' ? t.perPiece : t.kg}
                        </div>
                        <div className="font-bold text-[#d4b05d]">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="flex items-center gap-2 border border-black/20 rounded-md px-2 py-1"
                            role="group"
                            aria-label={`${t.quantity} for ${productName}`}
                          >
                            <button
                              type="button"
                              className="p-1 text-black/60 hover:text-[#d4b05d] transition-colors focus:outline-none focus:ring-2 focus:ring-[#d4b05d] focus:ring-offset-1 rounded"
                              onClick={() => handleQuantityChange(item, 'decrease')}
                              aria-label={t.decreaseQuantity}
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </button>
                            <span
                              className="w-12 text-center text-sm font-medium"
                              aria-live="polite"
                            >
                              {/* On affiche un nombre entier pour les pièces */}
                              {item.unit === 'piece' ? Math.round(item.quantity) : item.quantity.toFixed(2)} {item.unit === 'kg' ? t.kg : ''}
                            </span>
                            <button
                              type="button"
                              className="p-1 text-black/60 hover:text-[#d4b05d] transition-colors focus:outline-none focus:ring-2 focus:ring-[#d4b05d] focus:ring-offset-1 rounded"
                              onClick={() => handleQuantityChange(item, 'increase')}
                              aria-label={t.increaseQuantity}
                              disabled={item.quantity >= 10}
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <button
                            type="button"
                            className="p-1 text-black/40 hover:text-red-500 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 rounded"
                            onClick={() => removeItem(item.id)}
                            aria-label={`${t.removeItem} ${productName}`}
                          >
                            <Trash2 className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="p-6 pt-4 border-t border-black/10 bg-[#e6d7c3] space-y-4">
              {totalWeight > 0 && (
                <div className="flex justify-between text-sm text-black">
                  <span>{t.totalWeight}:</span>
                  <span className="font-medium">{totalWeight.toFixed(2)} {t.kg}</span>
                </div>
              )}
              {totalPieces > 0 && (
                <div className="flex justify-between text-sm text-black">
                  <span>{t.totalPieces}:</span>
                  {/* On affiche un nombre entier pour le total des pièces */}
                  <span className="font-medium">{Math.round(totalPieces)}</span>
                </div>
              )}
              {(totalWeight > 0 || totalPieces > 0) && <Separator className="my-1 bg-black/10" />}

              <div className="space-y-3">
                <div className="flex justify-between text-lg font-medium text-black">
                  <span>{t.subtotal}</span>
                  <span>{formatPrice(subtotal)} {SHIPPING_CONFIG.currency}</span>
                </div>
                <div className="flex justify-between text-lg text-black/70">
                  <span>{t.shipping}</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-[#d4b05d]">{t.free}</span>
                    ) : (
                      `${formatPrice(shipping)} ${SHIPPING_CONFIG.currency}`
                    )}
                  </span>
                </div>
                {subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold && (
                  <p className="text-sm text-black/60 text-center">
                    {getFreeShippingMessage()}
                  </p>
                )}
                <Separator className="my-3 bg-black/10" />
                <div className="flex justify-between text-xl font-bold">
                  <span className="text-black">{t.total}</span>
                  <span className="text-[#d4b05d]">
                    {formatPrice(total)} {SHIPPING_CONFIG.currency}
                  </span>
                </div>
              </div>

              <Link href="/checkout" onClick={closeCart} className="block w-full">
                <Button
                  className="w-full bg-[#d4b05d] hover:bg-[#b89943] text-white py-6 text-lg font-semibold rounded-lg transition-colors focus:ring-2 focus:ring-[#d4b05d] focus:ring-offset-2"
                  aria-label={`${t.checkout} - ${formatPrice(total)} ${SHIPPING_CONFIG.currency}`}
                >
                  {t.checkout}
                </Button>
              </Link>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}

