import { groq } from 'next-sanity'

export const categoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title,
    "slug": slug.current
  }
`

export const postsQuery = groq`
  *[_type == "post"] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    image,
    price,
    "categories": categories[]-> {
      _id,
      title,
      "slug": slug.current
    }
  }
`

export const postsByCategoryQuery = groq`
  *[_type == "post" && $categorySlug in categories->slug.current] | order(publishedAt desc) {
    _id,
    title,
    "slug": slug.current,
    image,
    price,
    "categories": categories[]-> {
      _id,
      title,
      "slug": slug.current
    }
  }
`
