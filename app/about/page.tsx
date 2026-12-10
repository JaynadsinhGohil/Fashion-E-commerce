import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The Maison",
  description:
    "Discover the philosophy, Italian and French craftsmanship, and timeless ethos behind MAISON ÉLÉRA.",
};

export default function AboutPage() {
  return (
    <div className="bg-ivory">
      <section className="border-b border-hairline bg-offwhite py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <p className="editorial-label text-stone">
            MAISON ÉLÉRA · Founded on Quiet Permanence
          </p>
          <h1 className="editorial-display mt-4 max-w-4xl text-5xl text-obsidian sm:text-6xl lg:text-[5.25rem]">
            Crafted for the <span className="italic">Art of Living.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-charcoal">
            Maison Éléra is a contemporary luxury fashion house devoted to the
            architecture of everyday dressing. Rather than chasing fleeting
            seasonal spectacle, we refine enduring coats, tailored suiting,
            silk shirting, and leather objects meant to stay in a wardrobe for
            decades.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
              <Image
                src="/images/hero-campaign.jpg"
                alt="Maison Éléra travertine architectural campaign"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="editorial-label text-champagne">Design Ethos</p>
            <h2 className="editorial-display mt-4 text-4xl text-obsidian sm:text-5xl">
              Proportion Over Ornament
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal">
              Every silhouette begins in our Parisian design studio with natural
              unbleached linen patterns draped directly on the body. From shoulder
              pitch to sleeve sweep, our patternmakers remove unnecessary seams
              until only poise remains.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-stone">
              Production takes place across small family-owned workshops in
              Biella, Tuscany, and Como—where double-faced virgin wool is split
              and hand-stitched, calfskin edges are burnished in layers, and
              cashmere is washed in soft mountain water.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-hairline bg-offwhite py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                city: "Paris Salon",
                address: "Flagship Salon · Design Studio & Private Fittings",
                detail:
                  "Home to creative direction, patternmaking, and bespoke seasonal appointments.",
              },
              {
                city: "Milan & Biella",
                address: "Tailoring & Double-Faced Wool Weaving",
                detail:
                  "Super 140s merino barathea, 780gsm virgin wool outerwear, and half-canvas suiting.",
              },
              {
                city: "Tuscany & Como",
                address: "Leather Saddlery & Grade-6A Silk Finishing",
                detail:
                  "Vegetable-tanned box calfskin bags, Blake-stitched loafers, and mulberry silk twill.",
              },
            ].map((item) => (
              <div
                key={item.city}
                className="border border-hairline bg-ivory p-8"
              >
                <p className="editorial-label text-champagne">{item.city}</p>
                <h3 className="mt-3 font-serif text-2xl font-light text-obsidian">
                  {item.address}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-stone">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-hairline pt-10">
            <p className="font-serif text-2xl italic text-obsidian">
              &ldquo;The Art of Elegance is knowing what to leave unspoken.&rdquo;
            </p>
            <Link
              href="/shop"
              className="editorial-label inline-flex items-center gap-2 bg-obsidian px-8 py-4 text-ivory transition-colors hover:bg-charcoal"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
