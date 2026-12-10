export interface Collection {
  slug: string;
  title: string;
  season: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface CategoryTile {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  imageAlt: string;
}

export const COLLECTIONS: Collection[] = [
  {
    slug: "the-autumn-edit",
    title: "THE AUTUMN EDIT",
    season: "Autumn / Winter 2026",
    tagline: "Architectural warmth in virgin wool, cashmere, and sculpted stone hues.",
    description:
      "An exploration of proportion and tactile stillness. The Autumn Edit pairs floor-sweeping double-faced coats with four-ply combed cashmere and fluid menswear tailoring in warm camel, charcoal, and chalk ivory.",
    image: "/images/autumn-edit.jpg",
    imageAlt: "Model in deep charcoal coat and ivory cashmere knit for The Autumn Edit",
  },
  {
    slug: "atelier-essentials",
    title: "SIGNATURE ESSENTIALS",
    season: "Permanent Wardrobe",
    tagline: "The enduring foundations of the Maison Éléra silhouette.",
    description:
      "Seasonless tailoring, heavyweight mulberry silk shirting, box-calfskin leather goods, and Blake-stitched footwear designed to compose a serene, lifelong wardrobe.",
    image: "/images/category-women.jpg",
    imageAlt: "Woman walking through limestone colonnade in ivory trench coat",
  },
  {
    slug: "evening-silhouettes",
    title: "EVENING SILHOUETTES",
    season: "Nocturne Capsule",
    tagline: "Liquid bias-cut silk and understated nocturnal restraint.",
    description:
      "Crafted for candlelit spaces and quiet entrances. Double-faced silk charmeuse and sharply tailored wool meet effortless drape without ornamentation.",
    image: "/images/product-evening-dress.jpg",
    imageAlt: "Champagne ivory bias-cut silk satin evening dress",
  },
];

export const CATEGORY_TILES: CategoryTile[] = [
  {
    id: "women",
    title: "Women",
    subtitle: "Sculpted Tailoring & Silk",
    href: "/shop?gender=Women",
    image: "/images/category-women.jpg",
    imageAlt: "Maison Éléra Womenswear collection in warm ivory",
  },
  {
    id: "men",
    title: "Men",
    subtitle: "Architectural Outerwear",
    href: "/shop?gender=Men",
    image: "/images/category-men.jpg",
    imageAlt: "Maison Éléra Menswear cashmere overcoat",
  },
  {
    id: "clothing",
    title: "Clothing",
    subtitle: "Coats, Blazers & Knitwear",
    href: "/shop?category=Clothing",
    image: "/images/product-sculpted-wool-coat.jpg",
    imageAlt: "Maison Éléra ready-to-wear sculpted camel wool coat",
  },
  {
    id: "bags",
    title: "Bags",
    subtitle: "French Box Calfskin",
    href: "/shop?category=Bags",
    image: "/images/product-atelier-tote.jpg",
    imageAlt: "Maison Éléra Atelier Leather Tote on travertine",
  },
  {
    id: "shoes",
    title: "Shoes",
    subtitle: "Blake-Stitched Footwear",
    href: "/shop?category=Shoes",
    image: "/images/product-leather-loafer.jpg",
    imageAlt: "Maison Éléra Signature Calfskin Loafers",
  },
  {
    id: "accessories",
    title: "Accessories",
    subtitle: "Scottish Cashmere & Silk",
    href: "/shop?category=Accessories",
    image: "/images/product-cashmere-scarf.jpg",
    imageAlt: "Maison Éléra Double-Faced Cashmere Scarf",
  },
];

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
