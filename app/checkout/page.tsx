"use client"

import { useState } from "react"
import { CheckoutForm } from "@/components/checkout-form"
import { useCart } from "@/hooks/use-cart"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  CheckCircle,
  ArrowLeft,
  ShoppingBag,
  Truck,
  Star,
  Home,
  Sparkles,
  ShieldCheck
} from "lucide-react"
import Link from "next/link"
import { motion } from "framer-motion"

interface OrderData {
  id: string;
}

export default function CheckoutPage() {
  const [orderData, setOrderData] = useState<OrderData | null>(null)
  const { getItemCount } = useCart()

  const handleOrderComplete = (data: OrderData) => {
    setOrderData(data)
    const orders = JSON.parse(localStorage.getItem("orders") || "[]")
    orders.push(data)
    localStorage.setItem("orders", JSON.stringify(orders))
  }

  /* -------------------- PAGE : SUCCESS (Commande Terminée) -------------------- */
  if (orderData) {
    return (
      <div className="min-h-screen bg-[#fffaf3] flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-amber-200/20 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-orange-200/20 blur-3xl" />

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg z-10"
        >
          <Card className="border-amber-100 bg-white/80 backdrop-blur-xl shadow-2xl rounded-[32px] sm:rounded-[40px] overflow-hidden">
            <CardContent className="p-8 sm:p-12 text-center">
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 bg-amber-100 rounded-full animate-pulse" />
                <div className="relative w-20 h-20 bg-amber-500 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircle className="h-10 w-10 text-white" />
                </div>
              </div>
              <h1 className="font-great-vibes text-5xl text-amber-600 mb-2">Merci !</h1>
              <p className="font-playfair text-lg text-amber-900/70 mb-8 italic">Votre commande est confirmée</p>
              
              <div className="bg-amber-50 rounded-2xl p-5 mb-8 border border-amber-100/50">
                <p className="text-[10px] uppercase tracking-[0.2em] text-amber-800/50 mb-1 font-bold">Référence de commande</p>
                <p className="font-mono text-xl sm:text-2xl font-bold text-amber-600">#{orderData.id}</p>
              </div>

              <Link href="/" className="block">
                <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 rounded-2xl font-bold transition-all shadow-lg shadow-amber-200/50">
                  <Home className="mr-2 h-5 w-5" /> Retour à l&apos;Accueil
                </Button>
              </Link>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  /* -------------------- PAGE : PANIER VIDE -------------------- */
  if (getItemCount() === 0) {
    return (
      <div className="min-h-screen bg-[#fffaf3] flex items-center justify-center p-6 text-center">
        <div className="space-y-6 max-w-sm">
          <div className="w-24 h-24 bg-amber-100/50 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <ShoppingBag className="h-10 w-10 text-amber-300" />
          </div>
          <h2 className="font-playfair text-3xl font-bold text-amber-950">Votre panier est vide</h2>
          <p className="text-amber-900/50 text-sm">Découvrez nos créations et commencez votre voyage gourmand.</p>
          <Link href="/products" className="block">
            <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white h-14 rounded-2xl font-bold shadow-lg shadow-amber-200/50">
              Voir nos pâtisseries
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  /* -------------------- MAIN CHECKOUT LAYOUT -------------------- */
  return (
    <div className="min-h-screen bg-[#fffaf3] relative overflow-x-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-amber-100/20 blur-[120px] pointer-events-none opacity-60" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-orange-100/20 blur-[120px] pointer-events-none opacity-60" />

      {/* Mini Header Navigation */}
      <header className="relative z-30 pt-6 sm:pt-8 pb-4">
        <div className="container mx-auto px-4 sm:px-8 flex justify-between items-center">
          <Link href="/products" className="group flex items-center gap-2 text-amber-800/60 hover:text-amber-600 transition-colors text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> 
            <span>Retour</span>
          </Link>
          <div className="flex items-center gap-2 text-amber-500/30">
            <ShieldCheck className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-[9px] sm:text-[10px] font-bold tracking-widest uppercase">Paiement Sécurisé</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-20 relative z-10">
        <div className="max-w-[1300px] mx-auto">
          
          {/* Section 1: Intro (Presque là...) */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-16 xl:gap-24">
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/3 xl:w-2/5 space-y-8 text-center lg:text-left pt-6 lg:pt-0"
            >
              <div className="space-y-3">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/50 border border-amber-200/50 text-amber-700 text-[10px] font-bold uppercase tracking-wider mb-2"
                >
                  <Sparkles className="h-3 w-3" /> Dernière étape
                </motion.div>
                <h1 className="font-great-vibes text-6xl sm:text-7xl xl:text-8xl text-amber-500 leading-[0.8] pb-4">
                  Presque là...
                </h1>
                <h2 className="font-playfair text-3xl sm:text-4xl xl:text-5xl text-amber-950 font-bold tracking-tight">
                  Finalisez votre commande
                </h2>
              </div>
              
              <p className="text-amber-900/60 leading-relaxed font-playfair italic text-lg sm:text-xl max-w-lg mx-auto lg:mx-0">
                &ldquo;L&apos;art de la pâtisserie marocaine authentique, livrée avec soin jusqu&apos;à votre porte.&rdquo;
              </p>

              {/* Trust Badges - Hidden on mobile or smaller to save space if needed, or shown simply */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
                <div className="bg-white/50 backdrop-blur-sm border border-amber-100/50 px-5 py-4 rounded-[20px] flex items-center gap-3 shadow-sm min-w-[160px]">
                  <Truck className="h-5 w-5 text-amber-500" />
                  <span className="text-[10px] font-bold text-amber-950 uppercase tracking-widest leading-none">Livraison<br/>Rapide</span>
                </div>
                <div className="bg-white/50 backdrop-blur-sm border border-amber-100/50 px-5 py-4 rounded-[20px] flex items-center gap-3 shadow-sm min-w-[160px]">
                  <Star className="h-5 w-5 text-amber-500" />
                  <span className="text-[10px] font-bold text-amber-950 uppercase tracking-widest leading-none">Qualité<br/>Premium</span>
                </div>
              </div>
            </motion.div>

            {/* Section 2: Checkout Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:w-2/3 xl:w-3/5 w-full"
            >
              {/* هنا يتم عرض الفورم مباشرة، هو المسؤول عن خلفيته وظلاله */}
              <div className="relative group">
                {/* Decorative glow behind form on desktop */}
                <div className="absolute -inset-4 bg-amber-200/10 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden lg:block" />
                
                <div className="relative">
                  <CheckoutForm onOrderComplete={handleOrderComplete} />
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </main>
    </div>
  )
}