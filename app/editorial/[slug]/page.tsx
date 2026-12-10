import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { EDITORIAL_ARTICLES, getArticleBySlug } from "@/data/articles";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";

export function generateStaticParams() {
  return EDITORIAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Essay Not Found" };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} | MAISON ÉLÉRA Journal`,
      description: article.excerpt,
      images: [{ url: article.image, alt: article.imageAlt }],
    },
  };
}

export default async function EditorialArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const featuredProducts = PRODUCTS.filter((p) =>
    article.featuredProductSlugs.includes(p.slug)
  );

  return (
    <article className="bg-ivory">
      <header className="mx-auto max-w-4xl px-4 pt-12 pb-10 text-center sm:px-8 lg:pt-20">
        <Link
          href="/editorial"
          className="editorial-label text-stone hover:text-obsidian"
        >
          ← Back to Editorial Journal
        </Link>

        <div className="mt-8 flex items-center justify-center gap-3 text-[11px] tracking-[0.2em] uppercase text-stone">
          <span>{article.category}</span>
          <span>·</span>
          <span>{article.readingTime}</span>
          <span>·</span>
          <span>{article.publishDate}</span>
        </div>

        <h1 className="editorial-display mt-5 text-4xl text-obsidian sm:text-6xl lg:text-7xl">
          {article.title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl font-serif text-xl font-light text-stone sm:text-2xl">
          {article.excerpt}
        </p>
        <p className="mt-6 text-xs tracking-[0.16em] uppercase text-charcoal">
          By {article.author}
        </p>
      </header>

      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-offwhite">
          <Image
            src={article.image}
            alt={article.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-8 lg:py-20">
        <blockquote className="mb-10 border-l-2 border-champagne pl-6 font-serif text-2xl italic leading-relaxed text-obsidian sm:text-3xl">
          &ldquo;{article.pullQuote}&rdquo;
        </blockquote>

        <div className="space-y-6 text-base leading-[1.85] text-charcoal">
          {article.content.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      {featuredProducts.length > 0 && (
        <section className="border-t border-hairline bg-offwhite py-16 lg:py-24">
          <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="editorial-label text-stone">
                  Featured in This Essay
                </p>
                <h2 className="editorial-display mt-2 text-3xl text-obsidian sm:text-4xl">
                  Shop the Silhouettes
                </h2>
              </div>
              <Link
                href="/shop"
                className="editorial-label text-stone hover:text-obsidian"
              >
                Explore All →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {featuredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
