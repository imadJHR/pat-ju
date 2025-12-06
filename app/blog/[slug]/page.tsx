import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getBlogPostBySlug } from "@/data/blog-posts"
import BlogPostClient from "./BlogPostClient"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

/* --------------------------------------------
   MÉTADONNÉES SEO – VERSION FR-ONLY
--------------------------------------------- */
export async function generateMetadata(
  { params }: BlogPostPageProps
): Promise<Metadata> {
  
  const post = getBlogPostBySlug(params.slug)

  if (!post) {
    return {
      title: "Article introuvable",
      description: "Cet article n'existe pas ou a été supprimé.",
    }
  }

  return {
    title: `${post.title} | Pâtisseries Les Jumeaux`,
    description: post.excerpt,

    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url: `https://lesjumeaux.ma/blog/${params.slug}`,
      siteName: "Pâtisseries Les Jumeaux",
    },

    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },

    keywords: post.tags.join(", "),
  }
}

/* --------------------------------------------
   PAGE ARTICLE DU BLOG – VERSION FR-ONLY
--------------------------------------------- */
export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = getBlogPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return <BlogPostClient post={post} />
}
