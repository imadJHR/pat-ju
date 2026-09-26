"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Calendar,
  Clock,
  Facebook,
  Linkedin,
  Share2,
  Twitter,
} from "@/components/brand-icons";
import type { BlogPost } from "@/data/blog-posts";

interface BlogPostClientProps {
  post: BlogPost;
}

const formatBlogDate = (date: string) => {
  const parsedDate = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsedDate.getTime())) return date;

  return new Intl.DateTimeFormat("fr-FR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
};

export default function BlogPostClient({ post }: BlogPostClientProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const postTitle =
    typeof post.title === "string"
      ? post.title
      : post.title?.fr || "Article sans titre";
  const postExcerpt =
    typeof post.excerpt === "string" ? post.excerpt : post.excerpt?.fr || "";
  const postContent =
    typeof post.content === "string" ? post.content : post.content?.fr || "";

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

  const categoryLabels: Partial<Record<BlogPost["category"], string>> = {
    recipes: "Recettes",
    traditions: "Traditions",
    tips: "Conseils",
    news: "Actualités",
  };
  const categoryLabel = categoryLabels[post.category] || post.category;

  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf2] text-[#34231a]">
      <div className="border-b border-[#b9812f]/30 px-5 py-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-4">
          <Link href="/blog" className="group inline-flex min-h-10 items-center gap-2 font-poppins text-[10px] font-bold uppercase tracking-[0.12em] text-[#704717] transition-colors hover:text-[#b47720]">
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Retour au blog
          </Link>

          <button
            type="button"
            onClick={() => setIsBookmarked((current) => !current)}
            aria-label={isBookmarked ? "Retirer des favoris" : "Ajouter aux favoris"}
            aria-pressed={isBookmarked}
            className="flex h-10 w-10 items-center justify-center border border-[#b9812f]/45 text-[#704717] transition-colors hover:bg-[#34231a] hover:text-white"
          >
            {isBookmarked ? <BookmarkCheck className="h-4 w-4 fill-current" /> : <Bookmark className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <article>
        <header className="border-b border-[#b9812f]/30 px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
          <div className="mx-auto grid w-full max-w-[1600px] overflow-hidden border border-[#b9812f]/45 bg-[#fffaf2] lg:grid-cols-[52%_48%]">
            <div className="flex min-w-0 flex-col p-6 sm:p-10 lg:p-14">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#b9812f]/25 pb-5">
                <span className="border border-[#b9812f]/45 px-3 py-1.5 font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#704717]">{categoryLabel}</span>
                <span className="font-poppins text-[9px] font-semibold uppercase tracking-[0.14em] text-[#806b5e]">Journal Les Jumeaux</span>
              </div>

              <h1 className="mt-9 break-words font-poppins text-[clamp(2.5rem,5.7vw,6.4rem)] font-extrabold leading-[0.9] tracking-[-0.065em] text-[#34231a]">{postTitle}</h1>

              {postExcerpt && (
                <p className="mt-7 border-l-2 border-[#b9812f] pl-5 font-playfair text-lg italic leading-relaxed text-[#735c4d] sm:text-xl">{postExcerpt}</p>
              )}

              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-10 font-poppins text-[9px] font-semibold uppercase tracking-[0.08em] text-[#806b5e]">
                <span className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-[#b47720]" />{post.dateModified ? `Mis à jour le ${formatBlogDate(post.dateModified)}` : formatBlogDate(post.date)}</span>
                <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-[#b47720]" />{post.readTime} de lecture</span>
              </div>
            </div>

            <div className="relative min-h-[340px] border-t border-[#b9812f]/35 bg-[#f1eee9] sm:min-h-[520px] lg:min-h-[680px] lg:border-l lg:border-t-0">
              <Image src={post.image} alt={post.imageAlt} fill priority className="object-cover" sizes="(max-width: 1023px) 100vw, 48vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#34231a]/20 via-transparent to-transparent" />
              <span className="absolute bottom-5 left-5 border border-[#b9812f]/50 bg-[#fffaf2]/95 px-3 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.15em] text-[#704717] sm:bottom-7 sm:left-7">Tradition · Goût · Partage</span>
            </div>
          </div>
        </header>

        <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-24 xl:px-16">
          <div className="mx-auto grid w-full max-w-[1320px] gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div className="min-w-0">
              <div
                className="max-w-none font-poppins text-sm leading-relaxed text-[#735c4d] sm:text-base [&_a]:text-[#9d681f] [&_a]:underline [&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-[#b9812f] [&_blockquote]:bg-[#ead4af]/20 [&_blockquote]:px-6 [&_blockquote]:py-4 [&_h2]:mt-12 [&_h2]:border-t [&_h2]:border-[#b9812f]/25 [&_h2]:pt-9 [&_h2]:font-poppins [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:leading-tight [&_h2]:tracking-[-0.035em] [&_h2]:text-[#34231a] sm:[&_h2]:text-3xl [&_h3]:mt-9 [&_h3]:font-poppins [&_h3]:text-xl [&_h3]:font-extrabold [&_h3]:text-[#34231a] [&_li]:mt-2 [&_li]:pl-1 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_p]:mt-4 [&_p]:leading-[1.9] [&_strong]:text-[#34231a] [&_ul]:my-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
                dangerouslySetInnerHTML={{ __html: postContent }}
              />

              {post.tags && post.tags.length > 0 && (
                <div className="mt-12 border-t border-[#b9812f]/30 pt-6">
                  <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.18em] text-[#95672c]">Mots-clés</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="border border-[#b9812f]/40 bg-[#fffaf2] px-3 py-2 font-poppins text-[9px] font-bold uppercase tracking-[0.08em] text-[#704717]">#{tag}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
              <section className="border border-[#d7a34b]/35 bg-[#34231a] p-6 text-white sm:p-7">
                <div className="flex h-10 w-10 items-center justify-center border border-[#d7a34b]/45 text-[#efd49b]"><Share2 className="h-4 w-4" /></div>
                <h2 className="mt-8 font-poppins text-2xl font-extrabold uppercase tracking-[-0.035em]">Partager l&apos;article</h2>
                <p className="mt-3 font-poppins text-xs leading-relaxed text-[#e5d6c6]">Partagez cet article.</p>
                <div className="mt-6 grid gap-2">
                  <button type="button" onClick={() => handleShare("facebook")} className="flex min-h-11 items-center gap-3 border border-[#d7a34b]/35 px-4 font-poppins text-[9px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d7a34b] hover:text-[#34231a]"><Facebook className="h-4 w-4" />Facebook</button>
                  <button type="button" onClick={() => handleShare("twitter")} className="flex min-h-11 items-center gap-3 border border-[#d7a34b]/35 px-4 font-poppins text-[9px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d7a34b] hover:text-[#34231a]"><Twitter className="h-4 w-4" />Twitter</button>
                  <button type="button" onClick={() => handleShare("linkedin")} className="flex min-h-11 items-center gap-3 border border-[#d7a34b]/35 px-4 font-poppins text-[9px] font-bold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#d7a34b] hover:text-[#34231a]"><Linkedin className="h-4 w-4" />LinkedIn</button>
                </div>
              </section>

              <section className="border-t border-[#b9812f]/35 pt-6">
                <p className="font-poppins text-[9px] font-bold uppercase tracking-[0.16em] text-[#95672c]">À découvrir</p>
                {post.slug === "moroccan-tea-culture-pastries" ? (
                  <p className="mt-3 font-poppins text-sm leading-6 text-[#735c4d]">
                    Retrouvez la <Link href="/products/corne-de-gazelle" className="font-semibold text-[#704717] underline underline-offset-4 hover:text-[#b47720]">corne de gazelle</Link> évoquée dans cet article.
                  </p>
                ) : null}
                <Link href="/products" className="mt-4 inline-flex min-h-10 items-center border-b border-[#8e6228] font-poppins text-[10px] font-bold uppercase tracking-[0.1em] text-[#5c3d1d] hover:text-[#b47720]">
                  Explorer le catalogue
                </Link>
              </section>
            </aside>
          </div>
        </section>
      </article>
    </main>
  );
}
