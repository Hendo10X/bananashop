"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import type { Category, Post } from "@/sanity/lib/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ShopPageProps {
  categories: Category[];
  posts: Post[];
  selectedCategorySlug?: string;
}

export function ShopPage({
  categories,
  posts,
  selectedCategorySlug,
}: ShopPageProps) {
  const filteredPosts =
    selectedCategorySlug && selectedCategorySlug.length > 0
      ? posts.filter((post) =>
          post.categories?.some((c) => c.slug === selectedCategorySlug)
        )
      : posts;
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleProductClick = (post: Post) => {
    setSelectedPost(post);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div className="flex min-h-screen bg-white font-sans">
      {/* Sidebar */}
      <aside className="flex w-56 flex-col bg-white px-6 py-8">
        <Link href="/" className="mb-10 flex items-center gap-2">
          <Image
            src="/Bannashop.svg"
            alt="THEBANANASHOP"
            width={160}
            height={24}
            priority
            className="h-6 w-auto"
          />
        </Link>

        <nav
          className="group/categories flex flex-1 flex-col gap-1"
          role="navigation"
          aria-label="Product categories"
        >
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/?category=${category.slug}`}
              className="category-link block py-1.5 text-sm font-medium text-zinc-900 transition-opacity duration-300 ease-out group-hover/categories:opacity-40 hover:opacity-100!"
            >
              {category.title}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="mt-auto text-sm font-medium text-zinc-900 transition-opacity duration-300 ease-out hover:opacity-70"
        >
          Login
        </Link>
      </aside>

      {/* Main content - Product grid */}
      <main className="flex-1 overflow-auto p-8">
        <div
          key={selectedCategorySlug ?? "all"}
          data-category-content
          data-product-grid
          className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7"
        >
          {filteredPosts.map((post) => (
            <button
              key={post._id}
              type="button"
              onClick={() => handleProductClick(post)}
              data-product-cell
              className="group flex flex-col items-center justify-center overflow-hidden rounded-none bg-white p-2 focus:outline-none focus:ring-2 focus:ring-zinc-300 focus:ring-offset-2"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-zinc-50">
                {post.image ? (
                  <Image
                    src={urlFor(post.image).width(200).height(200).quality(92).url()}
                    alt={post.title}
                    fill
                    quality={92}
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-zinc-400">
                    <span className="text-sm">No image</span>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Product modal */}
      <AlertDialog
        open={modalOpen}
        onOpenChange={(open) => {
          setModalOpen(open);
          if (!open) setSelectedPost(null);
        }}
      >
        <AlertDialogContent className="max-w-md sm:max-w-lg duration-300 ease-out">
          <AlertDialogHeader className="flex flex-col items-center">
            {selectedPost && (
              <>
                <AlertDialogMedia className="mb-0 flex size-auto justify-center overflow-hidden rounded-md bg-zinc-50 p-0">
                  {selectedPost.image ? (
                    <Image
                      src={urlFor(selectedPost.image).width(200).height(200).quality(92).url()}
                      alt={selectedPost.title}
                      width={200}
                      height={200}
                      quality={92}
                      className="aspect-square object-cover"
                    />
                  ) : (
                    <div className="flex aspect-square w-full items-center justify-center bg-zinc-100 text-zinc-400">
                      No image
                    </div>
                  )}
                </AlertDialogMedia>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <AlertDialogTitle className="text-left text-base font-semibold">
                    {selectedPost.title}
                  </AlertDialogTitle>
                  <span className="text-lg font-semibold text-zinc-900">
                    {selectedPost.price != null
                      ? `$${selectedPost.price.toFixed(2)}`
                      : "—"}
                  </span>
                </div>
              </>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-row gap-2 sm:justify-end">
            <AlertDialogCancel>Close</AlertDialogCancel>
            <AlertDialogAction onClick={handleCloseModal}>
              Buy Now
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
