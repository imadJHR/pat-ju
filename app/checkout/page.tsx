"use client"

import { useState, useEffect } from "react"
import { CheckoutForm } from "@/components/checkout-form"
import { useCart } from "@/hooks/use-cart"
import { useAuth } from "@/hooks/use-auth"
import { useAuthModal } from "@/hooks/use-auth-modal"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoroccanDivider } from "@/components/moroccan-divider"
import {
  CheckCircle,
  ArrowLeft,
  ShoppingBag,
  Truck,
  Star,
  Home,
  Sparkles,
  ShieldCheck,
  Package,
  UserCircle2
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

interface OrderData {
  id: string;
}

export default function CheckoutPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null)
  const { getItemCount } = useCart()
  const { user, loading, fetchMe } = useAuth()
  const { openModal } = useAuthModal()

  useEffect(() => {
    fetchMe()
  }, [fetchMe])

  const handleOrderComplete = (data: OrderData) => {
    setOrderData(data)
    const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    orders.push(data)
    localStorage.setItem("orders", JSON.stringify(orders))
  }

  /* -------------------- GARDE : COMPTE REQUIS -------------------- */
  if (!loading && (!user || !user.verified)) {
    return (
      <div className="min-h-screen bg-white relative overflow-x-hidden">
        <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-64 w-64 sm:h-96 sm:w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

        <header className="relative z-30 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2 font-poppins text-xs sm:text-sm text-neutral-600">
              <Link href="/" className="transition-colors hover:text-[#cbad8c]">Accueil</Link>
              <span>/</span>
              <Link href="/cart" className="transition-colors hover:text-[#cbad8c]">Panier</Link>
              <span>/</span>
              <span className="font-medium text-[#cbad8c]">Paiement</span>
            </nav>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 relative z-10">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-[#cbad8c]/20 bg-white p-8 sm:p-10 text-center shadow-sm"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#cbad8c]/10">
                <ShieldCheck className="h-8 w-8 text-[#cbad8c]" />
              </div>
              <h1 className="font-great-vibes text-4xl sm:text-5xl text-[#cbad8c] mt-4">
                Presque !
              </h1>
              <p className="font-playfair text-lg sm:text-xl text-neutral-900 mt-2">
                Connectez-vous pour valider la commande
              </p>
              <MoroccanDivider className="my-6" />
              <p className="font-poppins text-sm text-neutral-600 leading-relaxed">
                Pour réduire les fausses commandes, un compte vérifié est requis avant le paiement.
                Votre panier est conservé. Inscription rapide avec code reçu par email.
              </p>
              <Button
                onClick={openModal}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90 h-12"
              >
                <UserCircle2 className="mr-2 h-5 w-5" />
                Se connecter / Créer un compte
              </Button>
              <Link href="/cart" className="block mt-3">
                <Button variant="outline" className="w-full rounded-full border-[#cbad8c]/30 text-[#8b7355] hover:bg-[#cbad8c]/5 h-11">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Retour au panier
                </Button>
              </Link>
            </motion.div>
          </div>
        </main>
      </div>
    )
  }

  /* -------------------- PAGE : SUCCESS (Commande Terminée) -------------------- */
  if (orderData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#cbad8c]/5 to-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-64 w-64 sm:h-96 sm:w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-lg z-10"
        >
          <Card className="overflow-hidden rounded-2xl sm:rounded-3xl border border-[#cbad8c]/20 bg-white/80 backdrop-blur-sm shadow-lg">
            <CardContent className="p-6 sm:p-8 md:p-12 text-center">
              {/* Success Icon */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6">
                <div className="absolute inset-0 bg-[#cbad8c]/20 rounded-full animate-pulse" />
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-[#cbad8c] to-[#b89968] rounded-full flex items-center justify-center shadow-md">
                  <CheckCircle className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                </div>
              </div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-great-vibes text-4xl sm:text-5xl md:text-6xl text-[#cbad8c] mb-3 text-balance"
              >
                Merci !
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-playfair text-base sm:text-lg text-neutral-600 mb-2"
              >
                Votre commande est confirmée
              </motion.p>

              <MoroccanDivider className="my-6" />

              {/* Order Number */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-[#cbad8c]/5 rounded-2xl p-4 sm:p-6 mb-8 border border-[#cbad8c]/20"
              >
                <p className="font-poppins text-xs uppercase tracking-wider text-[#8b7355]/70 mb-2 font-semibold">
                  Référence de commande
                </p>
                <p className="font-mono text-lg sm:text-2xl md:text-3xl font-bold text-[#cbad8c] break-all">
                  #{orderData.id}
                </p>
              </motion.div>

              {/* Success Message */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mb-8 space-y-3"
              >
                <p className="font-poppins text-sm text-neutral-600 leading-relaxed">
                  Un email de confirmation a été envoyé avec tous les détails de votre commande.
                </p>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="space-y-3"
              >
                <Link href="/" className="block">
                  <Button className="w-full rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90 h-11 sm:h-12">
                    <Home className="mr-2 h-5 w-5 shrink-0" />
                    <span className="truncate">Retour à l&apos;Accueil</span>
                  </Button>
                </Link>
                <Link href="/products" className="block">
                  <Button
                    variant="outline"
                    className="w-full rounded-full border-[#cbad8c]/30 bg-white font-poppins font-semibold text-[#8b7355] hover:border-[#cbad8c] hover:bg-[#cbad8c]/5 h-11 sm:h-12"
                  >
                    <ShoppingBag className="mr-2 h-5 w-5 shrink-0" />
                    <span className="truncate">Continuer mes achats</span>
                  </Button>
                </Link>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  /* -------------------- PAGE : PANIER VIDE -------------------- */
  if (getItemCount() === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#cbad8c]/5 to-white flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
        {/* Background Blobs */}
        <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-64 w-64 sm:h-96 sm:w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 max-w-md z-10"
        >
          {/* Empty Cart Icon */}
          <div className="mx-auto flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#cbad8c]/10 shadow-sm">
            <ShoppingBag className="h-10 w-10 sm:h-12 sm:w-12 text-[#cbad8c]" />
          </div>

          <div className="space-y-3">
            <h2 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-semibold text-neutral-900 text-balance">
              Votre panier est vide
            </h2>
            <p className="font-poppins text-sm sm:text-base text-neutral-600 leading-relaxed max-w-sm mx-auto">
              Découvrez notre collection de pâtisseries marocaines traditionnelles et commencez votre voyage gourmand.
            </p>
          </div>

          <MoroccanDivider className="my-6" />

          <Link href="/products" className="block sm:inline-block">
            <Button className="w-full sm:w-auto rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90 h-11 sm:h-12 px-6 sm:px-8">
              <Package className="mr-2 h-5 w-5 shrink-0" />
              <span className="truncate">Découvrir nos pâtisseries</span>
            </Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  /* -------------------- MAIN CHECKOUT LAYOUT -------------------- */
  return (
    <div className="min-h-screen bg-white relative overflow-x-hidden">
      {/* Background Decorations */}
      <div className="absolute left-0 top-0 h-64 w-64 sm:h-96 sm:w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-64 w-64 sm:h-96 sm:w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

      {/* Header Navigation */}
      <header className="relative z-30 pt-20 sm:pt-24 lg:pt-28 pb-6 sm:pb-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 sm:mb-8 flex flex-wrap items-center gap-2 font-poppins text-xs sm:text-sm text-neutral-600">
            <Link href="/" className="transition-colors hover:text-[#cbad8c]">
              Accueil
            </Link>
            <span>/</span>
            <Link href="/cart" className="transition-colors hover:text-[#cbad8c]">
              Panier
            </Link>
            <span>/</span>
            <span className="font-medium text-[#cbad8c]">Paiement</span>
          </nav>

          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
            <Link
              href="/cart"
              className="group inline-flex items-center gap-2 font-poppins text-sm font-semibold text-[#8b7355] hover:text-[#cbad8c] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-x-1" />
              Retour au panier
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16 lg:pb-20 relative z-10">
        <div className="max-w-7xl mx-auto">

          <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] xl:grid-cols-[1fr_2fr] gap-10 sm:gap-12 lg:gap-12 xl:gap-16">

            {/* Left Column: Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-6 sm:space-y-8"
            >
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 rounded-full border border-[#cbad8c]/30 bg-white/80 px-4 py-2 sm:px-5 sm:py-2.5 font-poppins text-xs sm:text-sm font-semibold text-[#8b7355] shadow-sm backdrop-blur-sm"
              >
                <Sparkles className="h-4 w-4 shrink-0 fill-[#cbad8c] text-[#cbad8c]" />
                Dernière étape
              </motion.div>

              {/* Titles */}
              <div className="space-y-3 sm:space-y-4">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="font-great-vibes text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#cbad8c] text-balance"
                >
                  Presque là...
                </motion.h1>

                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="font-playfair text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-neutral-900 font-semibold text-balance"
                >
                  Finalisez votre commande
                </motion.h2>
              </div>

              <MoroccanDivider />

              {/* Description */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-poppins text-sm sm:text-base lg:text-lg text-neutral-600 leading-relaxed max-w-xl"
              >
                L&apos;art de la pâtisserie marocaine authentique, préparée avec soin et livrée directement à votre porte. Chaque création est le fruit d&apos;un savoir-faire transmis de génération en génération.
              </motion.p>

              {/* Trust Badges */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 sm:pt-4"
              >
                <Card className="overflow-hidden rounded-2xl border border-[#cbad8c]/20 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5 sm:p-6 flex items-start gap-4">
                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#cbad8c]/10">
                      <Truck className="h-5 w-5 sm:h-6 sm:w-6 text-[#cbad8c]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-poppins text-sm font-semibold text-neutral-900 mb-1">
                        Livraison Rapide
                      </h3>
                      <p className="font-poppins text-xs text-neutral-600">
                        Livraison dans les 24-48h
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="overflow-hidden rounded-2xl border border-[#cbad8c]/20 bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-5 sm:p-6 flex items-start gap-4">
                    <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-full bg-[#cbad8c]/10">
                      <Star className="h-5 w-5 sm:h-6 sm:w-6 text-[#cbad8c] fill-[#cbad8c]" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-poppins text-sm font-semibold text-neutral-900 mb-1">
                        Qualité Premium
                      </h3>
                      <p className="font-poppins text-xs text-neutral-600">
                        Ingrédients de première qualité
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>

            {/* Right Column: Checkout Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative min-w-0"
            >
              {/* Decorative glow */}
              <div className="absolute -inset-4 bg-[#cbad8c]/5 rounded-3xl blur-2xl opacity-0 lg:opacity-100 transition-opacity" />

              <div className="relative">
                <CheckoutForm onOrderComplete={handleOrderComplete} />
              </div>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  )
}