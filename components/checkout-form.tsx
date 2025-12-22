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
import { CreditCard, Truck, MapPin, Phone, Mail, User } from "lucide-react"
import { useCart } from "@/hooks/use-cart"

type Translatable = {
  fr?: string
  en?: string
  ar?: string
}

export interface CartItem {
  id: string
  name: string | Translatable
  image?: string
  price: number
  quantity: number
  unit: "kg" | "piece"
}

export interface ShippingAddress {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
  country: string
  notes?: string
}

interface CheckoutFormProps {
  onOrderComplete: (orderData: OrderData) => void
}

interface OrderData {
  id: string
  items: CartItem[]
  shippingAddress: ShippingAddress
  subtotal: number
  shipping: number
  total: number
  paymentMethod: "cod"
  status: "pending"
  createdAt: Date
}

const WHATSAPP_PHONE = "+212666890902"

const WHATSAPP_MESSAGE_TEMPLATE = `🛒 NOUVELLE COMMANDE 🛒

📋 **DÉTAILS DE LA COMMANDE**
----------------------------------------
ID Commande: {orderId}
Date: {orderDate}
Statut: En attente

👤 **INFORMATIONS CLIENT**
----------------------------------------
Nom: {firstName} {lastName}
Email: {email}
Téléphone: {phone}
Adresse: {address}
Ville: {city}
Code Postal: {postalCode}
Pays: Maroc
Notes: {notes}

📦 **PRODUITS COMMANDÉS**
----------------------------------------
{products}

💰 **RÉSUMÉ DU PAIEMENT**
----------------------------------------
Sous-total: {subtotal} MAD
Livraison: {shipping} MAD
Total: {total} MAD

Méthode de paiement: Paiement à la livraison

📍 **LIVRAISON**
----------------------------------------
Adresse de livraison: {address}, {city} {postalCode}

_Commande créée le {orderDate}_`

const formSchema = z.object({
  firstName: z.string().min(1, "Ce champ est requis"),
  lastName: z.string().min(1, "Ce champ est requis"),
  email: z.string().email("Veuillez entrer une adresse email valide"),
  phone: z.string()
    .regex(/^0[5-7]\d{8}$/, "Le numéro doit être un format marocain valide (ex: 0612345678)"),
  address: z.string().min(1, "Ce champ est requis"),
  city: z.string().min(1, "Ce champ est requis"),
  postalCode: z.string().min(1, "Ce champ est requis"),
  notes: z.string().optional(),
})

type CheckoutFormData = z.infer<typeof formSchema>

const SHIPPING_CONFIG = {
  fee: 30,
  freeThreshold: 500,
  currency: "MAD"
} as const

export function CheckoutForm({ onOrderComplete }: CheckoutFormProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const { items, getSubtotal, clearCart } = useCart()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(formSchema),
  })

  const subtotal = getSubtotal()
  const shipping = subtotal > 0 && subtotal < SHIPPING_CONFIG.freeThreshold ? SHIPPING_CONFIG.fee : 0
  const total = subtotal + shipping

  const getSafeProductName = (item: CartItem): string => {
    if (!item.name) return "Produit"
    if (typeof item.name === 'object' && item.name !== null) {
      const nameTranslations = item.name as Translatable
      return nameTranslations.fr || nameTranslations.en || "Produit"
    }
    return item.name.toString()
  }

  const formatProductsMessage = (items: CartItem[]): string => {
    if (!items || items.length === 0) {
      return "Aucun produit dans la commande"
    }

    return items.map(item => {
      const productName = getSafeProductName(item)
      const quantityText = item.unit === 'piece'
        ? `${Math.round(item.quantity)} pièce(s)`
        : `${item.quantity.toFixed(2)} kg`
      
      const itemTotal = (item.price * item.quantity).toFixed(2)
      return `• ${productName} - ${quantityText} × ${item.price.toFixed(2)} MAD = ${itemTotal} MAD`
    }).join('\n')
  }

  const sendOrderToWhatsApp = (orderData: OrderData, formData: CheckoutFormData) => {
    try {
      const productsText = formatProductsMessage(items)
      const orderDate = new Date().toLocaleString('fr-FR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })

      const shippingText = shipping === 0 ? "Gratuite" : `${shipping.toFixed(2)} MAD`

      const message = WHATSAPP_MESSAGE_TEMPLATE
        .replace(/{orderId}/g, orderData.id)
        .replace(/{orderDate}/g, orderDate)
        .replace(/{products}/g, productsText)
        .replace(/{firstName}/g, formData.firstName)
        .replace(/{lastName}/g, formData.lastName)
        .replace(/{email}/g, formData.email)
        .replace(/{phone}/g, formData.phone)
        .replace(/{address}/g, formData.address)
        .replace(/{city}/g, formData.city)
        .replace(/{postalCode}/g, formData.postalCode)
        .replace(/{notes}/g, formData.notes || 'Aucune note')
        .replace(/{subtotal}/g, subtotal.toFixed(2))
        .replace(/{shipping}/g, shippingText)
        .replace(/{total}/g, total.toFixed(2))

      const encodedMessage = encodeURIComponent(message)
      const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodedMessage}`
      
      // Ouvrir WhatsApp dans un nouvel onglet
      window.open(whatsappUrl, '_blank')
      
    } catch (error) {
      console.error("Erreur lors de l'envoi vers WhatsApp:", error)
      // Fallback: ouvrir WhatsApp sans message pré-rempli
      const fallbackUrl = `https://wa.me/${WHATSAPP_PHONE}`
      window.open(fallbackUrl, '_blank')
    }
  }

  const onSubmit = async (data: CheckoutFormData) => {
    if (!items || items.length === 0) {
      alert("Votre panier est vide. Veuillez ajouter des produits avant de passer commande.")
      return
    }

    setIsProcessing(true)

    try {
      // Simuler un traitement
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const orderData: OrderData = {
        id: `ORD-${Date.now()}`,
        items: [...items], // Copie des items
        shippingAddress: { 
          ...data, 
          country: "Morocco" 
        },
        subtotal,
        shipping,
        total,
        paymentMethod: "cod",
        status: "pending",
        createdAt: new Date(),
      }

      // Envoyer vers WhatsApp
      const res = await fetch("/api/checkout-order", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    orderId: orderData.id,
    customer: data,
    items: items.map(item => ({
      name: getSafeProductName(item),
      quantity: item.quantity,
      price: item.price,
    })),
    subtotal,
    shipping,
    total,
  }),
})

const result = await res.json()

if (result.whatsappUrl) {
  window.open(result.whatsappUrl, "_blank")
}

      
      // Notifier le parent
      onOrderComplete(orderData)
      
      // Vider le panier
      clearCart()

    } catch (error) {
      console.error("Erreur lors du traitement de la commande:", error)
      alert("Une erreur est survenue lors du traitement de votre commande. Veuillez réessayer.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#f9f7f3] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-great-vibes text-3xl md:text-4xl text-[#d4b05d] mb-10 text-center">
          Commande
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-8">
            <Card className="bg-[#e6d7c3] border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-[#d4b05d] font-playfair text-xl">
                  <MapPin className="h-6 w-6" />
                  Informations de Livraison
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-black flex items-center gap-2">
                        <User className="h-4 w-4 text-[#d4b05d]" />
                        Prénom
                      </Label>
                      <Input 
                        id="firstName" 
                        {...register("firstName")} 
                        className={`bg-white border-black/20 ${errors.firstName ? "border-red-500" : ""}`} 
                      />
                      {errors.firstName && <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-black">Nom</Label>
                      <Input 
                        id="lastName" 
                        {...register("lastName")} 
                        className={`bg-white border-black/20 ${errors.lastName ? "border-red-500" : ""}`} 
                      />
                      {errors.lastName && <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-black flex items-center gap-2">
                        <Mail className="h-4 w-4 text-[#d4b05d]" /> 
                        Adresse Email
                      </Label>
                      <Input 
                        id="email" 
                        type="email" 
                        {...register("email")} 
                        className={`bg-white border-black/20 ${errors.email ? "border-red-500" : ""}`} 
                      />
                      {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-black flex items-center gap-2">
                        <Phone className="h-4 w-4 text-[#d4b05d]" /> 
                        Numéro de Téléphone
                      </Label>
                      <Input 
                        id="phone" 
                        type="tel" 
                        placeholder="0612345678"
                        {...register("phone")} 
                        className={`bg-white border-black/20 ${errors.phone ? "border-red-500" : ""}`} 
                      />
                      {errors.phone && <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-black">Adresse</Label>
                    <Input 
                      id="address" 
                      {...register("address")} 
                      className={`bg-white border-black/20 ${errors.address ? "border-red-500" : ""}`} 
                    />
                    {errors.address && <p className="text-sm text-red-500 mt-1">{errors.address.message}</p>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="city" className="text-black">Ville</Label>
                      <Input 
                        id="city" 
                        {...register("city")} 
                        className={`bg-white border-black/20 ${errors.city ? "border-red-500" : ""}`} 
                      />
                      {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city.message}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="postalCode" className="text-black">Code Postal</Label>
                      <Input 
                        id="postalCode" 
                        {...register("postalCode")} 
                        className={`bg-white border-black/20 ${errors.postalCode ? "border-red-500" : ""}`} 
                      />
                      {errors.postalCode && <p className="text-sm text-red-500 mt-1">{errors.postalCode.message}</p>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes" className="text-black">Notes de Commande (Optionnel)</Label>
                    <Textarea 
                      id="notes" 
                      {...register("notes")} 
                      placeholder="Instructions spéciales pour votre commande..." 
                      className="bg-white border-black/20 min-h-[100px]" 
                    />
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-[#e6d7c3] border-none shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-[#d4b05d] font-playfair text-xl">
                  <CreditCard className="h-6 w-6" />
                  Mode de Paiement
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 p-4 border border-[#d4b05d] rounded-lg bg-white">
                  <Truck className="h-8 w-8 text-[#d4b05d]" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-[#d4b05d]">Paiement à la Livraison</h4>
                    <p className="text-black/70">Payez à la réception de votre commande</p>
                  </div>
                  <Badge className="bg-[#d4b05d] text-white">Sélectionné</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:sticky lg:top-24 h-fit">
            <Card className="bg-[#e6d7c3] border-none shadow-sm">
              <CardHeader>
                <CardTitle className="text-[#d4b05d] font-playfair text-xl">
                  Résumé de la Commande
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2">
                  {items && items.length > 0 ? (
                    items.map((item) => {
                      const productName = getSafeProductName(item)
                      return (
                        <div key={item.id} className="flex items-start gap-4 p-3 bg-white rounded-lg">
                          <div className="w-14 h-14 relative flex-shrink-0">
                            <Image 
                              src={item.image || "/placeholder.svg"} 
                              alt={productName} 
                              fill 
                              className="object-cover rounded-md" 
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-black line-clamp-1">{productName}</h4>
                            <p className="text-xs text-black/60">
                              {item.unit === 'piece' 
                                ? `${Math.round(item.quantity)} pièce(s)` 
                                : `${item.quantity.toFixed(2)} kg`
                              } × {item.price.toFixed(2)} MAD
                            </p>
                          </div>
                          <span className="text-sm font-semibold text-[#d4b05d]">
                            {(item.price * item.quantity).toFixed(2)} MAD
                          </span>
                        </div>
                      )
                    })
                  ) : (
                    <p className="text-center text-black/60 py-4">Votre panier est vide</p>
                  )}
                </div>

                <Separator className="bg-black/20" />
                <div className="space-y-3">
                  <div className="flex justify-between text-black">
                    <span>Sous-total</span>
                    <span className="font-medium">{subtotal.toFixed(2)} MAD</span>
                  </div>
                  <div className="flex justify-between text-black">
                    <span>Livraison</span>
                    <span className="font-medium">
                      {shipping === 0 ? (
                        <span className="text-green-600">Gratuit</span>
                      ) : (
                        `${shipping.toFixed(2)} MAD`
                      )}
                    </span>
                  </div>
                  <Separator className="bg-black/20" />
                  <div className="flex justify-between text-xl font-bold">
                    <span className="text-black">Total</span>
                    <span className="text-[#d4b05d]">{total.toFixed(2)} MAD</span>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                  <p className="text-sm text-blue-800 text-center">
                    <strong>Important :</strong> Après validation, vous serez redirigé vers WhatsApp pour confirmer votre commande
                  </p>
                </div>

                <Button
                  onClick={handleSubmit(onSubmit)}
                  disabled={isProcessing || !items || items.length === 0}
                  className="w-full bg-[#d4b05d] hover:bg-[#b89943] text-white py-6 text-lg font-medium rounded-lg transition-colors mt-4"
                >
                  {isProcessing ? "Préparation..." : "Passer la Commande"}
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}