export interface EditorialArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  publishDate: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  pullQuote: string;
  content: string[];
  featuredProductSlugs: string[];
}

export const EDITORIAL_ARTICLES: EditorialArticle[] = [
  {
    id: "art-01",
    slug: "the-language-of-minimalism",
    title: "The Language of Minimalism",
    category: "Design Philosophy",
    readingTime: "5 min read",
    publishDate: "October 2026",
    author: "Claire Moreau, Creative Director",
    excerpt:
      "When ornament disappears, every millimeter of seam, shoulder pitch, and textile weight becomes the entire conversation.",
    image: "/images/editorial-minimalism.jpg",
    imageAlt: "Model in sculpted camel wool coat inside a sunlit limestone colonnade",
    pullQuote:
      "True restraint is never absence—it is the discipline to keep only what elevates the human silhouette.",
    content: [
      "Inside the Maison Éléra studio in Paris, every garment begins not with a sketch of decoration, but with a question of proportion: how does wool respond when a shoulder seam is shifted by four millimeters, or when a lapel folds without fusible stiffness?",
      "Minimalism has too often been mistaken for austerity. In our atelier, removing excess hardware and decorative stitching serves an opposite purpose—to invite touch, light, and movement to take precedence.",
      "Consider our double-faced virgin wool. Because two layers of fabric are woven together and hand-split at the edges before being invisibly stitched back together, the coat possesses identical poise on its interior as on its exterior. There is nothing to hide behind lining.",
      "When you dress in pieces governed by quiet architectural clarity, clothing stops competing for attention and begins framing presence.",
    ],
    featuredProductSlugs: ["the-sculpted-wool-coat", "signature-silk-shirt"],
  },
  {
    id: "art-02",
    slug: "the-modern-art-of-tailoring",
    title: "The Modern Art of Tailoring",
    category: "Tailoring Craft",
    readingTime: "6 min read",
    publishDate: "October 2026",
    author: "Lorenzo Ferretti, Head of Tailoring",
    excerpt:
      "Exploring half-canvas construction, Super 140s merino drape, and why contemporary suiting feels as effortless as knitwear.",
    image: "/images/editorial-tailoring.jpg",
    imageAlt: "Architectural charcoal wool tailoring in warm directional studio light",
    pullQuote:
      "A great jacket should hold its silhouette on the hanger, yet feel almost weightless across the collarbone.",
    content: [
      "Traditional tailoring relied on rigid padding to impose geometry onto the wearer. Contemporary life demands a gentler intelligence: garments that command formal structure while accommodating spontaneous motion.",
      "For the Élan Tailored Blazer, our patternmakers pair a featherlight horsehair chest canvas with high-twist Super 140s merino wool woven in Biella. Over days of wear, that canvas subtly conforms to the wearer's posture.",
      "Paired with pleated wide-leg flannel trousers cut with a five-centimeter blind hem allowance, modern tailoring becomes modular—equally natural with a crisp mulberry silk shirt or bare over four-ply cashmere.",
    ],
    featuredProductSlugs: ["elan-tailored-blazer", "the-modern-trouser"],
  },
  {
    id: "art-03",
    slug: "a-study-in-timeless-elegance",
    title: "A Study in Timeless Elegance",
    category: "Materials & Provenance",
    readingTime: "4 min read",
    publishDate: "September 2026",
    author: "Helen Laurent, Textile Archivist",
    excerpt:
      "From Scottish teasel-brushed cashmere to French vegetable-tanned box calfskin: tracing the natural fibers that age with grace.",
    image: "/images/editorial-timeless.jpg",
    imageAlt: "Double-faced ivory and sandstone cashmere scarf arranged on travertine",
    pullQuote:
      "Longevity is the highest expression of luxury; a material worth keeping only improves over decades.",
    content: [
      "Synthetic shortcuts fade or tire within seasons. Natural fibers—when combed, spun, and finished patiently—develop patina and softness that reward years of ownership.",
      "Our reversible cashmere scarves are washed in soft highland spring water and brushed with dried natural teasel heads, lifting a subtle halo that insulates without bulk.",
      "Similarly, the full-grain box calfskin chosen for the Atelier Leather Tote resists surface cracking while acquiring a luminous depth around the handles and gussets as it travels with its owner.",
    ],
    featuredProductSlugs: ["double-faced-cashmere-scarf", "atelier-leather-tote"],
  },
  {
    id: "art-04",
    slug: "the-new-season-an-editorial-perspective",
    title: "The New Season: An Editorial Perspective",
    category: "Campaign Essay",
    readingTime: "7 min read",
    publishDate: "September 2026",
    author: "Maison Éléra Editorial Desk",
    excerpt:
      "Inside The Autumn Edit: travertine shadows, warm camel silhouettes, and a return to tactile serenity.",
    image: "/images/editorial-new-season.jpg",
    imageAlt: "Woman walking through sunlit travertine colonnade in warm ivory coat",
    pullQuote:
      "The Autumn Edit is conceived like an architectural gallery—where light, stone, and fabric share the same quiet rhythm.",
    content: [
      "Photographed under late-afternoon European sunlight across travertine colonnades, our Autumn / Winter 2026 campaign examines how garments converse with architecture.",
      "Instead of seasonal novelty, this season distills ten hero silhouettes: an elongated camel wool overcoat, oatmeal ribbed cashmere, charcoal suiting, champagne bias silk, and sculptural black leather accessories.",
      "Each piece shares a calibrated palette so that any garment drawn from the closet harmonizes effortlessly with the next.",
    ],
    featuredProductSlugs: ["essential-cashmere-knit", "sovereign-cashmere-overcoat"],
  },
];

export function getArticleBySlug(slug: string): EditorialArticle | undefined {
  return EDITORIAL_ARTICLES.find((a) => a.slug === slug);
}
