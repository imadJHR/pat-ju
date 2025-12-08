import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/data/blog-posts";
import BlogPostClient from "./BlogPostClient";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

/* --------------------------------------------
   MÉTADONNÉES SEO – VERSION FR-ONLY
--------------------------------------------- */
export async function generateMetadata(
  props: BlogPostPageProps
): Promise<Metadata> {
  const params = await props.params;
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Article introuvable",
      description: "Cet article n'existe pas ou a été supprimé.",
    };
  }

  // --- FIX: Always convert multilingual fields → FR string ---
  const title =
    typeof post.title === "string" ? post.title : post.title?.fr ?? "";

  const excerpt =
    typeof post.excerpt === "string" ? post.excerpt : post.excerpt?.fr ?? "";

  return {
    title: `${title} | Pâtisseries Les Jumeaux`,
    description: excerpt,

    openGraph: {
      title,
      description: excerpt,
      images: [post.image],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `https://lesjumeaux.ma/blog/${params.slug}`,
      siteName: "Pâtisseries Les Jumeaux",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description: excerpt,
      images: [post.image],
    },

    keywords: post.tags?.join(", ") ?? "",
  };
}

/* --------------------------------------------
   PAGE ARTICLE DU BLOG – VERSION FR-ONLY
--------------------------------------------- */
export default async function BlogPostPage(props: BlogPostPageProps) {
  const params = await props.params;
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return <BlogPostClient post={post} />;
}
