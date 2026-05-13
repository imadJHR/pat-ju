"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoroccanDivider } from "@/components/moroccan-divider";
import {
  Calendar,
  User,
  Search,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getAllBlogPosts } from "@/data/blog-posts";
import { motion } from "framer-motion";

/* --------------------
  SKELETON LOADING
-------------------- */
const PostCardSkeleton = () => (
  <Card className="overflow-hidden rounded-3xl border border-[#cbad8c]/20">
    <div className="bg-[#cbad8c]/10 h-48 w-full animate-pulse"></div>
    <CardContent className="p-6">
      <div className="bg-[#cbad8c]/10 h-5 w-3/4 rounded-md mb-4 animate-pulse"></div>
      <div className="space-y-2">
        <div className="bg-[#cbad8c]/10 h-4 w-full rounded-md animate-pulse"></div>
        <div className="bg-[#cbad8c]/10 h-4 w-full rounded-md animate-pulse"></div>
        <div className="bg-[#cbad8c]/10 h-4 w-2/3 rounded-md animate-pulse"></div>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="bg-[#cbad8c]/10 h-4 w-1/4 rounded-md animate-pulse"></div>
        <div className="bg-[#cbad8c]/10 h-4 w-1/4 rounded-md animate-pulse"></div>
      </div>
      <div className="bg-[#cbad8c]/10 h-10 w-full rounded-full mt-4 animate-pulse"></div>
    </CardContent>
  </Card>
);

export default function BlogPage() {
  const allPosts = getAllBlogPosts();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const POSTS_PER_PAGE = 6;

  /* --------------------
    LOADING SIMULATION
  -------------------- */
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 400);
    return () => clearTimeout(timer);
  }, []);

  /* --------------------
    FILTERS
  -------------------- */
  const filteredPosts = allPosts.filter((post) => {
    const term = searchQuery.toLowerCase();
    const matchesText =
      post.title.fr.toLowerCase().includes(term) ||
      post.excerpt.fr.toLowerCase().includes(term);

    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;

    return matchesText && matchesCategory;
  });

  /* --------------------
    PAGINATION
  -------------------- */
  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const featuredPost = allPosts.length > 0 ? allPosts[0] : null;

  /* --------------------
    CONSTANTS FR
  -------------------- */

  const categories = [
    { key: "all", label: "Toutes les catégories" },
    { key: "recipes", label: "Recettes" },
    { key: "traditions", label: "Traditions" },
    { key: "tips", label: "Conseils" },
    { key: "news", label: "Actualités" },
  ];

  /* --------------------
    HANDLERS
  -------------------- */

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setCurrentPage(1);
  };

  const handleCategory = (key: string) => {
    setSelectedCategory(key);
    setCurrentPage(1);
  };

  const handlePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* --------------------
    UI
  -------------------- */

  return (
    <div className="min-h-screen bg-white">

      {/* ---------------- HEADER ---------------- */}
      <header className="relative overflow-hidden bg-gradient-to-b from-[#cbad8c]/5 to-white pt-24 sm:pt-28 pb-12 sm:pb-16">
        {/* Background Decorations */}
        <div className="absolute left-0 top-0 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#cbad8c]/10 blur-3xl" />

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-8 flex items-center gap-2 font-poppins text-sm text-neutral-600">
            <Link href="/" className="transition-colors hover:text-[#cbad8c]">
              Accueil
            </Link>
            <span>/</span>
            <span className="font-medium text-[#cbad8c]">Blog</span>
          </nav>

          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cbad8c]/30 bg-white/80 px-5 py-2.5 font-poppins text-sm font-semibold text-[#8b7355] shadow-sm backdrop-blur-sm"
            >
              <Sparkles className="h-4 w-4 fill-[#cbad8c] text-[#cbad8c]" />
              Découvertes Gourmandes
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-3 font-playfair text-4xl font-semibold text-neutral-900 sm:text-5xl lg:text-6xl"
            >
              Notre Blog
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6 font-great-vibes text-3xl text-[#cbad8c] sm:text-4xl"
            >
              Traditions & Saveurs
            </motion.p>

            <MoroccanDivider className="mb-6" />

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mx-auto max-w-3xl font-poppins text-base leading-relaxed text-neutral-600 sm:text-lg"
            >
              Découvrez les secrets de la pâtisserie marocaine, nos recettes ancestrales et notre héritage culinaire transmis de génération en génération.
            </motion.p>
          </div>
        </div>
      </header>

      {/* ---------------- CONTENT ---------------- */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">

        {/* SEARCH */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12"
        >
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#cbad8c]/50 h-4 w-4" />
            <Input
              placeholder="Rechercher un article..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-full border-[#cbad8c]/20 bg-white pl-10 font-poppins text-sm focus-visible:ring-[#cbad8c]"
            />
          </div>

          {(searchQuery || selectedCategory !== "all") && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearFilters}
              className="font-poppins text-sm text-[#cbad8c] hover:bg-[#cbad8c]/5"
            >
              <X className="mr-1 h-4 w-4" />
              Réinitialiser
            </Button>
          )}
        </motion.div>

        {/* FEATURED POST */}
        {featuredPost &&
          !searchQuery &&
          selectedCategory === "all" &&
          currentPage === 1 && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-16"
            >
              <div className="mb-6 flex items-center gap-3">
                <h2 className="font-playfair text-3xl font-semibold text-neutral-900">
                  À la une
                </h2>
                <div className="h-0.5 flex-1 bg-gradient-to-r from-[#cbad8c] to-transparent"></div>
              </div>

              <Card className="group grid md:grid-cols-2 overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm hover:shadow-lg transition-all">
                <div className="relative w-full min-h-[300px] md:min-h-[400px]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title.fr}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>

                <div className="p-6 sm:p-8 flex flex-col justify-center">
                  <Badge className="rounded-full bg-[#cbad8c]/10 px-4 py-1.5 font-poppins text-xs text-[#8b7355] hover:bg-[#cbad8c]/20 w-fit mb-4">
                    {categories.find((c) => c.key === featuredPost.category)
                      ?.label || featuredPost.category}
                  </Badge>

                  <h3 className="font-playfair text-2xl sm:text-3xl font-semibold text-neutral-900 mb-3">
                    {featuredPost.title.fr}
                  </h3>

                  <p className="font-poppins text-neutral-600 mb-6 line-clamp-3">
                    {featuredPost.excerpt.fr}
                  </p>

                  <div className="flex items-center gap-6 font-poppins text-sm text-neutral-500 mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" /> {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> {featuredPost.date}
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`}>
                    <Button className="group rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90">
                      Lire l&apos;article
                      <ArrowRight className="h-4 w-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.section>
          )}

        <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* ---------------- SIDEBAR ---------------- */}
          <aside className="lg:col-span-1 space-y-8">

            {/* Categories */}
            <Card className="overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm">
              <CardHeader className="border-b border-[#cbad8c]/10 bg-gradient-to-r from-[#cbad8c]/5 to-transparent p-5">
                <CardTitle className="font-playfair text-xl text-neutral-900">
                  Catégories
                </CardTitle>
              </CardHeader>

              <CardContent className="p-5 space-y-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.key}
                    variant={selectedCategory === cat.key ? "default" : "ghost"}
                    onClick={() => handleCategory(cat.key)}
                    className={`w-full justify-start rounded-full font-poppins text-sm transition-all ${
                      selectedCategory === cat.key
                        ? "bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-sm"
                        : "text-neutral-600 hover:bg-[#cbad8c]/5 hover:text-[#8b7355]"
                    }`}
                  >
                    {cat.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card className="overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm">
              <CardHeader className="border-b border-[#cbad8c]/10 bg-gradient-to-r from-[#cbad8c]/5 to-transparent p-5">
                <CardTitle className="font-playfair text-xl text-neutral-900">
                  Articles récents
                </CardTitle>
              </CardHeader>

              <CardContent className="p-5 space-y-4">
                {allPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <div className="flex gap-3 items-center rounded-xl p-2 transition-colors hover:bg-[#cbad8c]/5">
                      <div className="w-16 h-16 relative rounded-xl overflow-hidden shrink-0 ring-2 ring-[#cbad8c]/10">
                        <Image
                          src={post.image}
                          alt={post.title.fr}
                          fill
                          className="object-cover transition-transform group-hover:scale-110"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-poppins font-semibold text-sm text-neutral-900 line-clamp-2 group-hover:text-[#cbad8c] transition-colors">
                          {post.title.fr}
                        </h4>
                        <p className="font-poppins text-xs text-neutral-500 mt-1">
                          {post.date}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </aside>

          {/* ---------------- MAIN POSTS ---------------- */}
          <div className="lg:col-span-3">

            {isLoading ? (
              <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
              </div>
            ) : paginatedPosts.length > 0 ? (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="grid sm:grid-cols-2 gap-6 lg:gap-8"
                >
                  {paginatedPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <Card className="group h-full flex flex-col overflow-hidden rounded-3xl border border-[#cbad8c]/20 bg-white shadow-sm hover:shadow-lg transition-all hover:-translate-y-1">
                        <div className="relative w-full h-52">
                          <Image
                            src={post.image}
                            alt={post.title.fr}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />

                          <Link
                            href={`/blog/${post.slug}`}
                            className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"
                          />

                          <Badge className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-poppins text-xs text-[#8b7355] backdrop-blur-sm">
                            {categories.find((c) => c.key === post.category)?.label}
                          </Badge>
                        </div>

                        <CardContent className="p-6 flex flex-col flex-1">
                          <h2 className="font-playfair text-xl font-semibold text-neutral-900 mb-3 line-clamp-2">
                            <Link
                              href={`/blog/${post.slug}`}
                              className="hover:text-[#cbad8c] transition-colors"
                            >
                              {post.title.fr}
                            </Link>
                          </h2>

                          <p className="font-poppins text-neutral-600 text-sm mb-4 line-clamp-3 flex-grow">
                            {post.excerpt.fr}
                          </p>

                          <div className="flex justify-between items-center font-poppins text-xs text-neutral-500 mt-auto pt-4 border-t border-[#cbad8c]/10">
                            <span className="flex items-center gap-2">
                              <User className="h-3.5 w-3.5" /> {post.author}
                            </span>

                            <span className="flex items-center gap-2">
                              <Calendar className="h-3.5 w-3.5" /> {post.date}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </motion.div>

                {/* PAGINATION */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-12">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePage(currentPage - 1)}
                      disabled={currentPage === 1}
                      className="h-10 w-10 rounded-full border-[#cbad8c]/30 bg-white hover:border-[#cbad8c] hover:bg-[#cbad8c]/5 disabled:opacity-50"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                      let pageNum;
                      if (totalPages <= 5) {
                        pageNum = i + 1;
                      } else if (currentPage <= 3) {
                        pageNum = i + 1;
                      } else if (currentPage >= totalPages - 2) {
                        pageNum = totalPages - 4 + i;
                      } else {
                        pageNum = currentPage - 2 + i;
                      }

                      return (
                        <Button
                          key={pageNum}
                          variant="outline"
                          size="icon"
                          onClick={() => handlePage(pageNum)}
                          className={`h-10 w-10 rounded-full font-poppins text-sm font-semibold transition-all ${
                            currentPage === pageNum
                              ? "border-[#cbad8c] bg-gradient-to-r from-[#cbad8c] to-[#b89968] text-white shadow-md hover:opacity-90"
                              : "border-[#cbad8c]/30 bg-white text-neutral-700 hover:border-[#cbad8c] hover:bg-[#cbad8c]/5"
                          }`}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className="h-10 w-10 rounded-full border-[#cbad8c]/30 bg-white hover:border-[#cbad8c] hover:bg-[#cbad8c]/5 disabled:opacity-50"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              /* NO RESULTS */
              <div className="flex flex-col items-center justify-center text-center min-h-[400px] rounded-3xl border border-[#cbad8c]/20 bg-white p-8">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#cbad8c]/10">
                  <BookOpen className="h-8 w-8 text-[#cbad8c]" />
                </div>
                <h3 className="font-playfair text-2xl font-semibold text-neutral-900 mb-2">
                  Aucun article trouvé
                </h3>
                <p className="font-poppins text-neutral-600 mb-6 max-w-sm">
                  Essayez de modifier votre recherche ou les filtres sélectionnés.
                </p>

                <Button
                  onClick={handleClearFilters}
                  className="rounded-full bg-gradient-to-r from-[#cbad8c] to-[#b89968] font-poppins font-semibold text-white shadow-md hover:opacity-90"
                >
                  <X className="h-4 w-4 mr-2" />
                  Réinitialiser les filtres
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}