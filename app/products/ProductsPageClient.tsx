"use client";

import { MoroccanDivider } from "@/components/moroccan-divider";
import { ProductShowcase } from "@/components/product-showcase";
import { QuickViewModal } from "@/components/quick-view-modal";
import { products } from "@/data/products";
import { useCart } from "@/hooks/use-cart";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/types/product";

export default function ProductsPageClient() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const { addItem } = useCart();

  // Ajout au panier (désormais FR-only)
  const handleAddToCart = (productId: string, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return;

    const productForCart = {
      ...product,
      name: product.name.fr,
      description: product.description.fr,
      ingredients: product.ingredients?.fr,
    };

    addItem(productForCart, quantity);
  };

  const handleQuickView = (productId: string) => {
    setSelectedProductId(productId);
    setIsQuickViewOpen(true);
  };

  const selectedProduct = selectedProductId
    ? products.find((p) => p.id === selectedProductId)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-almond-50 to-white">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 pt-12 pb-8">
        <nav className="flex items-center space-x-2 text-sm text-honey-600 mb-8">
          <Link href="/" className="hover:text-saffron-500 transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <span className="text-saffron-600 font-medium">Produits</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 pb-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="font-great-vibes text-6xl md:text-7xl text-saffron-600 mb-4">
            Nos Pâtisseries
          </h1>
          <p className="font-playfair text-2xl md:text-3xl text-honey-700 mb-6">
            Collection Authentique
          </p>
          <p className="font-poppins text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
            Découvrez notre sélection raffinée de pâtisseries marocaines traditionnelles,
            préparées avec des ingrédients de première qualité et selon des recettes
            ancestrales transmises de génération en génération.
          </p>
        </div>
      </section>

      <MoroccanDivider />

      {/* Products Showcase */}
      <section className="py-16">
        <ProductShowcase
          onAddToCart={handleAddToCart}
          onQuickView={handleQuickView}
        />
      </section>

      {/* QuickView Modal */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={() => {
            setIsQuickViewOpen(false);
            setSelectedProductId(null);
          }}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Store",
            name: "Pâtisseries Marocaines Authentiques",
            description:
              "Boutique en ligne de pâtisseries marocaines traditionnelles",
            url: "https://yoursite.com/products",
            address: {
              "@type": "PostalAddress",
              addressCountry: "MA",
              addressLocality: "Casablanca",
            },
          }),
        }}
      />
    </div>
  );
}
