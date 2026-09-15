"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/product-showcase"
import { AboutSection } from "@/components/about-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { BoutiquesSection, HeritageStrip, MomentsSection } from "@/components/home-experience-sections"
import { QuickViewModal } from "@/components/quick-view-modal"
import { useCart } from "@/hooks/use-cart"
import { publicProducts } from "@/lib/public-catalog"
import type { Product } from "@/types/product"
import MaintenancePage from "@/components/mainteance" // Assurez-vous que l'orthographe est correcte (maintenance)

export default function HomePage() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [language, setLanguage] = useState<"en" | "fr" | "ar">("fr")
  const [isClient, setIsClient] = useState(false)
  const { addItem } = useCart()

  // Changez cette variable sur "true" pour activer le mode maintenance
  const isMaintenanceMode = false 

  useEffect(() => {
    setIsClient(true)
    const savedLanguage = localStorage.getItem("language") as "en" | "fr" | "ar"
    if (savedLanguage) {
      setLanguage(savedLanguage)
    }

    const handleLanguageChange = () => {
      const newLanguage = localStorage.getItem("language") as "en" | "fr" | "ar"
      if (newLanguage) {
        setLanguage(newLanguage)
      }
    }

    window.addEventListener("languageChanged", handleLanguageChange)
    return () => window.removeEventListener("languageChanged", handleLanguageChange)
  }, [])

  const handleAddToCart = (productId: string, quantity?: number) => {
    const product = publicProducts.find(p => p.id === productId);

    if (product) {
      const productForCart = {
        ...product,
        name: product.name[language],
        description: product.description[language],
        ingredients: product.ingredients[language],
      };
      addItem(productForCart, quantity);
    }
  };

  const handleQuickView = (productId: string) => {
    const product = publicProducts.find((p) => p.id === productId)
    if (product) {
      setSelectedProduct(product)
      setIsQuickViewOpen(true)
    }
  }

  const handleCloseModal = () => {
    setIsQuickViewOpen(false)
    setSelectedProduct(null)
  }

  if (!isClient) {
    return null
  }

  // AFFICHAGE SI MODE MAINTENANCE ACTIF
  if (isMaintenanceMode) {
    return <MaintenancePage />
  }

  // AFFICHAGE NORMAL DU SITE
  return (  
    <>
      <HeroSection  />
      <HeritageStrip />
      <ProductShowcase onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
      <MomentsSection />
      <AboutSection />
      <BoutiquesSection />
      <TestimonialsSection  />
      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </>
  )
}
