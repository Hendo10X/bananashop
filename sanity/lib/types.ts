import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

export interface Category {
  _id: string;
  title: string;
  slug: string;
}

export interface Post {
  _id: string;
  title: string;
  slug: string;
  image?: SanityImageSource | null;
  price?: number | null;
  categories?: Category[] | null;
}
