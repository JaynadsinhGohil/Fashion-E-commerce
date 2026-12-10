"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { EDITORIAL_ARTICLES } from "@/data/articles";
import { EditorialReveal, ImageMaskReveal } from "@/components/animations/reveal";

export function EditorialSection() {
  const [leadArticle, ...secondaryArticles] = EDITORIAL_ARTICLES;

  return (
    <section
      aria-labelledby="editorial-heading"
      className="border-b border-hairline bg-ivory py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <EditorialReveal>
          <div className="flex flex-col items-start justify-between gap-6 border-b border-hairline pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-label text-stone">
                The Fashion Journal
              </p>
              <h2
                id="editorial-heading"
                className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
              >
                Editorial
              </h2>
            </div>

            <Link
              href="/editorial"
              className="editorial-label inline-flex items-center gap-2 border-b border-obsidian pb-1 text-obsidian transition-colors hover:border-champagne hover:text-champagne"
            >
              <span>Read All Essays</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </EditorialReveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {leadArticle && (
            <div className="lg:col-span-6">
              <ImageMaskReveal>
                <Link
                  href={`/editorial/${leadArticle.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
                    <Image
                      src={leadArticle.image}
                      alt={leadArticle.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6">
                    <div className="flex items-center gap-3 text-[11px] tracking-[0.18em] uppercase text-stone">
                      <span>{leadArticle.category}</span>
                      <span>·</span>
                      <span>{leadArticle.readingTime}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl font-light text-obsidian transition-colors group-hover:text-champagne sm:text-4xl">
                      {leadArticle.title}
                    </h3>
                    <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone">
                      {leadArticle.excerpt}
                    </p>
                    <span className="editorial-label mt-5 inline-flex items-center gap-2 border-b border-obsidian pb-1 text-obsidian">
                      <span>Read Essay</span>
                      <ArrowRight className="size-3" />
                    </span>
                  </div>
                </Link>
              </ImageMaskReveal>
            </div>
          )}

          <div className="flex flex-col justify-between divide-y divide-hairline border-y border-hairline lg:col-span-6">
            {secondaryArticles.map((article, idx) => (
              <EditorialReveal key={article.id} delay={idx * 0.08}>
                <Link
                  href={`/editorial/${article.slug}`}
                  className="group grid grid-cols-12 items-center gap-5 py-6 first:pt-0 last:pb-0 lg:py-5 lg:first:pt-4 lg:last:pb-4"
                >
                  <div className="col-span-4 sm:col-span-3">
                    <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
                      <Image
                        src={article.image}
                        alt={article.imageAlt}
                        fill
                        sizes="180px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  <div className="col-span-8 sm:col-span-9">
                    <div className="flex items-center gap-2.5 text-[10px] tracking-[0.18em] uppercase text-stone">
                      <span>{article.category}</span>
                      <span>·</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h3 className="mt-2 font-serif text-xl font-normal text-obsidian transition-colors group-hover:text-champagne sm:text-2xl">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-stone">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
