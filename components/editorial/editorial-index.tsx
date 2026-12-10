"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_ARTICLES } from "@/data/articles";

export function EditorialIndex() {
  const categories = useMemo(
    () => [
      "All",
      ...Array.from(new Set(EDITORIAL_ARTICLES.map((a) => a.category))),
    ],
    []
  );
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(
    () =>
      selectedCategory === "All"
        ? EDITORIAL_ARTICLES
        : EDITORIAL_ARTICLES.filter((a) => a.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-20">
      <div className="border-b border-hairline pb-10">
        <p className="editorial-label text-stone">
          The Maison Éléra Journal
        </p>
        <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-7xl">
          Editorial
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone">
          Perspectives on minimalist proportion, Italian tailoring, natural
          textiles, and contemporary elegance.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`border px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                selectedCategory === cat
                  ? "border-obsidian bg-obsidian text-ivory"
                  : "border-hairline bg-offwhite text-charcoal hover:border-obsidian"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-14 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {filtered.map((article) => (
          <article key={article.id} className="group">
            <Link href={`/editorial/${article.slug}`} className="block">
              <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-stone">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                  <span>·</span>
                  <span>{article.publishDate}</span>
                </div>
                <h2 className="mt-3 font-serif text-3xl font-light text-obsidian transition-colors group-hover:text-champagne">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone">
                  {article.excerpt}
                </p>
                <span className="editorial-label mt-5 inline-flex items-center gap-2 border-b border-obsidian pb-1 text-obsidian">
                  <span>Read Essay</span>
                  <ArrowRight className="size-3.5" />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
