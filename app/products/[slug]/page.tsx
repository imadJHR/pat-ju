import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ShoppingBag } from "@/components/brand-icons";

import { ProductDetailActions } from "@/components/product-detail-actions";
import { getProductCategoryByKey } from "@/lib/product-categories";
import { getProductMetaDescription, getPublicProductDescription } from "@/lib/product-copy";
import {
  getPublicProductBySlug,
  getRelatedPublicProducts,
  publicProducts,
  SITE_URL,
} from "@/lib/public-catalog";

type ProductPageProps = { params: Promise<{ slug: string }> };

function productName(product: { name: { fr: string; en: string; ar: string } }) {
  return (product.name.fr || product.name.en || product.name.ar || "Produit").trim();
}

export function generateStaticParams() {
  return publicProducts.map(product => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getPublicProductBySlug(slug);
  if (!product) return {};

  const name = productName(product);
  const description = getProductMetaDescription({
    id: product.id,
    name,
    category: product.categoryLabel,
    price: product.price,
    unit: product.unit,
  });
  const url = product.url;
  const image = product.images[0];

  return {
    title: { absolute: `${name} | Les Jumeaux` },
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${name} | Les Jumeaux`,
      description,
      url,
      type: "website",
      images: image ? [{ url: image, alt: name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${name} | Les Jumeaux`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getPublicProductBySlug(slug);
  if (!product) notFound();

  const name = productName(product);
  const description = getPublicProductDescription(product.description.fr || product.description.en || product.description.ar || "");
  const ingredients = product.ingredients.fr.filter(Boolean);
  const related = getRelatedPublicProducts(product, 6);
  const categoryLanding = getProductCategoryByKey(product.categoryKey);
  const unitLabel = product.unit === "kg" ? "kg" : product.unit === "piece" ? "pièce" : undefined;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    image: product.images.map(image => image.startsWith("http") ? image : `${SITE_URL}${image}`),
    category: product.categoryLabel,
    offers: {
      "@type": "Offer",
      url: product.url,
      price: product.price,
      priceCurrency: "MAD",
    },
  };

  const breadcrumbItems = [
    { name: "Accueil", item: SITE_URL },
    { name: "Produits", item: `${SITE_URL}/products` },
    ...(categoryLanding ? [{ name: categoryLanding.label, item: `${SITE_URL}/products/${categoryLanding.slug}` }] : []),
    { name, item: product.url },
  ];
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
  };

  return (
    <main className="min-h-dvh bg-[#fffaf2]">
      <section className="border-b border-[#b9812f]/35 px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-wrap items-center gap-2 font-poppins text-xs font-semibold uppercase tracking-[0.11em] text-[#74533c]">
          <Link href="/" className="transition-colors hover:text-[#b47720]">Accueil</Link>
          <ArrowRight className="h-3 w-3" />
          <Link href="/products" className="transition-colors hover:text-[#b47720]">Produits</Link>
          <ArrowRight className="h-3 w-3" />
          {categoryLanding ? <><Link href={`/products/${categoryLanding.slug}`} className="transition-colors hover:text-[#b47720]">{categoryLanding.label}</Link><ArrowRight className="h-3 w-3" /></> : null}
          <span className="text-[#34231a]">{name}</span>
        </div>
      </section>

      <section className="border-b border-[#b9812f]/35 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[52%_48%]">
          <div className="relative min-h-[360px] border-b border-[#b9812f]/35 bg-[#f1eee9] sm:min-h-[560px] lg:border-b-0 lg:border-r">
            <Image
              src={product.images[0]}
              alt={name}
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 52vw"
            />
          </div>

          <div className="flex flex-col p-6 sm:p-10 lg:p-12 xl:p-16">
            <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">{product.categoryLabel}</p>
            <h1 className="mt-4 font-poppins text-[clamp(2.8rem,7vw,6.8rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.065em] text-[#34231a]">{name}</h1>
            {description ? <p className="mt-6 max-w-2xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base">{description}</p> : null}

            <div className="mt-8 grid border-y border-[#b9812f]/30 sm:grid-cols-3">
              <div className="py-5 sm:pr-5">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Prix</p>
                <p className="mt-2 font-poppins text-2xl font-extrabold text-[#b47720]">{product.price.toFixed(0)} MAD</p>
                {unitLabel ? <p className="mt-1 font-poppins text-xs text-[#70574a]">/ {unitLabel}</p> : null}
              </div>
              <div className="border-t border-[#b9812f]/25 py-5 sm:border-l sm:border-t-0 sm:px-5">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Catégorie</p>
                <p className="mt-3 font-poppins text-sm font-semibold text-[#34231a]">{product.categoryLabel}</p>
              </div>
              {unitLabel ? <div className="border-t border-[#b9812f]/25 py-5 sm:border-l sm:border-t-0 sm:pl-5">
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.14em] text-[#856443]">Format</p>
                <p className="mt-2 font-poppins text-sm font-semibold text-[#34231a]">{unitLabel}</p>
              </div> : null}
            </div>

            {ingredients.length ? (
              <div className="mt-8">
                <h2 className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a602c]">Ingrédients</h2>
                <p className="mt-3 font-poppins text-sm leading-7 text-[#70574a]">{ingredients.join(", ")}</p>
              </div>
            ) : null}

            <ProductDetailActions
              product={{
                id: product.id,
                name,
                price: product.price,
                unit: product.normalizedUnit,
                displayUnit: product.unit,
                quantityStep: product.quantityStep || (product.normalizedUnit === "kg" ? 0.5 : 1),
                inStock: product.inStock,
                images: product.images,
                category: product.category,
              }}
            />

            <Link href="/products" className="mt-5 inline-flex min-h-12 w-fit items-center gap-3 border border-[#34231a] px-6 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#34231a] transition-colors hover:border-[#b47720] hover:bg-[#b47720] hover:text-white">
              <ShoppingBag className="h-4 w-4" />
              Voir la collection
            </Link>
          </div>
        </div>
      </section>

      {related.length ? (
        <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#b9812f]/30 pb-5 sm:flex-row sm:items-end">
              <div>
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#95672c]">Même catégorie</p>
                <h2 className="mt-3 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-5xl">Produits associés</h2>
              </div>
              <Link href={categoryLanding ? `/products/${categoryLanding.slug}` : "/products"} className="inline-flex items-center gap-3 border-b border-[#34231a] pb-1 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#34231a]">
                Voir la catégorie <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(item => {
                const relatedName = productName(item);
                return (
                  <Link key={item.id} href={`/products/${item.slug}`} className="group grid overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] transition-colors hover:bg-white">
                    <div className="relative aspect-[4/3] bg-[#f1eee9]">
                      <Image src={item.images[0]} alt={relatedName} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 768px) 100vw, 33vw" />
                    </div>
                    <div className="p-5">
                      <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#95672c]">{item.categoryLabel}</p>
                      <h3 className="mt-2 font-poppins text-lg font-bold leading-tight text-[#34231a]">{relatedName}</h3>
                      <p className="mt-3 font-poppins text-sm font-extrabold text-[#b47720]">{item.price.toFixed(0)} MAD{item.unit ? ` / ${item.unit === "kg" ? "kg" : "pièce"}` : ""}</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
    </main>
  );
}
