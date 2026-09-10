"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import {
  Truck,
  MapPin,
  Phone,
  Mail,
  User,
  ShieldCheck,
  ShoppingBag,
  ArrowRight,
  Package,
  CreditCard,
} from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { SHIPPING_CONFIG } from "@/data/business"

type Translatable = { fr?: string; en?: string; ar?: string }

export interface CartItem {
  id: string
  name: string | Translatable
  image?: string
  price: number
  quantity: number
  unit: "kg" | "piece"
}

interface OrderData {
  id: string
  items: CartItem[]
  shippingAddress: {
    firstName: string
    lastName: string
    email: string
    phone: string
    address: string
    city: string
    postalCode: string
    notes?: string
    country: string
  }
  subtotal: number
  shipping: number
  total: number
  paymentMethod: "cod"
  status: "pending"
  createdAt: Date
}

interface CheckoutFormProps {
  onOrderComplete: (orderData: OrderData) => void
}

const formSchema = z.object({
  firstName: z.string().min(1, "Ce champ est requis"),
  lastName: z.string().min(1, "Ce champ est requis"),
  email: z.string().email("Email invalide"),
  phone: z
    .string()
    .regex(/^0[5-7]\d{8}$/, "Format: 0612345678"),
  address: z.string().min(5, "Adresse trop courte"),
  city: z.string().min(1, "Ville requise"),
  postalCode: z.string().min(1, "Code postal requis"),
  notes: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof formSchema>

export function CheckoutForm({ onOrderComplete }: CheckoutFormProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { items, getSubtotal, clearCart } = useCart()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",
      notes: "",
    },
  })

  const subtotal = getSubtotal()
  const shipping = subtotal >= SHIPPING_CONFIG.freeThreshold ? 0 : SHIPPING_CONFIG.fee
  const total = subtotal + shipping

  const getSafeProductName = (item: CartItem): string => {
    if (typeof item.name === "object") {
      return item.name.fr || item.name.en || item.name.ar || "Produit"
    }
    return item.name || "Produit"
  }

  const onSubmit = async (data: CheckoutFormData) => {
    if (items.length === 0) {
      alert("Votre panier est vide.")
      return
    }

    setIsProcessing(true)

    try {
      const orderId = `ORD-${Date.now()}`

      const orderData: OrderData = {
        id: orderId,
        items: [...items],
        shippingAddress: {
          ...data,
          country: "Morocco",
        },
        subtotal,
        shipping,
        total,
        paymentMethod: "cod",
        status: "pending",
        createdAt: new Date(),
      }

      const res = await fetch("/api/checkout-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderId,
          customer: data,
          items,
          subtotal,
          shipping,
          total,
          paymentMethod: "cod",
        }),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result?.error || "Erreur lors du traitement de la commande")
      }

      if (result?.whatsappUrl) {
        window.open(result.whatsappUrl, "_blank")
      }

      onOrderComplete(orderData)
      clearCart()
    } catch (error) {
      console.error("Checkout error:", error)
      alert("Erreur lors de la commande. Veuillez réessayer.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 xl:gap-10"
    >
      {/* LEFT COLUMN - Shipping Information */}
      <div className="lg:col-span-7 space-y-4 sm:space-y-6">
        {/* Shipping Address Card */}
        <Card className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm">
          <CardHeader className="border-b border-[#cbad8c]/10 bg-gradient-to-r from-[#cbad8c]/5 to-transparent p-4 sm:p-5 lg:p-6">
            <CardTitle className="flex items-center gap-2 sm:gap-3 font-playfair text-lg sm:text-xl lg:text-2xl text-neutral-900">
              <div className="flex h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-[#cbad8c]/10 shrink-0">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-[#cbad8c]" />
              </div>
              <span className="truncate">Adresse de livraison</span>
            </CardTitle>
          </CardHeader>

          <CardContent className="p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-5 lg:space-y-6">
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Prénom <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-[#cbad8c]/50 pointer-events-none" />
                  <Input
                    {...register("firstName")}
                    className="rounded-full border-[#cbad8c]/20 bg-white pl-9 sm:pl-10 pr-3 sm:pr-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                    placeholder="Prénom"
                  />
                </div>
                {errors.firstName && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Nom <span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("lastName")}
                  className="rounded-full border-[#cbad8c]/20 bg-white px-3 sm:px-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                  placeholder="Nom de famille"
                />
                {errors.lastName && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Téléphone <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-[#cbad8c]/50 pointer-events-none" />
                  <Input
                    {...register("phone")}
                    className="rounded-full border-[#cbad8c]/20 bg-white pl-9 sm:pl-10 pr-3 sm:pr-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                    placeholder="0612345678"
                    type="tel"
                    inputMode="tel"
                  />
                </div>
                {errors.phone && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Email <span className="text-red-500">*</span>
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 -translate-y-1/2 text-[#cbad8c]/50 pointer-events-none" />
                  <Input
                    {...register("email")}
                    type="email"
                    inputMode="email"
                    className="rounded-full border-[#cbad8c]/20 bg-white pl-9 sm:pl-10 pr-3 sm:pr-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                    placeholder="votre@email.com"
                  />
                </div>
                {errors.email && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                Adresse complète <span className="text-red-500">*</span>
              </Label>
              <Input
                {...register("address")}
                className="rounded-full border-[#cbad8c]/20 bg-white px-3 sm:px-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                placeholder="N°, Rue, Quartier..."
              />
              {errors.address && (
                <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                  {errors.address.message}
                </p>
              )}
            </div>

            {/* City & Postal Code */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Ville <span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("city")}
                  className="rounded-full border-[#cbad8c]/20 bg-white px-3 sm:px-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                  placeholder="Ville"
                />
                {errors.city && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.city.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                  Code Postal <span className="text-red-500">*</span>
                </Label>
                <Input
                  {...register("postalCode")}
                  className="rounded-full border-[#cbad8c]/20 bg-white px-3 sm:px-4 font-poppins text-sm focus-visible:ring-[#cbad8c] h-10 sm:h-11 lg:h-12 w-full"
                  placeholder="Code Postal"
                  inputMode="numeric"
                />
                {errors.postalCode && (
                  <p className="font-poppins text-[10px] sm:text-xs text-red-500 ml-3">
                    {errors.postalCode.message}
                  </p>
                )}
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label className="font-poppins text-xs sm:text-sm font-semibold text-[#8b7355]">
                Notes de livraison (Optionnel)
              </Label>
              <Textarea
                {...register("notes")}
                className="rounded-xl sm:rounded-2xl border-[#cbad8c]/20 bg-white px-3 sm:px-4 py-2.5 sm:py-3 font-poppins text-sm focus-visible:ring-[#cbad8c] min-h-[80px] sm:min-h-[100px] resize-none w-full"
                placeholder="Instructions spéciales pour la livraison..."
              />
            </div>
          </CardContent>
        </Card>

        {/* Payment Method Card */}
        <Card className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm">
          <CardContent className="p-4 sm:p-5 lg:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 rounded-xl sm:rounded-2xl border-2 border-[#cbad8c]/30 bg-[#cbad8c]/5 p-4 sm:p-5">
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] shadow-md">
                <CreditCard className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-poppins font-bold text-neutral-900 text-sm sm:text-base mb-1">
                  Paiement à la Livraison
                </h4>
                <p className="font-poppins text-xs sm:text-sm text-neutral-600">
                  Payez en espèces ou par carte lors de la réception
                </p>
              </div>
              <Badge className="rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] px-3 sm:px-4 py-1 sm:py-1.5 font-poppins text-[10px] sm:text-xs text-white hover:opacity-90 whitespace-nowrap self-start sm:self-center">
                Sélectionné
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* RIGHT COLUMN - Order Summary */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-24 space-y-4 sm:space-y-6">
          <Card className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#cbad8c]/20 bg-gradient-to-br from-[#8b7355] to-[#6d5a42] text-white shadow-lg">
            <CardHeader className="border-b border-white/10 p-4 sm:p-5 lg:p-6">
              <CardTitle className="flex items-center gap-2 sm:gap-3 font-playfair text-lg sm:text-xl lg:text-2xl">
                <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6 shrink-0" />
                <span className="truncate">Résumé</span>
              </CardTitle>
            </CardHeader>

            <CardContent className="p-4 sm:p-5 lg:p-6 space-y-4 sm:space-y-5 lg:space-y-6">
              {/* Items List */}
              <div className="space-y-3 sm:space-y-4 max-h-[250px] sm:max-h-[300px] lg:max-h-[350px] overflow-y-auto pr-1 sm:pr-2 scrollbar-thin scrollbar-thumb-[#cbad8c]/30 scrollbar-track-transparent">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2.5 sm:gap-3 lg:gap-4 group">
                    <div className="relative h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 flex-shrink-0 overflow-hidden rounded-xl sm:rounded-2xl border border-white/10">
                      <Image
                        src={item.image || "/placeholder.svg"}
                        alt={getSafeProductName(item)}
                        fill
                        sizes="(max-width: 640px) 48px, (max-width: 1024px) 56px, 64px"
                        className="object-cover transition-transform group-hover:scale-110"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h4 className="font-poppins text-xs sm:text-sm font-semibold truncate">
                        {getSafeProductName(item)}
                      </h4>
                      <p className="font-poppins text-[10px] sm:text-xs text-white/60">
                        {item.quantity} {item.unit === "piece" ? "pc" : "kg"} × {item.price} MAD
                      </p>
                    </div>

                    <span className="font-poppins font-bold text-[#cbad8c] text-xs sm:text-sm whitespace-nowrap">
                      {(item.price * item.quantity).toFixed(0)} MAD
                    </span>
                  </div>
                ))}
              </div>

              <Separator className="bg-white/10" />

              {/* Price Breakdown */}
              <div className="space-y-2.5 sm:space-y-3">
                <div className="flex justify-between font-poppins text-xs sm:text-sm">
                  <span className="text-white/70">Sous-total</span>
                  <span className="font-semibold">{subtotal.toFixed(0)} MAD</span>
                </div>

                <div className="flex justify-between font-poppins text-xs sm:text-sm">
                  <span className="text-white/70">Livraison</span>
                  <span className={shipping === 0 ? "font-bold text-emerald-400" : "font-semibold"}>
                    {shipping === 0 ? "Gratuit ✨" : `${shipping} MAD`}
                  </span>
                </div>

                {subtotal < SHIPPING_CONFIG.freeThreshold && (
                  <p className="font-poppins text-[10px] sm:text-xs text-[#cbad8c] bg-[#cbad8c]/10 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-center">
                    +{(SHIPPING_CONFIG.freeThreshold - subtotal).toFixed(0)} MAD pour livraison gratuite
                  </p>
                )}

                <Separator className="bg-white/10" />

                <div className="flex justify-between items-center pt-1 sm:pt-2">
                  <span className="font-playfair text-base sm:text-lg font-semibold">Total</span>
                  <span className="font-playfair text-2xl sm:text-3xl font-bold text-[#cbad8c]">
                    {total.toFixed(0)} MAD
                  </span>
                </div>
              </div>

              {/* Security Notice */}
              <div className="flex gap-2.5 sm:gap-3 items-start rounded-xl sm:rounded-2xl border border-white/10 bg-white/5 p-3 sm:p-4">
                <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-[#cbad8c] shrink-0 mt-0.5" />
                <p className="font-poppins text-[10px] sm:text-xs leading-relaxed text-white/80">
                  Confirmation via WhatsApp après validation. Vos données sont sécurisées.
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isProcessing || items.length === 0}
                className="w-full h-12 sm:h-13 lg:h-14 rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins text-sm sm:text-base font-bold text-white shadow-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all group touch-manipulation"
              >
                {isProcessing ? (
                  <>
                    <div className="h-4 w-4 sm:h-5 sm:w-5 mr-2 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    <span className="truncate">Traitement...</span>
                  </>
                ) : (
                  <>
                    <Package className="mr-2 h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                    <span className="truncate">Confirmer la commande</span>
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:translate-x-1 shrink-0" />
                  </>
                )}
              </Button>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-1 sm:pt-2">
                <div className="flex items-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl bg-white/5 p-2 sm:p-3 border border-white/10">
                  <Truck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#cbad8c] shrink-0" />
                  <span className="font-poppins text-[10px] sm:text-xs font-semibold truncate">24-48h</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl bg-white/5 p-2 sm:p-3 border border-white/10">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#cbad8c] shrink-0" />
                  <span className="font-poppins text-[10px] sm:text-xs font-semibold truncate">Sécurisé</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  )
}
