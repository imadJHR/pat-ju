"use client";

import { Fragment, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CakeSlice } from "lucide-react";

import { ProductCard } from "./product-card";
import { products } from "@/data/products";
import customCakeImage from "@/public/a1.jpg";

interface ProductShowcaseProps {
  onAddToCart: (productId: string, quantityInKg?: number) => void;
  onQuickView: (productId: string) => void;
}

const categoriesFR = {
  all: "Tout",
  patisseries: "Pâtisseries",
  boulangerie: "Boulangerie",
  viennoiserie: "Viennoiserie",
  sale: "Salé",
  beldi: "Beldi",
} as const;

type CategoryKey = keyof typeof categoriesFR;

const categoryByLabel: Record<string, CategoryKey> = {
  Pâtisseries: "patisseries",
  Boulangerie: "boulangerie",
  Viennoiserie: "viennoiserie",
  Salé: "sale",
  Beldi: "beldi",
};

export function ProductShowcase({ onAddToCart, onQuickView }: ProductShowcaseProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>("all");
  const [displayCount, setDisplayCount] = useState(8);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") return products;
    return products.filter((product) => categoryByLabel[product.category.fr] === selectedCategory);
  }, [selectedCategory]);

  const displayedProducts = filteredProducts.slice(0, displayCount);
  const hasMore = displayedProducts.length < filteredProducts.length;

  const selectCategory = (category: CategoryKey) => {
    setSelectedCategory(category);
    setDisplayCount(8);
  };

  return (
    <section id="products" className="border-b border-[#b9812f]/35 bg-[#fffaf2] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-4xl">
          <h2 className="font-poppins text-[clamp(2.8rem,7vw,6.8rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.065em] text-[#34231a]">
            Nos créations
          </h2>
          <p className="mt-6 max-w-2xl font-poppins text-sm leading-6 text-[#6f5546] sm:text-base">
            Une sélection préparée chaque jour. Les prix, formats et disponibilités affichés viennent directement de notre catalogue.
          </p>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto border-y border-[#b9812f]/30 py-4 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible">
          {(Object.keys(categoriesFR) as CategoryKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectCategory(key)}
              aria-pressed={selectedCategory === key}
              className={`shrink-0 px-4 py-2 font-poppins text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors sm:px-5 ${
                selectedCategory === key
                  ? "bg-[#34231a] text-[#fffaf2]"
                  : "border border-[#a8742a]/35 text-[#6b451f] hover:bg-[#edd8b7]"
              }`}
            >
              {categoriesFR[key]}
            </button>
          ))}
        </div>

        {displayedProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {displayedProducts.map((product, index) => (
              <Fragment key={product.id}>
                <ProductCard
                  product={product}
                  language="fr"
                  onAddToCart={(id, quantity) => onAddToCart(id, quantity)}
                  onQuickView={onQuickView}
                  isPriority={index < 2}
                />

                {index === 3 && selectedCategory === "all" ? (
                  <article className="relative min-h-[460px] overflow-hidden border border-[#b9812f]/45 bg-[#34231a] lg:col-span-2 lg:min-h-[540px]">
                    <Image
                      src={customCakeImage}
                      alt="Créations personnalisées Les Jumeaux"
                      fill
                      className="object-cover object-center opacity-55"
                      sizes="(max-width: 1024px) 100vw, 90vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#2a1a12]/95 via-[#34231a]/70 to-transparent" />
                    <div className="relative z-10 flex h-full min-h-[460px] max-w-2xl flex-col items-start justify-center p-7 text-white sm:p-12 lg:min-h-[540px] lg:p-16">
                      <CakeSlice className="mb-7 h-8 w-8 text-[#e4bd72]" />
                      <h3 className="font-poppins text-[clamp(2.5rem,6vw,6rem)] font-extrabold uppercase leading-[0.85] tracking-[-0.06em]">
                        Un gâteau rien qu&apos;à vous
                      </h3>
                      <p className="mt-6 max-w-lg font-poppins text-sm leading-6 text-white/80 sm:text-base">
                        Anniversaire, mariage ou événement privé. Partagez votre idée avec notre équipe.
                      </p>
                      <Link
                        href="/demande-gateau-personnalise"
                        className="group mt-8 inline-flex items-center gap-8 border-b border-[#e4bd72] pb-2 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-[#f2d79d]"
                      >
                        Demander un devis
                        <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </article>
                ) : null}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="mt-8 border border-[#b9812f]/40 px-6 py-20 text-center">
            <p className="font-poppins text-sm text-[#6f5546]">Aucun produit disponible dans cette catégorie.</p>
          </div>
        )}

        {hasMore ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setDisplayCount((count) => count + 8)}
              className="border border-[#34231a] bg-[#34231a] px-8 py-4 font-poppins text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#b47720]"
            >
              Voir plus
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
