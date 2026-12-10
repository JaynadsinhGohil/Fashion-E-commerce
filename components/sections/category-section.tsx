"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_TILES } from "@/data/collections";
import { EditorialReveal, ImageMaskReveal } from "@/components/animations/reveal";

export function CategorySection() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="border-b border-hairline bg-offwhite py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal>
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-stone">
                Curated Disciplines
              </p>
              <h2
                id="categories-heading"
                className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
              >
                Shop by Category
              </h2>
            </div>
            <Link
              href="/shop"
              className="editorial-label border-b border-obsidian pb-1 text-obsidian hover:border-champagne hover:text-champagne"
            >
              Browse Full Catalog →
            </Link>
          </div>
        </EditorialReveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORY_TILES.map((tile, idx) => (
            <ImageMaskReveal key={tile.id} delay={idx * 0.05}>
              <Link
                href={tile.href}
                className="group relative block aspect-[3/4] overflow-hidden bg-beige"
              >
                <Image
                  src={tile.image}
                  alt={tile.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0D]/75 via-[#0F0E0D]/15 to-transparent transition-opacity duration-500 group-hover:opacity-90" />

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-[#FAF8F5]">
                  <div>
                    <p className="editorial-label text-[#C5A880]">
                      {tile.subtitle}
                    </p>
                    <h3 className="mt-2 font-serif text-3xl font-light tracking-tight">
                      {tile.title}
                    </h3>
                  </div>
                  <span className="flex size-10 items-center justify-center border border-white/35 bg-black/20 backdrop-blur-xs transition-all duration-300 group-hover:border-[#FAF8F5] group-hover:bg-[#FAF8F5] group-hover:text-[#0F0E0D]">
                    <ArrowUpRight className="size-4 stroke-[1.5]" />
                  </span>
                </div>
              </Link>
            </ImageMaskReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
