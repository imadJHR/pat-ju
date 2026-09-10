"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Search,
  User,
  X,
} from "lucide-react";
import { getAllBlogPosts } from "@/data/blog-posts";

const categories = [
  { key: "all", label: "Toutes les catégories" },
  { key: "recipes", label: "Recettes" },
  { key: "traditions", label: "Traditions" },
  { key: "tips", label: "Conseils" },
  { key: "news", label: "Actualités" },
];

const formatBlogDate = (date: string) => {
  const parsedDate = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
};

const getCategoryLabel = (category: string) =>
  categories.find((item) => item.key === category)?.label || category;

const PostCardSkeleton = () => (
  <div className="grid min-h-[430px] animate-pulse overflow-hidden border border-[#b9812f]/30 bg-[#fffaf2] sm:grid-rows-[220px_1fr]">
    <div className="bg-[#ead4af]/30" />
    <div className="flex flex-col p-5 sm:p-6">
      <div className="h-3 w-24 bg-[#ead4af]/60" />
      <div className="mt-5 h-7 w-4/5 bg-[#ead4af]/60" />
      <div className="mt-3 h-3 w-full bg-[#ead4af]/45" />
      <div className="mt-2 h-3 w-5/6 bg-[#ead4af]/45" />
      <div className="mt-auto flex justify-between border-t border-[#b9812f]/20 pt-5">
        <div className="h-3 w-24 bg-[#ead4af]/45" />
        <div className="h-3 w-20 bg-[#ead4af]/45" />
      </div>
    </div>
  </div>
);

export default function BlogPage() {
  const allPosts = getAllBlogPosts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  const filteredPosts = allPosts.filter((post) => {
    const term = searchQuery.toLowerCase();
    const matchesText =
      post.title.fr.toLowerCase().includes(term) ||
      post.excerpt.fr.toLowerCase().includes(term);
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;

    return matchesText && matchesCategory;
  });
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * postsPerPage,
    currentPage * postsPerPage
  );
  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
  };

  const selectCategory = (key: string) => {
    setSelectedCategory(key);
    setCurrentPage(1);
  };

  const selectPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#34231a]">
      <div className="border-b border-[#b9812f]/30 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <nav className="mx-auto flex w-full max-w-[1600px] items-center gap-2 font-poppins text-[10px] font-semibold uppercase tracking-[0.14em] text-[#806b5e]" aria-label="Fil d’Ariane">
          <Link href="/" className="transition-colors hover:text-[#b47720]">Accueil</Link>
          <span className="text-[#b9812f]">/</span>
          <span className="text-[#34231a]">Blog</span>
        </nav>
      </div>

      <section className="border-b border-[#b9812f]/30 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[64%_36%]">
          <div className="flex min-h-[390px] flex-col justify-between p-6 sm:min-h-[460px] sm:p-10 lg:p-14">
            <div className="flex items-center gap-3 font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#95672c]">
              <BookOpen className="h-4 w-4" />
              Découvertes gourmandes
            </div>
            <div className="py-14 sm:py-20">
              <h1 className="max-w-5xl font-poppins text-[clamp(3.5rem,9vw,8.5rem)] font-extrabold uppercase leading-[0.78] tracking-[-0.075em] text-[#34231a]">
                Notre<span className="block text-[#b9812f]">Blog</span>
              </h1>
            </div>
            <p className="max-w-3xl font-poppins text-sm leading-[1.8] text-[#735c4d] sm:text-base">
              Découvrez les secrets de la pâtisserie marocaine, nos recettes ancestrales et notre héritage culinaire transmis de génération en génération.
            </p>
          </div>

          <div className="grid border-t border-[#b9812f]/35 bg-[#34231a] text-white lg:border-l lg:border-t-0">
            {["Recettes", "Traditions", "Savoir-faire"].map((label, index) => (
              <div key={label} className="flex min-h-32 items-end justify-between border-b border-[#d7a34b]/30 p-6 last:border-b-0 sm:p-8 lg:min-h-0">
                <span className="font-poppins text-xs font-bold uppercase tracking-[0.16em] text-[#efd49b]">0{index + 1}</span>
                <span className="font-poppins text-xl font-bold uppercase tracking-[-0.02em] sm:text-2xl">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featuredPost && !searchQuery && selectedCategory === "all" && currentPage === 1 && (
        <section className="border-b border-[#b9812f]/30 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="mb-6 flex items-end justify-between gap-4 border-b border-[#b9812f]/30 pb-4">
              <div>
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.2em] text-[#95672c]">Sélection de la maison</p>
                <h2 className="mt-2 font-poppins text-3xl font-extrabold uppercase tracking-[-0.045em] text-[#34231a] sm:text-5xl">À la une</h2>
              </div>
              <span className="hidden font-poppins text-[10px] font-semibold uppercase tracking-[0.16em] text-[#806b5e] sm:block">Le journal Les Jumeaux</span>
            </div>

            <article className="group grid overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[52%_48%]">
              <Link href={`/blog/${featuredPost.slug}`} className="relative min-h-[320px] overflow-hidden bg-[#f1eee9] sm:min-h-[460px] lg:min-h-[560px]" aria-label={`Lire ${featuredPost.title.fr}`}>
                <Image src={featuredPost.image} alt={featuredPost.title.fr} fill priority className="object-cover transition-transform duration-500 group-hover:scale-[1.025]" sizes="(max-width: 1023px) 100vw, 52vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/20 via-transparent to-transparent" />
              </Link>

              <div className="flex min-w-0 flex-col p-6 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b9812f]/25 pb-5">
                  <span className="border border-[#b9812f]/45 px-3 py-1.5 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717]">{getCategoryLabel(featuredPost.category)}</span>
                  <span className="font-poppins text-[10px] font-semibold uppercase tracking-[0.12em] text-[#806b5e]">Article vedette</span>
                </div>
                <h3 className="mt-9 font-poppins text-[clamp(2rem,4vw,4.7rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-[#34231a]">{featuredPost.title.fr}</h3>
                <p className="mt-6 font-poppins text-sm leading-[1.8] text-[#735c4d] sm:text-base">{featuredPost.excerpt.fr}</p>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 font-poppins text-[10px] font-semibold uppercase tracking-[0.08em] text-[#806b5e]">
                  <span className="flex items-center gap-2"><User className="h-3.5 w-3.5 text-[#b47720]" />{featuredPost.author}</span>
                  <span className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-[#b47720]" />{formatBlogDate(featuredPost.date)}</span>
                </div>
                <Link href={`/blog/${featuredPost.slug}`} className="group/link mt-10 inline-flex min-h-12 w-fit items-center gap-5 border border-[#34231a] bg-[#34231a] px-5 py-3 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:border-[#b47720] hover:bg-[#b47720] sm:mt-auto sm:px-7">
                  Lire l&apos;article
                  <ArrowRight className="h-4 w-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      <section className="border-b border-[#b9812f]/30 px-5 py-10 sm:px-8 sm:py-12 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-4 border border-[#b9812f]/45 bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <label className="relative block w-full sm:max-w-xl">
            <span className="sr-only">Rechercher un article</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#95672c]" />
            <input
              type="search"
              placeholder="Rechercher un article..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setCurrentPage(1);
              }}
              className="min-h-12 w-full border border-[#b9812f]/40 bg-[#fffaf2] pl-11 pr-4 font-poppins text-sm text-[#34231a] outline-none transition-colors placeholder:text-[#806b5e]/70 focus:border-[#34231a]"
            />
          </label>
          {(searchQuery || selectedCategory !== "all") && (
            <button type="button" onClick={clearFilters} className="inline-flex min-h-12 items-center justify-center gap-2 border border-[#b9812f]/40 px-5 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-[#704717] transition-colors hover:bg-[#34231a] hover:text-white">
              <X className="h-4 w-4" />Réinitialiser
            </button>
          )}
        </div>
      </section>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto grid w-full max-w-[1600px] gap-8 lg:grid-cols-[270px_minmax(0,1fr)] xl:gap-12">
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-[#b9812f]/45 bg-[#fffaf2]">
              <div className="border-b border-[#b9812f]/30 p-5">
                <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Explorer</p>
                <h2 className="mt-2 font-poppins text-xl font-extrabold uppercase tracking-[-0.025em] text-[#34231a]">Catégories</h2>
              </div>
              <div className="grid p-3">
                {categories.map((category) => (
                  <button key={category.key} type="button" onClick={() => selectCategory(category.key)} aria-pressed={selectedCategory === category.key} className={`flex min-h-11 items-center justify-between border-b border-[#b9812f]/20 px-3 text-left font-poppins text-[10px] font-bold uppercase tracking-[0.08em] transition-colors last:border-b-0 ${selectedCategory === category.key ? "bg-[#34231a] text-white" : "text-[#704717] hover:bg-[#ead4af]/35"}`}>
                    {category.label}<ArrowRight className="h-3.5 w-3.5" />
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-[#b9812f]/45 bg-[#fffaf2]">
              <div className="border-b border-[#b9812f]/30 p-5">
                <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#95672c]">À découvrir</p>
                <h2 className="mt-2 font-poppins text-xl font-extrabold uppercase tracking-[-0.025em] text-[#34231a]">Articles récents</h2>
              </div>
              {allPosts.slice(0, 3).map((post, index) => (
                <Link key={post.id} href={`/blog/${post.slug}`} className="group grid grid-cols-[72px_1fr] gap-3 border-b border-[#b9812f]/20 p-3 last:border-b-0 hover:bg-white">
                  <div className="relative min-h-[72px] overflow-hidden bg-[#f1eee9]">
                    <Image src={post.image} alt={post.title.fr} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="72px" />
                  </div>
                  <div className="min-w-0 py-1">
                    <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.12em] text-[#95672c]">0{index + 1}</p>
                    <h3 className="mt-1 line-clamp-2 font-poppins text-xs font-bold leading-snug text-[#34231a] transition-colors group-hover:text-[#b47720]">{post.title.fr}</h3>
                    <p className="mt-1 font-poppins text-[9px] text-[#806b5e]">{formatBlogDate(post.date)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </aside>

          <div className="min-w-0">
            <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#b9812f]/30 pb-4 sm:flex-row sm:items-end">
              <div>
                <p className="font-poppins text-[10px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Le journal</p>
                <h2 className="mt-2 font-poppins text-3xl font-extrabold uppercase tracking-[-0.04em] text-[#34231a] sm:text-4xl">Tous les articles</h2>
              </div>
              <p className="font-poppins text-[10px] font-semibold uppercase tracking-[0.1em] text-[#806b5e]">{filteredPosts.length} article{filteredPosts.length > 1 ? "s" : ""}</p>
            </div>

            {isLoading ? (
              <div className="grid gap-5 sm:grid-cols-2 xl:gap-6"><PostCardSkeleton /><PostCardSkeleton /><PostCardSkeleton /><PostCardSkeleton /></div>
            ) : paginatedPosts.length > 0 ? (
              <>
                <div className="grid gap-5 sm:grid-cols-2 xl:gap-6">
                  {paginatedPosts.map((post) => (
                    <article key={post.id} className="group flex min-h-[470px] flex-col overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] transition-colors hover:bg-white">
                      <Link href={`/blog/${post.slug}`} className="relative min-h-[230px] overflow-hidden bg-[#f1eee9]" aria-label={`Lire ${post.title.fr}`}>
                        <Image src={post.image} alt={post.title.fr} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 38vw" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/15 via-transparent to-transparent" />
                        <span className="absolute left-3 top-3 border border-[#a8742a]/50 bg-[#fffaf2]/95 px-2.5 py-1 font-poppins text-[9px] font-bold uppercase tracking-[0.14em] text-[#704717]">{getCategoryLabel(post.category)}</span>
                      </Link>
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="font-poppins text-xl font-extrabold leading-tight tracking-[-0.03em] text-[#34231a] sm:text-2xl">
                          <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-[#b47720]">{post.title.fr}</Link>
                        </h3>
                        <p className="mt-3 line-clamp-3 font-poppins text-xs leading-[1.7] text-[#735c4d] sm:text-sm">{post.excerpt.fr}</p>
                        <Link href={`/blog/${post.slug}`} className="mt-5 inline-flex w-fit items-center gap-2 border-b border-[#8e6228] pb-1 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-[#5c3d1d] transition-colors hover:text-[#b47720]">Lire l&apos;article <ArrowRight className="h-3.5 w-3.5" /></Link>
                        <div className="mt-auto flex flex-wrap justify-between gap-3 border-t border-[#b9812f]/25 pt-5 font-poppins text-[9px] font-semibold uppercase tracking-[0.06em] text-[#806b5e]">
                          <span className="flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-[#b47720]" />{post.author}</span>
                          <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-[#b47720]" />{formatBlogDate(post.date)}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav className="mt-10 flex items-center justify-center gap-2 border-t border-[#b9812f]/30 pt-8" aria-label="Pagination des articles">
                    <button type="button" onClick={() => selectPage(currentPage - 1)} disabled={currentPage === 1} className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/45 text-[#34231a] transition-colors hover:bg-[#34231a] hover:text-white disabled:cursor-not-allowed disabled:opacity-35" aria-label="Page précédente"><ChevronLeft className="h-4 w-4" /></button>
                    {Array.from({ length: Math.min(totalPages, 5) }, (_, index) => {
                      let pageNumber;
                      if (totalPages <= 5) pageNumber = index + 1;
                      else if (currentPage <= 3) pageNumber = index + 1;
                      else if (currentPage >= totalPages - 2) pageNumber = totalPages - 4 + index;
                      else pageNumber = currentPage - 2 + index;

                      return <button key={pageNumber} type="button" onClick={() => selectPage(pageNumber)} aria-current={currentPage === pageNumber ? "page" : undefined} className={`h-11 w-11 border font-poppins text-xs font-bold transition-colors ${currentPage === pageNumber ? "border-[#34231a] bg-[#34231a] text-white" : "border-[#b9812f]/45 text-[#34231a] hover:bg-[#ead4af]/35"}`}>{pageNumber}</button>;
                    })}
                    <button type="button" onClick={() => selectPage(currentPage + 1)} disabled={currentPage === totalPages} className="flex h-11 w-11 items-center justify-center border border-[#b9812f]/45 text-[#34231a] transition-colors hover:bg-[#34231a] hover:text-white disabled:cursor-not-allowed disabled:opacity-35" aria-label="Page suivante"><ChevronRight className="h-4 w-4" /></button>
                  </nav>
                )}
              </>
            ) : (
              <div className="flex min-h-[420px] flex-col items-center justify-center border border-[#b9812f]/45 bg-white p-8 text-center">
                <div className="flex h-14 w-14 items-center justify-center border border-[#b9812f]/45 bg-[#fffaf2] text-[#b47720]"><BookOpen className="h-6 w-6" /></div>
                <h3 className="mt-6 font-poppins text-2xl font-extrabold uppercase tracking-[-0.03em] text-[#34231a]">Aucun article trouvé</h3>
                <p className="mt-3 max-w-sm font-poppins text-sm leading-relaxed text-[#735c4d]">Essayez de modifier votre recherche ou les filtres sélectionnés.</p>
                <button type="button" onClick={clearFilters} className="mt-7 inline-flex min-h-12 items-center gap-2 bg-[#34231a] px-6 font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#b47720]"><X className="h-4 w-4" />Réinitialiser les filtres</button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
