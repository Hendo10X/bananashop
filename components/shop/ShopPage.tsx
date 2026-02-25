"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { urlFor } from "@/sanity/lib/image";
import type { Category, Post } from "@/sanity/lib/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
} from "@/components/ui/alert-dialog";
import { X } from "lucide-react";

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
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);

  const handleProductClick = (post: Post) => {
    setSelectedPost(post);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedPost(null);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans md:flex-row">
      {/* Sidebar - on mobile: top, vertical categories; on desktop: left sidebar */}
      <aside className="flex w-full flex-col bg-white px-6 py-6 md:w-56 md:py-8">
        <Link href="/" className="mb-6 flex items-center gap-2 md:mb-10">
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
          className="group/categories flex flex-row flex-wrap gap-x-4 gap-y-1 md:flex-1 md:flex-col md:flex-nowrap md:gap-x-0"
          role="navigation"
          aria-label="Product categories"
        >
          {categories.map((category) => (
            <Link
              key={category._id}
              href={`/?category=${category.slug}`}
              className="category-link block py-1.5 text-sm font-medium text-zinc-900 transition-opacity duration-200 group-hover/categories:opacity-40 hover:opacity-100!"
            >
              {category.title}
            </Link>
          ))}
        </nav>

        <Link
          href="/login"
          className="mt-4 text-sm font-medium text-zinc-900 transition-opacity hover:opacity-70 md:mt-auto"
        >
          Login
        </Link>
      </aside>

      {/* Main content - Product grid */}
      <main className="flex-1 overflow-auto p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7">
          {filteredPosts.map((post) => {
            const isHovered = hoveredProductId === post._id;
            const isBlurred =
              hoveredProductId !== null && !isHovered;
            return (
              <motion.button
                key={post._id}
                type="button"
                onClick={() => handleProductClick(post)}
                onMouseEnter={() => setHoveredProductId(post._id)}
                onMouseLeave={() => setHoveredProductId(null)}
                animate={{
                  filter: isBlurred ? "blur(6px)" : "blur(0px)",
                }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col items-center justify-center overflow-hidden rounded-none bg-white p-2 focus:outline-none focus:ring-2 focus:ring-zinc-300"
              >
              <div className="relative aspect-square w-full overflow-hidden bg-zinc-50">
                {post.image ? (
                  <Image
                    src={urlFor(post.image).width(200).height(200).quality(92).url()}
                    alt={post.title}
                    fill
                    quality={92}
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
                    className="object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-100 text-zinc-400">
                    <span className="text-sm">No image</span>
                  </div>
                )}
              </div>
            </motion.button>
            );
          })}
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
        <AlertDialogContent className="max-w-[min(320px,calc(100%-2rem))] border-0 p-0 shadow-xl sm:max-w-md md:max-w-lg">
          {selectedPost && (
            <>
              {/* Close icon - top right */}
              <AlertDialogCancel
                variant="ghost"
                size="icon"
                className="absolute right-2 top-2 z-10 size-8 rounded-md bg-zinc-100/90 text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 sm:right-3 sm:top-3 sm:size-9 sm:rounded-lg"
                aria-label="Close"
              >
                <X className="size-5" />
              </AlertDialogCancel>

              {/* Product card layout - image top, details below */}
              <div className="flex flex-col">
                <div className="relative aspect-4/3 overflow-hidden rounded-t-lg bg-zinc-100 sm:rounded-t-xl">
                  {selectedPost.image ? (
                    <Image
                      src={urlFor(selectedPost.image)
                        .width(500)
                        .height(375)
                        .quality(92)
                        .url()}
                      alt={selectedPost.title}
                      fill
                      quality={92}
                      sizes="(max-width: 640px) 100vw, 500px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-zinc-400">
                      No image
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-3 rounded-b-lg p-4 pt-3 sm:gap-4 sm:rounded-b-xl sm:p-6 sm:pt-4">
                  <div className="text-center">
                    <h3 className="text-base font-bold text-zinc-900 sm:text-xl">
                      {selectedPost.title}
                    </h3>
                    {selectedPost.categories && selectedPost.categories.length > 0 && (
                      <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                        {selectedPost.categories.map((c) => c.title).join(" · ")}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-900 sm:px-4 sm:py-2 sm:text-sm">
                      {selectedPost.price != null
                        ? `$${selectedPost.price.toFixed(2)}`
                        : "—"}
                    </span>
                    <AlertDialogAction
                      onClick={handleCloseModal}
                      className="flex shrink-0 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white hover:bg-zinc-800 sm:rounded-xl sm:px-5 sm:py-2.5 sm:text-sm"
                      aria-label="Buy now"
                    >
                      Buy now
                    </AlertDialogAction>
                  </div>
                </div>
              </div>
            </>
          )}
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
