"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  EditorialReveal,
  ImageMaskReveal,
  MagneticButton,
} from "@/components/animations/reveal";

export function BrandStorySection() {
  return (
    <section
      aria-labelledby="brand-story-heading"
      className="border-b border-hairline bg-offwhite py-20 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <EditorialReveal>
              <p className="editorial-label text-stone">
                Philosophy &amp; Craftsmanship
              </p>
              <h2
                id="brand-story-heading"
                className="editorial-display mt-4 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
              >
                Crafted for the
                <br />
                <span className="italic">Art of Living.</span>
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-charcoal sm:text-base">
                Maison Éléra was founded on a singular conviction: true luxury
                resides in quiet permanence. Each garment is sculpted around
                natural posture, unhurried Italian and Parisian tailoring, and
                fibers chosen to deepen in beauty across decades.
              </p>

              <div className="mt-10 space-y-5 border-t border-hairline pt-8">
                <div>
                  <h3 className="editorial-label text-obsidian">
                    01 · Architectural Proportion
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone">
                    Patterned on living form rather than rigid blocks, yielding
                    silhouettes with effortless poise.
                  </p>
                </div>
                <div>
                  <h3 className="editorial-label text-obsidian">
                    02 · Traceable Natural Fibers
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone">
                    Double-faced Biella virgin wool, Grade-6A Como silk, and
                    four-ply Scottish and Mongolian cashmere.
                  </p>
                </div>
                <div>
                  <h3 className="editorial-label text-obsidian">
                    03 · Hand-Finished Longevity
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone">
                    Generous seam allowances and invisible hand-splitting invite
                    lifelong wear and tailored care.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <MagneticButton>
                  <Link
                    href="/about"
                    className="editorial-label inline-flex items-center gap-3 bg-obsidian px-8 py-4 text-ivory transition-colors hover:bg-charcoal"
                  >
                    <span>Read Our Story</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </MagneticButton>
              </div>
            </EditorialReveal>
          </div>

          <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:col-span-7">
            <div className="col-span-7">
              <ImageMaskReveal>
                <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                  <Image
                    src="/images/detail-coat-lapel.jpg"
                    alt="Hand-finished lapel construction on warm camel double-faced virgin wool"
                    fill
                    sizes="(max-width: 1024px) 60vw, 35vw"
                    className="object-cover"
                  />
                </div>
              </ImageMaskReveal>
            </div>
            <div className="col-span-5 pt-10 sm:pt-16">
              <ImageMaskReveal delay={0.12}>
                <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                  <Image
                    src="/images/detail-tote-hardware.jpg"
                    alt="Hand-stitched box calfskin and brushed champagne-gold hardware detail"
                    fill
                    sizes="(max-width: 1024px) 40vw, 25vw"
                    className="object-cover"
                  />
                </div>
              </ImageMaskReveal>
              <p className="mt-4 font-serif text-sm italic text-stone">
                Studio studies — Milan &amp; Paris
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
