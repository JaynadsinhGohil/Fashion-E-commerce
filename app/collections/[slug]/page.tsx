import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/products/product-card";

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };

  return {
    title: collection.title,
    description: collection.description,
  };
}

export default async function CollectionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const pieces = PRODUCTS.filter((p) => p.collectionSlug === collection.slug);

  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-offwhite py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
          <div className="lg:col-span-6">
            <Link
              href="/collections"
              className="editorial-label text-stone hover:text-obsidian"
            >
              ← All Collections
            </Link>
            <p className="editorial-label mt-6 text-champagne">
              {collection.season}
            </p>
            <h1 className="editorial-display mt-3 text-5xl text-obsidian sm:text-6xl lg:text-7xl">
              {collection.title}
            </h1>
            <p className="mt-5 font-serif text-2xl font-light text-charcoal">
              {collection.tagline}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone">
              {collection.description}
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] overflow-hidden bg-beige">
              <Image
                src={collection.image}
                alt={collection.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mb-10 flex items-end justify-between border-b border-hairline pb-6">
          <h2 className="font-serif text-3xl font-light text-obsidian">
            Curated Pieces ({pieces.length})
          </h2>
          <Link
            href="/shop"
            className="editorial-label text-stone hover:text-obsidian"
          >
            View Full Catalog →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {pieces.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </section>
    </div>
  );
}
