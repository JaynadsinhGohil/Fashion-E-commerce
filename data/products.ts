export type ProductCategory =
  | "Clothing"
  | "Bags"
  | "Shoes"
  | "Accessories";

export type ProductGender = "Women" | "Men" | "Unisex";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  objectPosition?: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  subtitle: string;
  price: number;
  category: ProductCategory;
  gender: ProductGender;
  collectionSlug: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
  badge?: string;
  colors: ProductColor[];
  sizes: string[];
  images: ProductImage[];
  description: string;
  details: string[];
  materialCare: string[];
  shippingReturns: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "elera-001",
    slug: "the-sculpted-wool-coat",
    sku: "ME-AW26-011",
    name: "The Sculpted Wool Coat",
    subtitle: "Double-Faced Virgin Wool",
    price: 1890,
    category: "Clothing",
    gender: "Women",
    collectionSlug: "the-autumn-edit",
    isNewArrival: true,
    isBestSeller: true,
    badge: "New Arrival",
    colors: [
      { name: "Warm Camel", hex: "#C2A687" },
      { name: "Deep Obsidian", hex: "#141312" },
      { name: "Chalk Ivory", hex: "#EFECE6" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/product-sculpted-wool-coat.jpg",
        alt: "The Sculpted Wool Coat in Warm Camel worn over ivory wool trousers",
      },
      {
        src: "/images/detail-coat-lapel.jpg",
        alt: "Close-up of notched lapel and hand-finished seam on The Sculpted Wool Coat",
      },
      {
        src: "/images/hero-campaign.jpg",
        alt: "The Sculpted Wool Coat styled in a sunlit travertine architectural colonnade",
      },
    ],
    description:
      "Cut from 780gsm Italian double-faced virgin wool, The Sculpted Wool Coat balances architectural shoulder structure with a fluid, unlined drape that moves effortlessly with the body.",
    details: [
      "Relaxed architectural silhouette with gently cinched waist seam",
      "Hand-split, invisible-stitched double-faced construction",
      "Notched lapels, concealed horn button closure, and welt flap pockets",
      "Tailored in our Milan partner workshop",
    ],
    materialCare: [
      "100% Virgin Wool (Biella, Italy)",
      "Unlined interior with silk-bound shoulder seams",
      "Specialist dry clean only; steam gently on reverse",
    ],
    shippingReturns:
      "Complimentary insured express delivery on orders over $500. Returns accepted within 14 days in unworn original condition with garment bag intact.",
  },
  {
    id: "elera-002",
    slug: "elan-tailored-blazer",
    sku: "ME-AW26-014",
    name: "Élan Tailored Blazer",
    subtitle: "Super 140s Charcoal Barathea",
    price: 1420,
    category: "Clothing",
    gender: "Women",
    collectionSlug: "atelier-essentials",
    isNewArrival: true,
    isBestSeller: true,
    badge: "House Signature",
    colors: [
      { name: "Anthracite Charcoal", hex: "#353331" },
      { name: "Deep Obsidian", hex: "#11100F" },
      { name: "Sandstone", hex: "#D6C8B8" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        src: "/images/product-elan-blazer.jpg",
        alt: "Élan Tailored Blazer in Anthracite Charcoal styled over an ivory silk camisole",
      },
      {
        src: "/images/detail-blazer-tailoring.jpg",
        alt: "Architectural pocket and lapel tailoring detail of Élan Tailored Blazer",
      },
      {
        src: "/images/autumn-edit.jpg",
        alt: "Élan Tailored Blazer layered in The Autumn Edit campaign",
      },
    ],
    description:
      "Defined by a razor-sharp shoulder line and elongated single-breasted front, the Élan Tailored Blazer brings quiet masculine precision to everyday feminine tailoring.",
    details: [
      "Elongated single-breasted two-button silhouette",
      "Half-canvas chest construction for natural drape and longevity",
      "Horn buttons, working four-button surgeon cuffs, and double back vent",
      "Full cupro bemberg lining in warm champagne",
    ],
    materialCare: [
      "100% Super 140s Merino Wool; Lining: 100% Cupro",
      "Specialist dry clean only",
      "Store on wide-contoured cedar hanger",
    ],
    shippingReturns:
      "Complimentary express courier delivery. Complimentary garment alterations available at our Paris and New York salons.",
  },
  {
    id: "elera-003",
    slug: "signature-silk-shirt",
    sku: "ME-ES26-004",
    name: "Signature Silk Shirt",
    subtitle: "22-Momme Mulberry Silk Twill",
    price: 680,
    category: "Clothing",
    gender: "Women",
    collectionSlug: "atelier-essentials",
    isNewArrival: true,
    isBestSeller: false,
    badge: "New Arrival",
    colors: [
      { name: "Warm Ivory", hex: "#F3EDE2" },
      { name: "Champagne", hex: "#D5BFA0" },
      { name: "Deep Black", hex: "#121110" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/product-silk-shirt.jpg",
        alt: "Signature Silk Shirt in Warm Ivory paired with deep black tailored trousers",
      },
      {
        src: "/images/detail-silk-drape.jpg",
        alt: "Liquid drape and mother-of-pearl cuff detail of the Signature Silk Shirt",
      },
    ],
    description:
      "Woven from heavyweight 22-momme mulberry silk with a matte-lustre finish, the Signature Silk Shirt drapes with liquid poise from morning appointments into evening.",
    details: [
      "Concealed placket with genuine smoked mother-of-pearl buttons",
      "Relaxed dropped shoulder and elongated French-inspired cuffs",
      "Curved shirttail hem designed for effortless tucking",
    ],
    materialCare: [
      "100% Grade-6A Mulberry Silk (Como, Italy)",
      "Hand wash cold or dry clean with delicate silk care",
    ],
    shippingReturns:
      "Arrives folded in acid-free archival tissue within a reusable linen dust pouch.",
  },
  {
    id: "elera-004",
    slug: "essential-cashmere-knit",
    sku: "ME-AW26-022",
    name: "Essential Cashmere Knit",
    subtitle: "Four-Ply Inner Mongolian Cashmere",
    price: 790,
    category: "Clothing",
    gender: "Unisex",
    collectionSlug: "the-autumn-edit",
    isNewArrival: true,
    isBestSeller: true,
    badge: "Best Seller",
    colors: [
      { name: "Oatmeal Melange", hex: "#DFD5C7" },
      { name: "Espresso", hex: "#382D26" },
      { name: "Charcoal", hex: "#43403D" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      {
        src: "/images/product-cashmere-knit.jpg",
        alt: "Essential Cashmere Knit in Oatmeal Melange with relaxed ribbed turtleneck",
      },
      {
        src: "/images/detail-cashmere-texture.jpg",
        alt: "Close-up of four-ply ribbed cashmere texture on Essential Cashmere Knit",
      },
    ],
    description:
      "Knitted from lofty four-ply combed cashmere yarns, this generously proportioned turtleneck envelops the silhouette in weightless warmth and tactile serenity.",
    details: [
      "Relaxed saddle-shoulder silhouette with wide ribbed funnel neck",
      "Linked seams finished by hand for frictionless comfort",
      "Deep ribbed cuffs and hem engineered to retain shape",
    ],
    materialCare: [
      "100% Traceable Inner Mongolian Cashmere",
      "Hand wash cold using neutral wool wash; dry flat away from direct heat",
    ],
    shippingReturns:
      "Complimentary express shipping. Includes a cedarwood garment comb for seasonal care.",
  },
  {
    id: "elera-005",
    slug: "atelier-leather-tote",
    sku: "ME-BG26-001",
    name: "Atelier Leather Tote",
    subtitle: "Full-Grain Box Calfskin",
    price: 2250,
    category: "Bags",
    gender: "Women",
    collectionSlug: "atelier-essentials",
    isNewArrival: true,
    isBestSeller: true,
    badge: "Iconic Piece",
    colors: [
      { name: "Deep Black", hex: "#141312" },
      { name: "Warm Cognac", hex: "#7C583E" },
      { name: "Stone Ivory", hex: "#E6DFD3" },
    ],
    sizes: ["One Size"],
    images: [
      {
        src: "/images/product-atelier-tote.jpg",
        alt: "Atelier Leather Tote in Deep Black resting on a travertine plinth",
      },
      {
        src: "/images/detail-tote-hardware.jpg",
        alt: "Brushed champagne-gold side clasp and saddlery stitching on the Atelier Leather Tote",
      },
    ],
    description:
      "Architectural restraint rendered in vegetable-tanned box calfskin. Hand-painted edges, gusseted side belts, and custom brushed champagne-gold hardware create an heirloom companion.",
    details: [
      "Structured gusset silhouette with adjustable belted side straps",
      "Suede-lined interior with zipped folio compartment and slip pocket",
      "Custom palladium-brushed champagne-gold lock bars and protective base feet",
      "Dimensions: 36 cm × 27 cm × 15 cm",
    ],
    materialCare: [
      "100% French Box Calfskin; Lining: Lambskin Suede",
      "Condition sparingly with neutral leather balm; store stuffed in cotton dust bag",
    ],
    shippingReturns:
      "Complimentary insured signature-required courier delivery in a protective presentation box.",
  },
  {
    id: "elera-006",
    slug: "the-modern-trouser",
    sku: "ME-ES26-009",
    name: "The Modern Trouser",
    subtitle: "High-Waisted Flannel Wool",
    price: 840,
    category: "Clothing",
    gender: "Women",
    collectionSlug: "the-autumn-edit",
    isNewArrival: true,
    isBestSeller: true,
    badge: "New Arrival",
    colors: [
      { name: "Slate Charcoal", hex: "#3B3937" },
      { name: "Chalk Ivory", hex: "#EFEAE1" },
      { name: "Deep Obsidian", hex: "#151413" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/product-modern-trouser.jpg",
        alt: "The Modern Trouser in Slate Charcoal with double front pleats and wide leg",
      },
      {
        src: "/images/product-leather-loafer.jpg",
        alt: "Full-length drape of The Modern Trouser over black leather loafers",
      },
    ],
    description:
      "Tailored with an elongated high rise, deep double pleats, and a fluid wide leg that pools cleanly over minimalist leather footwear.",
    details: [
      "High-waisted architectural waistband with horn side-tab adjusters",
      "Pressed centre-front creases and deep side-seam pockets",
      "Generous 5 cm internal hem allowance for bespoke length tailoring",
    ],
    materialCare: [
      "100% Brushed Virgin Wool Flannel",
      "Dry clean only; press with damp linen cloth",
    ],
    shippingReturns:
      "Complimentary express shipping and 14-day returns in original unworn condition.",
  },
  {
    id: "elera-007",
    slug: "lumiere-bias-silk-dress",
    sku: "ME-EV26-002",
    name: "Luminous Bias Silk Dress",
    subtitle: "Liquid Satin Evening Column",
    price: 1650,
    category: "Clothing",
    gender: "Women",
    collectionSlug: "evening-silhouettes",
    isNewArrival: false,
    isBestSeller: true,
    badge: "Evening Edit",
    colors: [
      { name: "Champagne Ivory", hex: "#E5D8C5" },
      { name: "Midnight Ink", hex: "#161618" },
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [
      {
        src: "/images/product-evening-dress.jpg",
        alt: "Luminous Bias Silk Dress in Champagne Ivory cut on the true bias",
      },
    ],
    description:
      "Cut on the true 45-degree bias from luminous double-faced silk charmeuse, this evening column dress skims the form without constriction and catches ambient light like liquid alabaster.",
    details: [
      "True bias cut with delicate rouleau straps and clean cowl neckline",
      "French-seamed interior with weighted ankle hem",
      "Zero zippers — slips effortlessly over the silhouette",
    ],
    materialCare: [
      "100% Double-Faced Mulberry Silk Satin",
      "Specialist silk dry clean only",
    ],
    shippingReturns:
      "Delivered on a padded satin hanger inside a breathable cotton evening garment cover.",
  },
  {
    id: "elera-008",
    slug: "palais-calfskin-loafer",
    sku: "ME-SH26-005",
    name: "Signature Calfskin Loafer",
    subtitle: "Blake-Stitched Italian Leather",
    price: 920,
    category: "Shoes",
    gender: "Unisex",
    collectionSlug: "atelier-essentials",
    isNewArrival: false,
    isBestSeller: true,
    badge: "Craftsmanship",
    colors: [
      { name: "Deep Black", hex: "#141312" },
      { name: "Deep Espresso", hex: "#3A2820" },
    ],
    sizes: ["37", "38", "39", "40", "41", "42", "43"],
    images: [
      {
        src: "/images/product-leather-loafer.jpg",
        alt: "Signature Calfskin Loafer in Deep Black crafted from supple Italian leather",
      },
      {
        src: "/images/product-modern-trouser.jpg",
        alt: "Signature Calfskin Loafer styled with wide-leg charcoal wool trousers",
      },
    ],
    description:
      "Hand-lasted in Tuscany from supple aniline calfskin, this loafer features a sculpted almond toe, recessed penny strap, and flexible Blake-stitched leather sole.",
    details: [
      "Supple unlined collar that molds rapidly to the foot",
      "Hand-burnished leather sole with subtle rubber heel insert",
      "Cushioned calfskin footbed with debossed Maison Éléra crest",
    ],
    materialCare: [
      "100% Italian Calfskin Upper & Lining; Leather Sole",
      "Insert cedar shoe trees after wear; polish with black cream wax",
    ],
    shippingReturns:
      "Includes individual flannel travel bags and complimentary size exchange.",
  },
  {
    id: "elera-009",
    slug: "double-faced-cashmere-scarf",
    sku: "ME-AC26-007",
    name: "Double-Faced Cashmere Scarf",
    subtitle: "Reversible Ivory & Sandstone",
    price: 460,
    category: "Accessories",
    gender: "Unisex",
    collectionSlug: "the-autumn-edit",
    isNewArrival: false,
    isBestSeller: false,
    badge: "Giftable Icon",
    colors: [
      { name: "Ivory / Sandstone", hex: "#EAE2D4" },
      { name: "Charcoal / Slate", hex: "#4D4A47" },
    ],
    sizes: ["One Size"],
    images: [
      {
        src: "/images/product-cashmere-scarf.jpg",
        alt: "Double-Faced Cashmere Scarf draped in warm ivory and sandstone tones",
      },
      {
        src: "/images/editorial-timeless.jpg",
        alt: "Detail of twisted fringe and brushed cashmere finish",
      },
    ],
    description:
      "Generously proportioned as both scarf and travel shawl, woven on heritage shuttle looms with a signature rippled teasel finish and hand-twisted fringes.",
    details: [
      "Generous dimensions: 210 cm × 55 cm",
      "Reversible two-tone weave in warm ivory and sandstone",
      "Hand-knotted tassel fringe",
    ],
    materialCare: [
      "100% Scottish-Milled Cashmere",
      "Dry clean only; air between wears",
    ],
    shippingReturns:
      "Presented in our signature ribbon-tied ivory archive box.",
  },
  {
    id: "elera-010",
    slug: "sovereign-cashmere-overcoat",
    sku: "ME-MN26-003",
    name: "Sovereign Cashmere Overcoat",
    subtitle: "Menswear Architectural Outerwear",
    price: 2480,
    category: "Clothing",
    gender: "Men",
    collectionSlug: "the-autumn-edit",
    isNewArrival: false,
    isBestSeller: false,
    badge: "Menswear",
    colors: [
      { name: "Deep Charcoal", hex: "#282726" },
      { name: "Camel", hex: "#B99A77" },
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [
      {
        src: "/images/category-men.jpg",
        alt: "Sovereign Cashmere Overcoat in Deep Charcoal styled over cream knitwear",
      },
      {
        src: "/images/autumn-edit.jpg",
        alt: "Tailored wool-cashmere coat texture in soft natural light",
      },
    ],
    description:
      "An heirloom menswear overcoat tailored with softly structured raglan shoulders, deep storm welt pockets, and substantial cashmere-wool warmth.",
    details: [
      "Three-button concealed horn closure with generous notch lapel",
      "Full breathable silk-twill sleeve lining",
      "Twin interior passport and eyewear pockets",
    ],
    materialCare: [
      "85% Virgin Wool, 15% Cashmere",
      "Specialist dry clean only",
    ],
    shippingReturns:
      "Complimentary express courier shipping and garment cover included.",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category ||
        p.collectionSlug === product.collectionSlug)
  ).slice(0, limit);
}
