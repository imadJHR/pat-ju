"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Share2,
  Facebook,
  Twitter,
  Linkedin,
  Bookmark,
  BookmarkCheck,
} from "lucide-react";
import type { BlogPost } from "@/data/blog-posts";

interface BlogPostClientProps {
  post: BlogPost;
}

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Récupérer le titre en français
  const postTitle =
    typeof post.title === "string"
      ? post.title
      : post.title?.fr || "Article sans titre";

  // Récupérer l'extrait en français
  const postExcerpt =
    typeof post.excerpt === "string"
      ? post.excerpt
      : post.excerpt?.fr || "";

  // Récupérer le contenu en français
  const postContent =
    typeof post.content === "string"
      ? post.content
      : post.content?.fr || "";

  const handleShare = (platform: "facebook" | "twitter" | "linkedin") => {
    if (typeof window === "undefined") return;

    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(postTitle);

    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case "linkedin":
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
        break;
    }

    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  };

  // Typage des labels de catégories
  const categoryLabels: Partial<Record<BlogPost["category"], string>> = {
    recipes: "Recettes",
    traditions: "Traditions",
    tips: "Conseils",
    news: "Actualités",
  };

  const categoryLabel =
    categoryLabels[post.category as BlogPost["category"]] || post.category;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header actions */}
        <div className="flex justify-between items-center mb-6">
          <Link href="/blog">
            <Button
              variant="ghost"
              className="group text-[#d4b05d] hover:text-[#d4b05d]/90 hover:bg-[#d4b05d]/10 rounded-full px-4 transition"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition" />
              Retour au Blog
            </Button>
          </Link>

          <div className="flex items-center gap-3">
            {/* Bookmark */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsBookmarked((prev) => !prev)}
              className="rounded-full hover:bg-[#d4b05d]/10 text-[#d4b05d]"
              aria-label={
                isBookmarked
                  ? "Retirer des favoris"
                  : "Ajouter aux favoris"
              }
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-5 w-5 fill-[#d4b05d]" />
              ) : (
                <Bookmark className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* MAIN ARTICLE */}
        <article className="max-w-4xl mx-auto w-full">
          {/* Article Header */}
          <header className="mb-10">
            <Badge className="mb-4 bg-[#d4b05d] text-white px-3 py-1 text-sm font-medium">
              {categoryLabel}
            </Badge>

            <h1 className="font-great-vibes text-4xl sm:text-5xl md:text-6xl text-[#d4b05d] mb-6 leading-tight">
              {postTitle}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" /> <span>{post.author}</span>
              </div>

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" /> <span>{post.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />{" "}
                <span>{post.readTime} min de lecture</span>
              </div>
            </div>

            {/* Excerpt */}
            {postExcerpt && (
              <div className="border-l-4 border-[#d4b05d] pl-4">
                <p className="font-playfair text-lg sm:text-xl text-muted-foreground italic">
                  {postExcerpt}
                </p>
              </div>
            )}
          </header>

          {/* Featured Image */}
          <div className="relative mb-10 h-64 sm:h-80 md:h-[28rem] rounded-xl overflow-hidden shadow-lg">
            <Image
              src={post.image}
              alt={postTitle}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 66vw"
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none mb-10 font-poppins leading-relaxed 
              prose-h2:text-[#d4b05d] prose-h3:text-[#d4b05d]
              prose-a:text-[#d4b05d] prose-a:underline hover:prose-a:no-underline
              prose-blockquote:border-l-[#d4b05d] prose-blockquote:bg-muted/50 prose-blockquote:px-4 prose-blockquote:rounded-r
              prose-li:marker:text-[#d4b05d]"
            dangerouslySetInnerHTML={{ __html: postContent }}
          />

          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="bg-[#e6d7c3] text-[#d4b05d] text-xs hover:bg-[#d4b05d] hover:text-white transition cursor-pointer"
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Share Section */}
          <Card className="mb-10 bg-gradient-to-r from-[#f8f2e6] to-[#e6d7c3] border-none shadow-md">
            <CardContent className="p-6">
              <h3 className="font-playfair text-lg font-semibold mb-4 flex items-center gap-3 text-[#d4b05d]">
                <Share2 className="h-5 w-5" />
                Partager cet article
              </h3>

              <div className="flex flex-wrap gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white border-[#d4b05d] text-[#d4b05d] hover:bg-[#d4b05d] hover:text-white rounded-full"
                  onClick={() => handleShare("facebook")}
                >
                  <Facebook className="h-4 w-4 mr-2" /> Facebook
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white border-[#d4b05d] text-[#d4b05d] hover:bg-[#d4b05d] hover:text-white rounded-full"
                  onClick={() => handleShare("twitter")}
                >
                  <Twitter className="h-4 w-4 mr-2" /> Twitter
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  className="bg-white border-[#d4b05d] text-[#d4b05d] hover:bg-[#d4b05d] hover:text-white rounded-full"
                  onClick={() => handleShare("linkedin")}
                >
                  <Linkedin className="h-4 w-4 mr-2" /> LinkedIn
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Author Bio */}
          <Card className="mb-10 bg-muted/30 border-none">
            <CardContent className="p-6 flex flex-col sm:flex-row items-start gap-6">
              <div className="relative w-20 h-20 rounded-full overflow-hidden">
                <Image
                  src="/placeholder-avatar.jpg"
                  alt={post.author}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">
                  À propos de {post.author}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Passionné(e) par la pâtisserie marocaine traditionnelle,{" "}
                  {post.author} partage depuis plus de 10 ans des recettes
                  authentiques et des techniques transmises de génération en
                  génération.
                </p>
              </div>
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  );
}
