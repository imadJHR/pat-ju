import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPostBySlug } from "@/data/blog-posts";
import BlogPostClient from "./BlogPostClient";
import { SITE_URL, siteUrl } from "@/lib/site";
import { BUSINESS_INFO } from "@/data/business";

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

  if (!post) notFound();

  const title =
    typeof post.title === "string" ? post.title : post.title?.fr ?? "";

  const excerpt =
    typeof post.excerpt === "string" ? post.excerpt : post.excerpt?.fr ?? "";
  const canonical = siteUrl(`/blog/${params.slug}`);
  const image = siteUrl(post.image);
  const seoTitle = post.seoTitle ?? `${title} | Les Jumeaux`;
  const description = post.metaDescription ?? excerpt;

  return {
    title: { absolute: seoTitle },
    description,
    alternates: { canonical },

    openGraph: {
      title: seoTitle,
      description,
      images: [image],
      type: "article",
      ...(post.dateModified ? { modifiedTime: post.dateModified } : {}),
      url: canonical,
      siteName: BUSINESS_INFO.name,
    },

    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description,
      images: [image],
    },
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

  const title = typeof post.title === "string" ? post.title : post.title.fr;
  const excerpt = typeof post.excerpt === "string" ? post.excerpt : post.excerpt.fr;
  const canonical = siteUrl(`/blog/${params.slug}`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: post.metaDescription ?? excerpt,
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: siteUrl(post.image),
    publisher: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.name,
    },
    ...(post.dateModified ? { dateModified: post.dateModified } : {}),
    inLanguage: "fr-MA",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogPostClient post={post} />
    </>
  );
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(post => ({ slug: post.slug }));
}
