"use client";

import { useState, useEffect } from "react";
import { HeroSection } from "@/components/hero-section";
import { ProductShowcase } from "@/components/product-showcase";
import { AboutSection } from "@/components/about-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { BoutiquesSection, HeritageStrip, MomentsSection } from "@/components/home-experience-sections";
import { QuickViewModal } from "@/components/quick-view-modal";
import { useCart } from "@/hooks/use-cart";
import { publicProducts } from "@/lib/public-catalog";
import type { Product } from "@/types/product";
import MaintenancePage from "@/components/mainteance";
import { HomeSeoSections } from "@/components/home-seo-sections";

export default function HomePageClient() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [language, setLanguage] = useState<"en" | "fr" | "ar">("fr");
  const { addItem } = useCart();

  const isMaintenanceMode = false;

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as "en" | "fr" | "ar";
    if (savedLanguage) setLanguage(savedLanguage);

    const handleLanguageChange = () => {
      const newLanguage = localStorage.getItem("language") as "en" | "fr" | "ar";
      if (newLanguage) setLanguage(newLanguage);
    };

    window.addEventListener("languageChanged", handleLanguageChange);
    return () => window.removeEventListener("languageChanged", handleLanguageChange);
  }, []);

  const handleAddToCart = (productId: string, quantity?: number) => {
    const product = publicProducts.find(item => item.id === productId);
    if (!product) return;

    const productForCart = {
      ...product,
      name: product.name[language],
      description: product.description[language],
      ingredients: product.ingredients[language],
    };
    addItem(productForCart, quantity);
  };

  const handleQuickView = (productId: string) => {
    const product = publicProducts.find(item => item.id === productId);
    if (!product) return;
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const handleCloseModal = () => {
    setIsQuickViewOpen(false);
    setSelectedProduct(null);
  };

  if (isMaintenanceMode) return <MaintenancePage />;

  return (
    <>
      <HeroSection />
      <HomeSeoSections />
      <HeritageStrip />
      <ProductShowcase onAddToCart={handleAddToCart} onQuickView={handleQuickView} />
      <MomentsSection />
      <AboutSection />
      <BoutiquesSection />
      <TestimonialsSection />
      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={handleCloseModal}
        onAddToCart={handleAddToCart}
      />
    </>
  );
}
