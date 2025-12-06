"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Calendar,
  User,
  Search,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
  BookOpen,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getAllBlogPosts } from "@/data/blog-posts";

/* --------------------
  SKELETON LOADING
-------------------- */
const PostCardSkeleton = () => (
  <Card className="overflow-hidden">
    <div className="bg-muted h-48 w-full animate-pulse"></div>
    <CardContent className="p-6">
      <div className="bg-muted h-5 w-3/4 rounded-md mb-4 animate-pulse"></div>
      <div className="space-y-2">
        <div className="bg-muted h-4 w-full rounded-md animate-pulse"></div>
        <div className="bg-muted h-4 w-full rounded-md animate-pulse"></div>
        <div className="bg-muted h-4 w-2/3 rounded-md animate-pulse"></div>
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="bg-muted h-4 w-1/4 rounded-md animate-pulse"></div>
        <div className="bg-muted h-4 w-1/4 rounded-md animate-pulse"></div>
      </div>
      <div className="bg-muted h-10 w-full rounded-md mt-4 animate-pulse"></div>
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
    window.scrollTo({ top: 0 });
  };

  /* --------------------
    UI
  -------------------- */

  return (
    <div className="min-h-screen bg-background">

      {/* ---------------- HEADER ---------------- */}
      <header className="bg-gradient-to-r from-amber-50/50 via-stone-50 to-amber-50/50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-great-vibes text-5xl md:text-7xl text-[#d4b05d] mb-4">
            Notre Blog
          </h1>
          <p className="font-playfair text-xl text-muted-foreground max-w-2xl mx-auto">
            Découvrez les secrets de la pâtisserie marocaine et notre héritage culinaire.
          </p>
        </div>
      </header>

      {/* ---------------- CONTENT ---------------- */}
      <main className="container mx-auto px-4 py-16">

        {/* SEARCH */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-12">
          <div className="relative w-full md:max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Rechercher un article..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div>
        </div>

        {/* FEATURED POST */}
        {featuredPost &&
          !searchQuery &&
          selectedCategory === "all" &&
          currentPage === 1 && (
            <section className="mb-16">
              <h2 className="text-3xl font-playfair font-bold mb-6 border-b-2 border-[#d4b05d] pb-2 inline-block">
                À la une
              </h2>

              <Card className="grid md:grid-cols-2 overflow-hidden shadow-lg hover:shadow-xl transition-all border border-transparent hover:border-amber-200">
                <div className="relative w-full min-h-[300px]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title.fr}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-8 flex flex-col justify-center">
                  <Badge className="bg-[#d4b05d] text-white w-fit mb-4">
                    {categories.find((c) => c.key === featuredPost.category)
                      ?.label || featuredPost.category}
                  </Badge>

                  <h3 className="font-playfair text-3xl font-bold mb-3">
                    {featuredPost.title.fr}
                  </h3>

                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    {featuredPost.excerpt.fr}
                  </p>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" /> {featuredPost.author}
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" /> {featuredPost.date}
                    </div>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`}>
                    <Button className="group bg-[#d4b05d] hover:bg-[#d4b05d]/90 text-white">
                      Lire plus
                      <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </section>
          )}

        <div className="grid lg:grid-cols-4 gap-12">
          
          {/* ---------------- SIDEBAR ---------------- */}
          <aside className="lg:col-span-1 space-y-8">

            <Card className="bg-transparent border-none shadow-none">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="font-playfair text-xl border-b pb-2">
                  Catégories
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 space-y-2">
                {categories.map((cat) => (
                  <Button
                    key={cat.key}
                    variant={selectedCategory === cat.key ? "default" : "ghost"}
                    onClick={() => handleCategory(cat.key)}
                    className={`w-full justify-start transition-all ${
                      selectedCategory === cat.key
                        ? "bg-[#d4b05d] text-white"
                        : "hover:bg-amber-50/50"
                    }`}
                  >
                    {cat.label}
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Recent Posts */}
            <Card className="bg-transparent border-none shadow-none">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="font-playfair text-xl border-b pb-2">
                  Articles récents
                </CardTitle>
              </CardHeader>

              <CardContent className="p-0 space-y-4">
                {allPosts.slice(0, 3).map((post) => (
                  <Link
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <div className="flex gap-4 items-center p-2 rounded-md hover:bg-amber-50/50">
                      <div className="w-16 h-16 relative rounded-md overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title.fr}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform"
                        />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-[#d4b05d]">
                          {post.title.fr}
                        </h4>
                        <p className="text-xs text-muted-foreground">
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
              <div className="grid md:grid-cols-2 gap-8">
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
                <PostCardSkeleton />
              </div>
            ) : paginatedPosts.length > 0 ? (
              <>
                <div className="grid md:grid-cols-2 gap-8">
                  {paginatedPosts.map((post) => (
                    <Card
                      key={post.id}
                      className="group transition-all hover:shadow-xl hover:-translate-y-1 overflow-hidden"
                    >
                      <div className="relative w-full h-52">
                        <Image
                          src={post.image}
                          alt={post.title.fr}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                        />

                        <Link
                          href={`/blog/${post.slug}`}
                          className="absolute inset-0 bg-black/10"
                        />

                        <Badge className="absolute top-4 left-4 bg-[#d4b05d] text-white">
                          {categories.find((c) => c.key === post.category)?.label}
                        </Badge>
                      </div>

                      <CardContent className="p-6 flex flex-col">
                        <h2 className="font-playfair text-xl font-bold mb-3 line-clamp-2">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-[#d4b05d]"
                          >
                            {post.title.fr}
                          </Link>
                        </h2>

                        <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">
                          {post.excerpt.fr}
                        </p>

                        <div className="flex justify-between text-sm text-muted-foreground mt-auto pt-4 border-t">
                          <span className="flex items-center gap-2">
                            <User className="h-4 w-4" /> {post.author}
                          </span>

                          <span className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" /> {post.date}
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* PAGINATION */}
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-4 mt-12">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePage(currentPage - 1)}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>

                    <span className="text-sm font-medium">
                      Page {currentPage} sur {totalPages}
                    </span>

                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handlePage(currentPage + 1)}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </>
            ) : (
              /* NO RESULTS */
              <div className="flex flex-col items-center justify-center text-center h-[300px] bg-stone-50/50 rounded-lg">
                <BookOpen className="h-16 w-16 text-muted-foreground mb-4" />
                <h3 className="text-2xl font-playfair font-bold mb-2">
                  Aucun article trouvé
                </h3>
                <p className="text-muted-foreground mb-6 max-w-sm">
                  Essayez de modifier la recherche ou les filtres.
                </p>

                <Button
                  onClick={handleClearFilters}
                  className="bg-[#d4b05d] hover:bg-[#d4b05d]/90 text-white"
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
