"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { EditorialReveal, MagneticButton } from "@/components/animations/reveal";
import { GsapParallaxFrame } from "@/components/animations/gsap-parallax";

export function FeaturedCollectionSection() {
  const autumnEdit = COLLECTIONS[0];

  return (
    <section
      aria-labelledby="featured-collection-heading"
      className="border-b border-[#2C2A29] bg-[#0F0E0D] py-20 text-[#FAF8F5] lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12">
        <div className="lg:col-span-6">
          <GsapParallaxFrame className="aspect-[3/4] w-full bg-[#2C2A29]" speed={46}>
            <div className="relative h-full w-full">
              <Image
                src={autumnEdit.image}
                alt={autumnEdit.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </GsapParallaxFrame>
        </div>

        <div className="lg:col-span-6 lg:pl-6">
          <EditorialReveal>
            <p className="editorial-label text-[#C5A880]">
              Seasonal Campaign · {autumnEdit.season}
            </p>
            <h2
              id="featured-collection-heading"
              className="editorial-display mt-5 text-5xl text-[#FAF8F5] sm:text-6xl lg:text-7xl"
            >
              THE AUTUMN
              <br />
              <span className="italic">EDIT</span>
            </h2>
            <p className="mt-6 max-w-lg font-serif text-2xl font-light leading-relaxed text-[#E8DFD5]">
              {autumnEdit.tagline}
            </p>
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-[#FAF8F5]/75">
              {autumnEdit.description}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-white/15 py-6 text-xs">
              <div>
                <p className="editorial-label text-[#C5A880]">Key Textiles</p>
                <p className="mt-2 text-[#FAF8F5]/85">
                  780gsm Double-Faced Wool &amp; Four-Ply Cashmere
                </p>
              </div>
              <div>
                <p className="editorial-label text-[#C5A880]">Color Study</p>
                <p className="mt-2 text-[#FAF8F5]/85">
                  Warm Camel, Charcoal &amp; Chalk Ivory
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-5">
              <MagneticButton>
                <Link
                  href={`/collections/${autumnEdit.slug}`}
                  className="editorial-label inline-flex items-center gap-3 bg-[#FAF8F5] px-8 py-4 text-[#0F0E0D] transition-colors hover:bg-[#C5A880]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </MagneticButton>
              <Link
                href="/shop?collection=the-autumn-edit"
                className="editorial-label border-b border-white/40 pb-1 text-[#FAF8F5]/85 hover:border-[#C5A880] hover:text-[#C5A880]"
              >
                Shop Featured Pieces
              </Link>
            </div>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
