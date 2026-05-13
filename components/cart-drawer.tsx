"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Plus, Minus, Trash2, ShoppingBag } from "lucide-react"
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

interface CartDrawerProps {
  language: Language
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
  currency: "MAD",
} as const

export function CartDrawer({ language }: CartDrawerProps) {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    getItemCount,
    getSubtotal,
    getWeightTotal,
    getPieceTotal,
  } = useCart()

  const t = translations[language]
  const isRTL = language === "ar"

  const safeItems: CartItem[] = Array.isArray(items) ? items : []
  const itemCount = getItemCount?.() || 0
  const subtotal = getSubtotal?.() || 0
  const totalWeight = getWeightTotal?.() || 0
  const totalPieces = getPieceTotal?.() || 0

  const shipping =
    subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold
      ? SHIPPING_CONFIG.fee
      : 0

  const total = subtotal + shipping

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat(
      language === "ar" ? "ar-MA" : language === "fr" ? "fr-FR" : "en-US",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    ).format(price)
  }

  const getSafeTranslatedValue = (
    value: string | Translatable | undefined,
    fallback: string
  ): string => {
    if (!value) return fallback

    if (typeof value === "object" && value !== null) {
      const translations = value as Translatable
      return translations[language] || translations.fr || translations.en || fallback
    }

    return value.toString()
  }

  const getSafeProductName = (item: CartItem): string =>
    getSafeTranslatedValue(item.name, "Product")

  const getSafeCategory = (item: CartItem): string =>
    getSafeTranslatedValue(item.category, "")

  const handleQuantityChange = (
    item: CartItem,
    direction: "increase" | "decrease"
  ) => {
    const isPiece = item.unit === "piece"
    const step = isPiece ? 1 : 0.1

    const currentQuantity = isPiece ? Math.round(item.quantity) : item.quantity

    const newQuantity =
      direction === "increase"
        ? currentQuantity + step
        : currentQuantity - step

    if (isPiece && newQuantity < 1) {
      removeItem(item.id)
      return
    }

    if (!isPiece && newQuantity < 0.05) {
      removeItem(item.id)
      return
    }

    updateQuantity(item.id, parseFloat(newQuantity.toFixed(2)))
  }

  const getItemCountText = () => {
    if (itemCount === 1) return `1 ${t.item}`
    return `${itemCount} ${t.items}`
  }

  const getFreeShippingMessage = () => {
    const remainingAmount = formatPrice(SHIPPING_CONFIG.freeThreshold - subtotal)

    return t.freeShippingThreshold
      .replace("{amount}", remainingAmount)
      .replace("{currency}", SHIPPING_CONFIG.currency)
  }

  return (
    <Sheet open={isOpen} onOpenChange={closeCart}>
      <SheetContent
        side={isRTL ? "left" : "right"}
        aria-label={t.cart}
        className={`
          flex h-[100dvh] w-full flex-col overflow-hidden border-[#cbad8c]/25
          bg-[#fbf7f1] p-0 shadow-2xl
          sm:max-w-[440px] md:max-w-[500px] lg:max-w-[540px]
          ${isRTL ? "rtl" : "ltr"}
        `}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 right-[-70px] h-56 w-56 rounded-full bg-[#cbad8c]/20 blur-3xl" />
          <div className="absolute bottom-24 left-[-90px] h-64 w-64 rounded-full bg-[#b89968]/15 blur-3xl" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(203,173,140,0.12),transparent_38%,rgba(184,153,104,0.08))]" />
        </div>

        <SheetHeader className="relative border-b border-[#cbad8c]/20 bg-white/80 px-4 py-4 shadow-sm backdrop-blur-xl sm:px-6 sm:py-5">
          <SheetTitle className="flex items-center justify-between gap-3">
            <span className="flex min-w-0 items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#cbad8c]/25 bg-gradient-to-br from-white to-[#f7efe4] shadow-sm sm:h-12 sm:w-12">
                <ShoppingCart
                  className="h-5 w-5 text-[#cbad8c] sm:h-6 sm:w-6"
                  aria-hidden="true"
                />
              </span>

              <span className="min-w-0">
                <span className="block truncate font-playfair text-xl font-semibold text-neutral-950 sm:text-2xl">
                  {t.cart}
                </span>

                <span className="mt-0.5 block font-poppins text-xs font-normal text-neutral-500 sm:text-sm">
                  {itemCount > 0 ? getItemCountText() : t.empty}
                </span>
              </span>
            </span>

            {itemCount > 0 && (
              <Badge
                className="shrink-0 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-3 py-1 font-poppins text-xs font-bold text-white shadow-md"
                aria-label={getItemCountText()}
              >
                {itemCount}
              </Badge>
            )}
          </SheetTitle>
        </SheetHeader>

        {safeItems.length === 0 ? (
          <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-10 text-center sm:px-8">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#cbad8c]/20 bg-white/75 shadow-sm backdrop-blur-xl sm:h-28 sm:w-28">
              <ShoppingCart
                className="h-11 w-11 text-[#cbad8c]/45 sm:h-12 sm:w-12"
                aria-hidden="true"
              />
            </div>

            <h3 className="font-playfair text-2xl font-semibold text-neutral-950 sm:text-3xl">
              {t.empty}
            </h3>

            <p className="mt-3 max-w-sm font-poppins text-sm leading-6 text-neutral-600 sm:text-base">
              {t.emptyDescription}
            </p>

            <Button
              onClick={closeCart}
              className="
                mt-8 h-12 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968]
                px-7 font-poppins text-sm font-semibold text-white shadow-lg
                transition-all duration-300 hover:scale-[1.02] hover:shadow-xl
                focus-visible:ring-2 focus-visible:ring-[#cbad8c] focus-visible:ring-offset-2
              "
            >
              <ShoppingBag className="mr-2 h-4 w-4" />
              {t.continueShopping}
            </Button>
          </div>
        ) : (
          <>
            <div
              className="
                relative flex-1 space-y-3 overflow-y-auto px-3 py-4
                scrollbar-thin scrollbar-track-transparent scrollbar-thumb-[#cbad8c]/35
                sm:space-y-4 sm:px-5 sm:py-5
              "
              aria-live="polite"
              aria-label={`${getItemCountText()} in cart`}
            >
              {safeItems.map((item) => {
                const productName = getSafeProductName(item)
                const category = getSafeCategory(item)

                return (
                  <div
                    key={item.id}
                    role="listitem"
                    className="
                      group relative overflow-hidden rounded-3xl border border-[#cbad8c]/18
                      bg-white/90 p-3 shadow-sm backdrop-blur-xl transition-all duration-300
                      hover:-translate-y-0.5 hover:border-[#cbad8c]/35 hover:shadow-lg
                      sm:p-4
                    "
                  >
                    <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#cbad8c]/45 to-transparent" />

                    <div className="flex gap-3 sm:gap-4">
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-[#cbad8c]/15 bg-[#f7efe4] shadow-sm sm:h-24 sm:w-24">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={productName}
                          fill
                          sizes="(max-width: 640px) 80px, 96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex min-w-0 items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="line-clamp-1 font-playfair text-base font-semibold text-neutral-950 sm:text-lg">
                              {productName}
                            </h4>

                            {category && (
                              <p className="mt-0.5 line-clamp-1 font-poppins text-xs text-neutral-500 sm:text-sm">
                                {category}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            className="
                              flex h-9 w-9 shrink-0 items-center justify-center rounded-full
                              border border-red-500/10 bg-red-50 text-red-500/70
                              transition-all duration-300 hover:scale-105 hover:border-red-500/25
                              hover:bg-red-500 hover:text-white
                              focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1
                            "
                            onClick={() => removeItem(item.id)}
                            aria-label={`${t.removeItem} ${productName}`}
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_auto] sm:items-end">
                          <div>
                            <p className="font-poppins text-xs text-neutral-500 sm:text-sm">
                              {formatPrice(item.price)} {SHIPPING_CONFIG.currency} /{" "}
                              {item.unit === "piece" ? t.perPiece : t.kg}
                            </p>

                            <div
                              className="
                                mt-2 inline-flex max-w-full items-center gap-1 rounded-full
                                border border-[#cbad8c]/20 bg-[#fbf7f1] p-1 shadow-inner
                              "
                              role="group"
                              aria-label={`${t.quantity} for ${productName}`}
                            >
                              <button
                                type="button"
                                className="
                                  flex h-8 w-8 items-center justify-center rounded-full
                                  text-neutral-600 transition-all duration-300 hover:bg-white
                                  hover:text-[#cbad8c] hover:shadow-sm
                                  focus:outline-none focus:ring-2 focus:ring-[#cbad8c] focus:ring-offset-1
                                "
                                onClick={() => handleQuantityChange(item, "decrease")}
                                aria-label={t.decreaseQuantity}
                              >
                                <Minus className="h-4 w-4" aria-hidden="true" />
                              </button>

                              <span
                                className="min-w-[58px] text-center font-poppins text-sm font-semibold text-neutral-900"
                                aria-live="polite"
                              >
                                {item.unit === "piece"
                                  ? Math.round(item.quantity)
                                  : item.quantity.toFixed(2)}
                                {item.unit === "kg" ? ` ${t.kg}` : ""}
                              </span>

                              <button
                                type="button"
                                className="
                                  flex h-8 w-8 items-center justify-center rounded-full
                                  text-neutral-600 transition-all duration-300 hover:bg-white
                                  hover:text-[#cbad8c] hover:shadow-sm
                                  disabled:cursor-not-allowed disabled:opacity-40
                                  focus:outline-none focus:ring-2 focus:ring-[#cbad8c] focus:ring-offset-1
                                "
                                onClick={() => handleQuantityChange(item, "increase")}
                                aria-label={t.increaseQuantity}
                                disabled={item.quantity >= 10}
                              >
                                <Plus className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <p className="font-poppins text-[11px] uppercase tracking-wide text-neutral-400">
                              {t.total}
                            </p>

                            <p className="font-poppins text-base font-bold text-[#b89968] sm:text-lg">
                              {formatPrice(item.price * item.quantity)}{" "}
                              {SHIPPING_CONFIG.currency}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div
              className="
                relative border-t border-[#cbad8c]/20 bg-white/85 px-4 py-4
                shadow-[0_-18px_45px_rgba(0,0,0,0.06)] backdrop-blur-xl
                sm:px-6 sm:py-5
              "
            >
              <div className="space-y-3 rounded-3xl border border-[#cbad8c]/18 bg-[#fbf7f1]/80 p-4 shadow-sm">
                {(totalWeight > 0 || totalPieces > 0) && (
                  <div className="space-y-2">
                    {totalWeight > 0 && (
                      <div className="flex items-center justify-between gap-3 font-poppins text-sm text-neutral-700">
                        <span>{t.totalWeight}</span>
                        <span className="font-semibold text-neutral-950">
                          {totalWeight.toFixed(2)} {t.kg}
                        </span>
                      </div>
                    )}

                    {totalPieces > 0 && (
                      <div className="flex items-center justify-between gap-3 font-poppins text-sm text-neutral-700">
                        <span>{t.totalPieces}</span>
                        <span className="font-semibold text-neutral-950">
                          {Math.round(totalPieces)}
                        </span>
                      </div>
                    )}

                    <Separator className="bg-[#cbad8c]/20" />
                  </div>
                )}

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3 font-poppins text-sm text-neutral-700 sm:text-base">
                    <span>{t.subtotal}</span>
                    <span className="font-semibold text-neutral-950">
                      {formatPrice(subtotal)} {SHIPPING_CONFIG.currency}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3 font-poppins text-sm text-neutral-700 sm:text-base">
                    <span>{t.shipping}</span>
                    <span className="font-semibold">
                      {shipping === 0 ? (
                        <span className="text-[#b89968]">{t.free}</span>
                      ) : (
                        `${formatPrice(shipping)} ${SHIPPING_CONFIG.currency}`
                      )}
                    </span>
                  </div>

                  {subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold && (
                    <div className="rounded-2xl border border-[#cbad8c]/20 bg-white/70 px-3 py-2 text-center">
                      <p className="font-poppins text-xs leading-5 text-neutral-600 sm:text-sm">
                        {getFreeShippingMessage()}
                      </p>
                    </div>
                  )}

                  <Separator className="my-3 bg-[#cbad8c]/20" />

                  <div className="flex items-center justify-between gap-3">
                    <span className="font-playfair text-xl font-bold text-neutral-950 sm:text-2xl">
                      {t.total}
                    </span>

                    <span className="font-poppins text-xl font-extrabold text-[#b89968] sm:text-2xl">
                      {formatPrice(total)} {SHIPPING_CONFIG.currency}
                    </span>
                  </div>
                </div>
              </div>

              <Link href="/checkout" onClick={closeCart} className="mt-4 block w-full">
                <Button
                  className="
                    h-13 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968]
                    px-5 py-6 font-poppins text-base font-bold text-white shadow-lg
                    transition-all duration-300 hover:scale-[1.01] hover:shadow-xl
                    focus-visible:ring-2 focus-visible:ring-[#cbad8c] focus-visible:ring-offset-2
                    sm:text-lg
                  "
                  aria-label={`${t.checkout} - ${formatPrice(total)} ${SHIPPING_CONFIG.currency}`}
                >
                  <ShoppingCart className="mr-2 h-5 w-5" />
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