import Image from "next/image";
import Link from "next/link";
import { PRODUCT_CATEGORY_PAGES, getProductsForCategory, type ProductCategorySeo } from "@/lib/product-categories";
import { SITE_URL } from "@/lib/site";

const PRODUCTS_PER_PAGE = 12;

interface CategoryLandingProps {
  category: ProductCategorySeo;
  requestedPage: number;
}

export function CategoryLanding({ category, requestedPage }: CategoryLandingProps) {
  const products = getProductsForCategory(category);
  const pageCount = Math.max(1, Math.ceil(products.length / PRODUCTS_PER_PAGE));
  const page = Math.min(pageCount, Math.max(1, Math.floor(requestedPage) || 1));
  const pageProducts = products.slice((page - 1) * PRODUCTS_PER_PAGE, page * PRODUCTS_PER_PAGE);
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Produits", item: `${SITE_URL}/products` },
      { "@type": "ListItem", position: 3, name: category.label, item: `${SITE_URL}/products/${category.slug}` },
    ],
  };
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: category.label,
    numberOfItems: products.length,
    itemListElement: pageProducts.map((product, index) => ({
      "@type": "ListItem",
      position: (page - 1) * PRODUCTS_PER_PAGE + index + 1,
      url: product.url,
      name: product.name.fr,
    })),
  };

  return (
    <main className="min-h-dvh bg-[#fffaf2] text-[#34231a]">
      <section className="border-b border-[#b9812f]/35 px-5 py-6 sm:px-8 lg:px-12 xl:px-16">
        <nav aria-label="Fil d’Ariane" className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center gap-2 font-poppins text-xs font-semibold uppercase text-[#74533c]">
          <Link href="/" className="hover:text-[#b47720]">Accueil</Link><span aria-hidden="true">/</span>
          <Link href="/products" className="hover:text-[#b47720]">Produits</Link><span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#34231a]">{category.label}</span>
        </nav>
      </section>

      <header className="border-b border-[#b9812f]/35 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <div className="mx-auto w-full max-w-[1440px]">
          <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.16em] text-[#95672c]">Catalogue Les Jumeaux · {products.length} produits</p>
            <h1 className="lj-display-heading mt-4 max-w-4xl font-poppins text-4xl font-extrabold uppercase text-[#34231a] sm:text-6xl">{category.h1}</h1>
          <p className="mt-6 max-w-4xl font-poppins text-sm leading-7 text-[#6f5546] sm:text-base">{category.intro}</p>
          <nav aria-label="Catégories de produits" className="mt-7 flex flex-wrap gap-x-5 gap-y-3 border-t border-[#b9812f]/25 pt-5 font-poppins text-xs font-semibold text-[#5c3d1d]">
            <Link href="/products" className="underline underline-offset-4 hover:text-[#b47720]">Tout le catalogue</Link>
            {PRODUCT_CATEGORY_PAGES.map(item => <Link key={item.slug} href={`/products/${item.slug}`} aria-current={item.slug === category.slug ? "page" : undefined} className="underline underline-offset-4 hover:text-[#b47720]">{item.label}</Link>)}
            <Link href="/products?category=sale" className="underline underline-offset-4 hover:text-[#b47720]">Salé</Link>
          </nav>
        </div>
      </header>

      <section aria-label={category.label} className="px-5 py-10 sm:px-8 sm:py-14 lg:px-12 xl:px-16">
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3 border-b border-[#b9812f]/30 pb-4">
            <h2 className="font-poppins text-xl font-bold text-[#34231a]">{category.label}</h2>
            <p className="font-poppins text-xs text-[#735c4d]">Page {page} sur {pageCount} · {products.length} produits</p>
          </div>

          <div className="grid min-w-0 gap-4 sm:grid-cols-2">
            {pageProducts.map(product => {
              const name = product.name.fr || product.name.en || product.name.ar || "Produit";
              return (
                <article key={product.id} className="grid min-h-[220px] min-w-0 overflow-hidden border border-[#b9812f]/40 bg-white sm:grid-cols-[38%_62%]">
                  <Link href={`/products/${product.slug}`} aria-label={`Voir ${name}`} className="relative min-h-48 bg-[#f1eee9] sm:min-h-full">
                    <Image src={product.images[0]} alt={name} fill className="object-cover" sizes="(max-width: 639px) 100vw, 38vw" />
                  </Link>
                  <div className="flex min-w-0 flex-col p-4 sm:p-5">
                    <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.12em] text-[#95672c]">{category.label}</p>
                    <h3 className="mt-2 font-poppins text-lg font-bold leading-tight text-[#34231a]">
                      <Link href={`/products/${product.slug}`} className="hover:text-[#8e6228]">{name}</Link>
                    </h3>
                    <p className="mt-3 font-poppins text-xl font-extrabold text-[#9b651d]">{product.price.toFixed(0)} MAD{product.unit ? <span className="text-xs font-medium text-[#735c4d]"> / {product.unit === "kg" ? "kg" : "pièce"}</span> : null}</p>
                    <Link href={`/products/${product.slug}`} className="mt-auto inline-flex min-h-10 w-fit items-end border-b border-[#8e6228] pb-1 pt-4 font-poppins text-[10px] font-bold uppercase tracking-[0.08em] text-[#5c3d1d] hover:text-[#b47720]">Voir la fiche</Link>
                  </div>
                </article>
              );
            })}
          </div>

          {pageCount > 1 ? (
            <nav aria-label="Pagination des produits" className="mt-9 flex flex-wrap items-center justify-center gap-2">
              {Array.from({ length: pageCount }, (_, index) => index + 1).map(pageNumber => {
                const href = pageNumber === 1 ? `/products/${category.slug}` : `/products/${category.slug}?page=${pageNumber}`;
                return <Link key={pageNumber} href={href} aria-current={page === pageNumber ? "page" : undefined} className={`flex h-10 min-w-10 items-center justify-center border px-3 font-poppins text-sm font-semibold ${page === pageNumber ? "border-[#34231a] bg-[#34231a] text-white" : "border-[#b9812f]/45 bg-white text-[#34231a] hover:border-[#34231a]"}`}>{pageNumber}</Link>;
              })}
            </nav>
          ) : null}
        </div>
      </section>

      <section className="border-t border-[#b9812f]/30 bg-[#f8eee2] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1280px] gap-4 md:grid-cols-[0.7fr_1.3fr] md:gap-10">
          <h2 className="font-poppins text-xl font-extrabold uppercase leading-tight text-[#34231a]">Parcourir Les Jumeaux</h2>
          <p className="font-poppins text-sm leading-7 text-[#6f5546]">{category.supportingCopy}</p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
    </main>
  );
}
