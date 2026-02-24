import { client } from "@/sanity/lib/client";
import { categoriesQuery, postsQuery } from "@/sanity/lib/queries";
import { ShopPage } from "@/components/shop/ShopPage";
import type { Category, Post } from "@/sanity/lib/types";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category: categorySlug } = await searchParams;

  const [categories, posts] = await Promise.all([
    client.fetch<Category[]>(categoriesQuery),
    client.fetch<Post[]>(postsQuery),
  ]);

  return (
    <ShopPage
      categories={categories}
      posts={posts}
      selectedCategorySlug={categorySlug}
    />
  );
}
