import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Explore seasonal lookbooks and permanent wardrobe edits by Maison Éléra.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-hairline pb-10">
        <p className="editorial-label text-stone">Lookbooks &amp; Edits</p>
        <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-7xl">
          Collections
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-stone">
          Each Maison Éléra capsule is conceived as an integrated architectural
          wardrobe—calibrated in color, proportion, and textile hand.
        </p>
      </div>

      <div className="mt-14 space-y-20">
        {COLLECTIONS.map((col, idx) => (
          <article
            key={col.slug}
            className="grid items-center gap-10 border-b border-hairline pb-20 last:border-b-0 last:pb-0 lg:grid-cols-12 lg:gap-16"
          >
            <div
              className={`lg:col-span-6 ${
                idx % 2 === 1 ? "lg:order-2" : "lg:order-1"
              }`}
            >
              <Link
                href={`/collections/${col.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden bg-offwhite"
              >
                <Image
                  src={col.image}
                  alt={col.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </Link>
            </div>

            <div
              className={`lg:col-span-6 ${
                idx % 2 === 1 ? "lg:order-1" : "lg:order-2"
              }`}
            >
              <p className="editorial-label text-champagne">{col.season}</p>
              <h2 className="editorial-display mt-4 text-4xl text-obsidian sm:text-5xl">
                {col.title}
              </h2>
              <p className="mt-5 font-serif text-2xl font-light text-charcoal">
                {col.tagline}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone">
                {col.description}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href={`/collections/${col.slug}`}
                  className="editorial-label inline-flex items-center gap-2 bg-obsidian px-7 py-4 text-ivory transition-colors hover:bg-charcoal"
                >
                  <span>Explore Lookbook</span>
                  <ArrowRight className="size-3.5" />
                </Link>
                <Link
                  href={`/shop?collection=${col.slug}`}
                  className="editorial-label inline-flex items-center border border-obsidian px-7 py-4 text-obsidian transition-colors hover:bg-offwhite"
                >
                  Filter in Shop
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
