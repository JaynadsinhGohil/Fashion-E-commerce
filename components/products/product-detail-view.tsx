"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Expand,
  Heart,
  Minus,
  Plus,
} from "lucide-react";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { SizeGuideDialog } from "@/components/products/size-guide-dialog";
import { ProductCard } from "@/components/products/product-card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes("M") ? "M" : product.sizes[0] ?? "One Size"
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const { addItem } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const wishlisted = isWishlisted(product.id);

  const handleAddToBag = () => {
    addItem(product, {
      colorName: activeColor.name,
      colorHex: activeColor.hex,
      size: selectedSize,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const nextImage = () =>
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  const prevImage = () =>
    setActiveImageIdx(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );

  return (
    <div className="bg-ivory">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 lg:px-12 lg:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-stone"
        >
          <Link href="/" className="hover:text-obsidian">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/shop?category=${product.category}`}
            className="hover:text-obsidian"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-obsidian">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-12">
              {product.images.length > 1 && (
                <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                  {product.images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View angle ${idx + 1} of ${product.name}`}
                      className={`relative aspect-[3/4] w-16 overflow-hidden border transition-all sm:w-full ${
                        activeImageIdx === idx
                          ? "border-obsidian"
                          : "border-hairline opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div
                className={`relative order-1 aspect-[3/4] overflow-hidden bg-offwhite sm:order-2 ${
                  product.images.length > 1 ? "sm:col-span-10" : "sm:col-span-12"
                }`}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage.src}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="cursor-zoom-in object-cover"
                      onClick={() => setZoomOpen(true)}
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Expand image"
                  className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-hairline bg-ivory/90 px-3 py-2 text-[10px] tracking-[0.16em] uppercase text-obsidian backdrop-blur-xs transition-colors hover:border-obsidian"
                >
                  <Expand className="size-3.5 stroke-[1.5]" />
                  <span>Expand</span>
                </button>

                {product.images.length > 1 && (
                  <div className="pointer-events-none absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
                    <button
                      type="button"
                      onClick={prevImage}
                      aria-label="Previous image"
                      className="pointer-events-auto flex size-9 items-center justify-center border border-hairline bg-ivory/85 text-obsidian backdrop-blur-xs transition-colors hover:bg-obsidian hover:text-ivory"
                    >
                      <ChevronLeft className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextImage}
                      aria-label="Next image"
                      className="pointer-events-auto flex size-9 items-center justify-center border border-hairline bg-ivory/85 text-obsidian backdrop-blur-xs transition-colors hover:bg-obsidian hover:text-ivory"
                    >
                      <ChevronRight className="size-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Configuration & Atelier Info */}
          <div className="lg:col-span-5">
            <div className="sticky top-24">
              <div className="flex items-center justify-between">
                <p className="editorial-label text-stone">
                  {product.category} · {product.subtitle}
                </p>
                <span className="font-mono text-[11px] text-stone">
                  {product.sku}
                </span>
              </div>

              <h1 className="editorial-display mt-3 text-4xl text-obsidian sm:text-5xl">
                {product.name}
              </h1>

              <p className="mt-4 font-serif text-2xl text-obsidian">
                {formatPrice(product.price)}
              </p>

              <p className="mt-5 text-sm leading-relaxed text-charcoal">
                {product.description}
              </p>

              {/* Color Selector */}
              <div className="mt-8 border-t border-hairline pt-6">
                <p className="editorial-label text-stone">
                  Color:{" "}
                  <span className="text-obsidian">{activeColor.name}</span>
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColorIdx(idx)}
                      aria-label={`Select color ${color.name}`}
                      aria-pressed={selectedColorIdx === idx}
                      className={`flex items-center gap-2 border px-3 py-2 text-xs transition-colors ${
                        selectedColorIdx === idx
                          ? "border-obsidian bg-offwhite"
                          : "border-hairline bg-transparent hover:border-obsidian"
                      }`}
                    >
                      <span
                        className="size-3.5 rounded-full border border-hairline"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selector + Guide */}
              <div className="mt-6">
                <div className="flex items-center justify-between">
                  <p className="editorial-label text-stone">
                    Size: <span className="text-obsidian">{selectedSize}</span>
                  </p>
                  <SizeGuideDialog />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      aria-pressed={selectedSize === size}
                      className={`min-w-12 border px-4 py-2.5 text-xs transition-colors ${
                        selectedSize === size
                          ? "border-obsidian bg-obsidian text-ivory"
                          : "border-hairline bg-transparent text-obsidian hover:border-obsidian"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Add to Bag */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <div className="inline-flex h-13 items-center justify-between border border-hairline bg-ivory sm:w-32">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-full w-10 items-center justify-center text-obsidian hover:bg-offwhite"
                  >
                    <Minus className="size-3.5" />
                  </button>
                  <span data-testid="pdp-quantity" className="font-mono text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-full w-10 items-center justify-center text-obsidian hover:bg-offwhite"
                  >
                    <Plus className="size-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  data-testid="pdp-add-to-bag"
                  className="editorial-label flex h-13 flex-1 items-center justify-center gap-2 bg-obsidian px-6 text-ivory transition-colors hover:bg-charcoal"
                >
                  {justAdded ? (
                    <>
                      <Check className="size-4" />
                      <span>Added to Shopping Bag</span>
                    </>
                  ) : (
                    <span>Add to Shopping Bag</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={
                    wishlisted ? "Remove from wishlist" : "Save to wishlist"
                  }
                  data-testid="pdp-wishlist-btn"
                  className="flex h-13 w-full items-center justify-center gap-2 border border-hairline px-4 text-obsidian transition-colors hover:border-obsidian sm:w-13"
                >
                  <Heart
                    className={`size-4 stroke-[1.5] ${
                      wishlisted ? "fill-champagne text-champagne" : ""
                    }`}
                  />
                  <span className="editorial-label sm:sr-only">
                    {wishlisted ? "Saved" : "Save"}
                  </span>
                </button>
              </div>

              {/* Details Accordions */}
              <Accordion
                type="multiple"
                defaultValue={["details"]}
                className="mt-8 border-t border-hairline"
              >
                <AccordionItem value="details" className="border-hairline">
                  <AccordionTrigger className="editorial-label py-4 text-obsidian hover:no-underline">
                    Product Details
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-xs leading-relaxed text-stone">
                    <ul className="list-disc space-y-1.5 pl-4">
                      {product.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="care" className="border-hairline">
                  <AccordionTrigger className="editorial-label py-4 text-obsidian hover:no-underline">
                    Material &amp; Care
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-xs leading-relaxed text-stone">
                    <ul className="list-disc space-y-1.5 pl-4">
                      {product.materialCare.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="shipping" className="border-hairline">
                  <AccordionTrigger className="editorial-label py-4 text-obsidian hover:no-underline">
                    Shipping &amp; Returns
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 text-xs leading-relaxed text-stone">
                    {product.shippingReturns}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section
            aria-labelledby="related-heading"
            className="mt-20 border-t border-hairline pt-16 lg:mt-28"
          >
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="editorial-label text-stone">
                  Complementary Silhouettes
                </p>
                <h2
                  id="related-heading"
                  className="editorial-display mt-2 text-3xl text-obsidian sm:text-4xl"
                >
                  You May Also Consider
                </h2>
              </div>
              <Link
                href="/shop"
                className="editorial-label text-stone hover:text-obsidian"
              >
                Shop All →
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Expanded Lightbox Zoom Modal */}
      <Dialog open={zoomOpen} onOpenChange={setZoomOpen}>
        <DialogContent className="max-w-4xl border-hairline bg-ivory p-2 sm:rounded-none sm:p-4">
          <DialogTitle className="sr-only">
            Expanded View — {product.name}
          </DialogTitle>
          <div className="relative aspect-[3/4] max-h-[82vh] w-full overflow-hidden bg-offwhite">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 1024px) 95vw, 900px"
              className="object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
