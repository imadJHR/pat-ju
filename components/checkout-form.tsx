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
} from "lucide-react"
import { useCart } from "@/hooks/use-cart"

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
  const shipping = subtotal >= 500 ? 0 : 30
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
    <div className="w-full bg-gradient-to-b from-[#fffaf3] via-white to-[#fff4e6] py-6 sm:py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="font-great-vibes text-4xl sm:text-5xl md:text-6xl text-amber-500 mb-2">
            Finaliser ma commande
          </h1>
          <p className="font-playfair text-sm sm:text-lg text-amber-900/60 px-4">
            Une dernière étape avant de savourer nos délices
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
        >
          {/* LEFT */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <Card className="border-amber-100 bg-white/80 backdrop-blur shadow-xl rounded-[24px] sm:rounded-[32px] overflow-hidden">
              <CardHeader className="bg-amber-50/50 border-b border-amber-100 p-5 sm:p-6">
                <CardTitle className="flex items-center gap-3 text-amber-700 font-playfair text-xl sm:text-2xl">
                  <MapPin className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500" />
                  Adresse de livraison
                </CardTitle>
              </CardHeader>

              <CardContent className="p-5 sm:p-8 space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Prénom
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 h-4 w-4 text-amber-400" />
                      <Input
                        {...register("firstName")}
                        className="pl-10 rounded-xl border-amber-100 focus:ring-amber-500 h-11"
                        placeholder="Prénom"
                      />
                    </div>
                    {errors.firstName && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Nom
                    </Label>
                    <Input
                      {...register("lastName")}
                      className="rounded-xl border-amber-100 h-11"
                      placeholder="Nom"
                    />
                    {errors.lastName && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Téléphone (WhatsApp)
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-amber-400" />
                      <Input
                        {...register("phone")}
                        className="pl-10 rounded-xl border-amber-100 focus:ring-amber-500 h-11"
                        placeholder="06XXXXXXXX"
                      />
                    </div>
                    {errors.phone && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Email
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-amber-400" />
                      <Input
                        {...register("email")}
                        type="email"
                        className="pl-10 rounded-xl border-amber-100 h-11"
                        placeholder="Email"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                    Adresse complète
                  </Label>
                  <Input
                    {...register("address")}
                    className="rounded-xl border-amber-100 h-11"
                    placeholder="N°, Rue, Quartier..."
                  />
                  {errors.address && (
                    <p className="text-[10px] sm:text-xs text-red-500">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Ville
                    </Label>
                    <Input
                      {...register("city")}
                      className="rounded-xl border-amber-100 h-11"
                      placeholder="Ville"
                    />
                    {errors.city && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.city.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                      Code Postal
                    </Label>
                    <Input
                      {...register("postalCode")}
                      className="rounded-xl border-amber-100 h-11"
                      placeholder="Code Postal"
                    />
                    {errors.postalCode && (
                      <p className="text-[10px] sm:text-xs text-red-500">
                        {errors.postalCode.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-amber-900/70 text-xs sm:text-sm font-semibold ml-1">
                    Notes (Optionnel)
                  </Label>
                  <Textarea
                    {...register("notes")}
                    className="rounded-2xl border-amber-100 min-h-[100px] resize-none"
                    placeholder="Précisez un détail pour la livraison..."
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border-amber-100 bg-white/80 shadow-lg rounded-[24px] sm:rounded-[28px] overflow-hidden">
              <CardContent className="p-5 sm:p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 border-2 border-amber-500 bg-amber-50/50 rounded-2xl">
                  <div className="bg-amber-500 p-2 sm:p-3 rounded-xl text-white">
                    <Truck className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-amber-950 text-sm sm:text-base">
                      Paiement à la Livraison (COD)
                    </h4>
                    <p className="text-[10px] sm:text-sm text-amber-800/70">
                      Payez en espèces dès réception.
                    </p>
                  </div>
                  <Badge className="bg-amber-500 text-white hover:bg-amber-500 px-3 py-1 text-[10px] sm:text-xs">
                    Sélectionné
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-5 mt-4 lg:mt-0">
            <div className="lg:sticky lg:top-24 space-y-6">
              <Card className="border-amber-100 bg-amber-900 text-amber-50 rounded-[24px] sm:rounded-[32px] shadow-2xl overflow-hidden">
                <CardHeader className="border-b border-white/10 p-5 sm:p-6">
                  <CardTitle className="font-playfair text-xl sm:text-2xl flex items-center gap-2">
                    <ShoppingBag className="h-5 w-5 sm:h-6 sm:w-6" />
                    Résumé de la commande
                  </CardTitle>
                </CardHeader>

                <CardContent className="p-5 sm:p-6 space-y-6">
                  <div className="space-y-4 max-h-[300px] sm:max-h-[350px] overflow-y-auto pr-2 custom-scrollbar">
                    {items.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 sm:gap-4 group">
                        <div className="relative h-14 w-14 sm:h-16 sm:w-16 flex-shrink-0 rounded-xl sm:rounded-2xl overflow-hidden border border-white/10">
                          <Image
                            src={item.image || "/placeholder.svg"}
                            alt={getSafeProductName(item)}
                            fill
                            className="object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold truncate">
                            {getSafeProductName(item)}
                          </h4>
                          <p className="text-[10px] sm:text-xs text-amber-200/60">
                            {item.quantity} {item.unit === "piece" ? "pcs" : "kg"} × {item.price} MAD
                          </p>
                        </div>

                        <span className="font-bold text-amber-400 text-xs sm:text-sm">
                          {(item.price * item.quantity).toFixed(0)} MAD
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator className="bg-white/10" />

                  <div className="space-y-3">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-amber-200/70 italic">Sous-total</span>
                      <span className="font-semibold">{subtotal.toFixed(0)} MAD</span>
                    </div>

                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-amber-200/70 italic">Livraison</span>
                      <span className={shipping === 0 ? "text-emerald-400 font-bold" : "font-semibold"}>
                        {shipping === 0 ? "Gratuit" : `${shipping} MAD`}
                      </span>
                    </div>

                    <Separator className="bg-white/10" />

                    <div className="flex justify-between items-center pt-2">
                      <span className="text-base sm:text-lg font-bold">Total</span>
                      <span className="text-2xl sm:text-3xl font-playfair font-bold text-amber-400">
                        {total.toFixed(0)} MAD
                      </span>
                    </div>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-3 sm:p-4 flex gap-3 items-start">
                    <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5 text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-[10px] sm:text-[11px] leading-relaxed text-amber-100/80 italic">
                      Confirmation finale via WhatsApp après la validation.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isProcessing || items.length === 0}
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 sm:h-16 rounded-[16px] sm:rounded-[20px] shadow-lg text-base sm:text-lg font-bold group"
                  >
                    {isProcessing ? "Traitement..." : "Confirmer"}
                    <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}