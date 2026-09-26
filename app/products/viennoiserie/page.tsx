import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryLanding } from "../_components/category-landing";
import { getProductCategoryBySlug, getProductCategoryMetadata } from "@/lib/product-categories";

type CategoryPageProps = {
  searchParams: Promise<{ page?: string }>;
};

const category = getProductCategoryBySlug("viennoiserie");

export async function generateMetadata({ searchParams }: CategoryPageProps): Promise<Metadata> {
  if (!category) return {};
  const params = await searchParams;
  return getProductCategoryMetadata(category, Number(params.page) || 1);
}

export default async function CategoryPage({ searchParams }: CategoryPageProps) {
  if (!category) notFound();
  const params = await searchParams;
  return <CategoryLanding category={category} requestedPage={Number(params.page) || 1} />;
}
