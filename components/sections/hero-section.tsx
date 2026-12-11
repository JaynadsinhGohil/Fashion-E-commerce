"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MagneticButton } from "@/components/animations/reveal";

const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  return (
    <section
      ref={containerRef}
      aria-label="Autumn / Winter Flagship Campaign"
      className="relative -mt-16 flex min-h-[88svh] w-full items-end overflow-hidden bg-[#0F0E0D] text-[#FAF8F5] lg:-mt-20 lg:min-h-[94svh]"
    >
      {/* Full-Bleed Campaign Photography with Subtle Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { y: imageY }}
        initial={prefersReduced ? { scale: 1 } : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: LUXURY_EASE }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-campaign.jpg"
          alt="Model wearing The Sculpted Wool Coat in a sunlit travertine gallery"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0E0D]/85 via-[#0F0E0D]/40 to-[#0F0E0D]/35 sm:via-[#0F0E0D]/25 sm:to-[#0F0E0D]/30" />
      </motion.div>

      {/* Editorial Foreground */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pt-28 pb-12 sm:px-8 sm:pt-36 sm:pb-20 lg:px-12 lg:pb-24"
      >
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: LUXURY_EASE }}
              className="editorial-label mb-4 text-[#C5A880] sm:mb-5"
            >
              Autumn / Winter 2026 Campaign · Paris
            </motion.p>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: LUXURY_EASE }}
              className="editorial-display text-[2.65rem] text-[#FAF8F5] sm:text-7xl lg:text-[5.75rem]"
            >
              Elegance,
              <br />
              <span className="italic">Without Effort.</span>
            </motion.h1>
          </div>

          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.4, ease: LUXURY_EASE }}
            className="lg:col-span-4"
          >
            <p className="max-w-md text-sm leading-relaxed text-[#FAF8F5]/85 sm:text-base">
              Discover a considered collection of contemporary essentials and
              timeless silhouettes crafted from double-faced virgin wool,
              combed cashmere, and mulberry silk.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <MagneticButton>
                <Link
                  href="/shop"
                  className="editorial-label inline-flex items-center gap-3 bg-[#FAF8F5] px-7 py-4 text-[#0F0E0D] transition-colors hover:bg-[#E8DFD5]"
                >
                  <span>Shop Collection</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </MagneticButton>

              <Link
                href="/about"
                className="editorial-label inline-flex items-center border border-[#FAF8F5]/45 px-7 py-4 text-[#FAF8F5] backdrop-blur-xs transition-colors hover:border-[#FAF8F5] hover:bg-white/10"
              >
                Discover the Story
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-12 hidden items-center gap-3 sm:flex">
          <span className="editorial-label text-[#FAF8F5]/65">Scroll</span>
          <span className="relative h-px w-14 overflow-hidden bg-white/25">
            <motion.span
              animate={
                prefersReduced
                  ? undefined
                  : { x: ["-100%", "100%"] }
              }
              transition={{
                repeat: Infinity,
                duration: 2.2,
                ease: "easeInOut",
              }}
              className="absolute inset-y-0 left-0 w-1/2 bg-[#C5A880]"
            />
          </span>
        </div>
      </motion.div>
    </section>
  );
}
