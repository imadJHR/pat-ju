"use client"

import { useState, useEffect } from "react"
import { HeroSection } from "@/components/hero-section"
import { ProductShowcase } from "@/components/product-showcase"
import { AboutSection } from "@/components/about-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { QuickViewModal } from "@/components/quick-view-modal"
import { useCart } from "@/hooks/use-cart"
import { products } from "@/data/products"
import type { Product } from "@/types/product"
import MaintenancePage from "@/components/mainteance"

export default function HomePage() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [language, setLanguage] = useState<"en" | "fr" | "ar">("fr")
  const [isClient, setIsClient] = useState(false)
  const { addItem } = useCart()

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

  // ✅ CORRECTION APPLIED HERE
  const handleAddToCart = (productId: string, quantity?: number) => {
    const product = products.find(p => p.id === productId);

    if (product) {
      const productForCart = {
        ...product, // This correctly copies the original category object
        // Flatten only the properties that should be strings in the cart
        name: product.name[language],
        description: product.description[language],
        ingredients: product.ingredients[language],
      };
      
      // Pass the correctly formatted product to the cart
      addItem(productForCart, quantity);
    }
  };

  const handleQuickView = (productId: string) => {
    const product = products.find((p) => p.id === productId)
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

  return (  
    <>
    {/*<HeroSection  />*/}
      <MaintenancePage/>
      {/*<ProductShowcase onAddToCart={handleAddToCart} onQuickView={handleQuickView} />*/}
      {/*<AboutSection />*/}
      {/*<TestimonialsSection  />*/}
      {/*<QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={handleCloseModal}
      
        onAddToCart={handleAddToCart}
      />*/}
    </>
  )
}