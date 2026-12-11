"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Heart, Menu, Moon, Search, ShoppingBag, Sun, User, X } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { useWishlist } from "@/context/wishlist-context";
import { useUI } from "@/context/ui-context";
import { useTheme } from "@/context/theme-context";
import { COLLECTIONS } from "@/data/collections";

interface DropdownConfig {
  label: string;
  href: string;
  links: { title: string; href: string }[];
  feature: {
    title: string;
    caption: string;
    href: string;
    image: string;
  };
}

const MEGA_MENUS: Record<string, DropdownConfig> = {
  Women: {
    label: "Women",
    href: "/shop?gender=Women",
    links: [
      { title: "All Womenswear", href: "/shop?gender=Women" },
      { title: "Coats & Tailoring", href: "/shop?gender=Women&category=Clothing" },
      { title: "Silk & Knitwear", href: "/shop?gender=Women&category=Clothing" },
      { title: "Leather Bags", href: "/shop?gender=Women&category=Bags" },
      { title: "Evening Silhouettes", href: "/collections/evening-silhouettes" },
    ],
    feature: {
      title: "The Sculpted Wool Coat",
      caption: "780gsm double-faced Italian virgin wool.",
      href: "/product/the-sculpted-wool-coat",
      image: "/images/product-sculpted-wool-coat.jpg",
    },
  },
  Men: {
    label: "Men",
    href: "/shop?gender=Men",
    links: [
      { title: "All Menswear", href: "/shop?gender=Men" },
      { title: "Outerwear & Coats", href: "/shop?gender=Men&category=Clothing" },
      { title: "Cashmere Knitwear", href: "/shop?category=Clothing" },
      { title: "Footwear", href: "/shop?category=Shoes" },
      { title: "Accessories", href: "/shop?category=Accessories" },
    ],
    feature: {
      title: "Sovereign Cashmere Overcoat",
      caption: "Softly structured raglan tailoring.",
      href: "/product/sovereign-cashmere-overcoat",
      image: "/images/category-men.jpg",
    },
  },
  Collections: {
    label: "Collections",
    href: "/collections",
    links: [
      ...COLLECTIONS.map((c) => ({
        title: c.title,
        href: `/collections/${c.slug}`,
      })),
      { title: "Shop All Pieces", href: "/shop" },
    ],
    feature: {
      title: "THE AUTUMN EDIT",
      caption: "Autumn / Winter 2026 Campaign",
      href: "/collections/the-autumn-edit",
      image: "/images/autumn-edit.jpg",
    },
  },
};

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { itemCount, openCart } = useCart();
  const { wishlistIds } = useWishlist();
  const { openSearch } = useUI();
  const { theme, mounted, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveDropdown(null);
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileMenuOpen]);

  const isTransparent = isHome && !isScrolled && !activeDropdown && !mobileMenuOpen;
  const activeConfig = activeDropdown ? MEGA_MENUS[activeDropdown] : null;
  const isDark = mounted && theme === "dark";

  return (
    <>
      <header
        onMouseLeave={() => setActiveDropdown(null)}
        className={`sticky top-0 z-40 w-full transition-colors duration-500 ${
          isTransparent
            ? "border-b border-white/15 bg-black/15 text-[#FAF8F5] backdrop-blur-[2px]"
            : "border-b border-hairline bg-ivory/95 text-obsidian backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-8 lg:h-20 lg:px-12">
          {/* Mobile menu button + Search */}
          <div className="flex items-center gap-1 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-70 sm:size-9"
            >
              <Menu className="size-5 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search catalog"
              className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-70 sm:size-9"
            >
              <Search className="size-4 stroke-[1.5]" />
            </button>
          </div>

          {/* Desktop Left Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/shop?filter=new-arrivals"
              className="hairline-underline text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-75"
            >
              New Arrivals
            </Link>

            {(["Women", "Men", "Collections"] as const).map((key) => {
              const cfg = MEGA_MENUS[key];
              const isActive = activeDropdown === key;
              return (
                <div
                  key={key}
                  onMouseEnter={() => setActiveDropdown(key)}
                  className="relative py-2"
                >
                  <Link
                    href={cfg.href}
                    onFocus={() => setActiveDropdown(key)}
                    aria-expanded={isActive}
                    className="hairline-underline text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-75"
                  >
                    {cfg.label}
                  </Link>
                </div>
              );
            })}

            <Link
              href="/editorial"
              className="hairline-underline text-[11px] font-medium tracking-[0.2em] uppercase transition-opacity hover:opacity-75"
            >
              Editorial
            </Link>
          </nav>

          {/* Center Brand Wordmark */}
          <Link
            href="/"
            className="whitespace-nowrap font-serif text-[13px] tracking-[0.16em] uppercase transition-opacity hover:opacity-80 sm:text-2xl sm:tracking-[0.26em] lg:text-[26px]"
          >
            MAISON ÉLÉRA
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-1 sm:gap-4 lg:gap-5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-75 lg:inline-flex"
            >
              <Search className="size-3.5 stroke-[1.5]" />
              <span>Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isDark ? "Switch to Ivory light mode" : "Switch to Nocturne dark mode"
              }
              title={isDark ? "Switch to Ivory mode" : "Switch to Nocturne dark mode"}
              data-testid="theme-toggle"
              className="inline-flex size-8 items-center justify-center transition-opacity hover:opacity-75"
            >
              {isDark ? (
                <Sun className="size-4 stroke-[1.5] text-champagne" />
              ) : (
                <Moon className="size-4 stroke-[1.5]" />
              )}
            </button>

            <Link
              href="/account"
              aria-label="Account"
              className="hidden items-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-75 sm:inline-flex"
            >
              <User className="size-3.5 stroke-[1.5]" />
              <span className="hidden xl:inline">Account</span>
            </Link>

            <Link
              href="/wishlist"
              aria-label={`Wishlist (${wishlistIds.length} saved)`}
              className="relative inline-flex size-8 items-center justify-center gap-1.5 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-75 sm:size-auto sm:p-1.5"
            >
              <Heart className="size-4 stroke-[1.5]" />
              <span className="hidden xl:inline">Wishlist</span>
              {wishlistIds.length > 0 && (
                <span className="absolute top-0.5 right-0.5 flex size-3.5 items-center justify-center rounded-full bg-champagne text-[8px] font-semibold text-[#0F0E0D] sm:static sm:size-4 sm:text-[9px]">
                  {wishlistIds.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Shopping Bag (${itemCount} items)`}
              data-testid="header-bag-button"
              className="relative inline-flex size-8 items-center justify-center gap-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-opacity hover:opacity-75 sm:size-auto sm:p-1.5"
            >
              <ShoppingBag className="size-4 stroke-[1.5]" />
              <span className="hidden sm:inline">Bag</span>
              <motion.span
                key={itemCount}
                initial={{ scale: 0.7, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                data-testid="bag-count-badge"
                className={`absolute -top-0.5 -right-0.5 inline-flex min-w-4 items-center justify-center px-1 py-0.2 font-mono text-[9px] sm:static sm:min-w-5 sm:py-0.5 sm:text-[10px] ${
                  isTransparent
                    ? "bg-[#FAF8F5] text-[#0F0E0D]"
                    : "bg-obsidian text-ivory"
                }`}
              >
                {itemCount}
              </motion.span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Dropdown */}
        <AnimatePresence>
          {activeConfig && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-full hidden border-b border-hairline bg-ivory text-obsidian shadow-sm lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
                <div className="col-span-4 flex flex-col justify-between">
                  <div>
                    <p className="editorial-label mb-5 text-stone">
                      {activeConfig.label}
                    </p>
                    <ul className="space-y-3">
                      {activeConfig.links.map((item) => (
                        <li key={item.title}>
                          <Link
                            href={item.href}
                            className="font-serif text-xl font-light text-obsidian transition-colors hover:text-champagne"
                          >
                            {item.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/about"
                    className="editorial-label mt-8 inline-block text-stone underline-offset-4 hover:text-obsidian hover:underline"
                  >
                    Our Design House →
                  </Link>
                </div>

                <div className="col-span-8 flex justify-end">
                  <Link
                    href={activeConfig.feature.href}
                    className="group grid w-full max-w-xl grid-cols-2 items-center gap-6 border border-hairline bg-offwhite p-4 transition-colors hover:border-champagne"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-beige">
                      <Image
                        src={activeConfig.feature.image}
                        alt={activeConfig.feature.title}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="pr-4">
                      <p className="editorial-label mb-2 text-stone">
                        Featured Highlight
                      </p>
                      <h3 className="font-serif text-2xl font-light text-obsidian">
                        {activeConfig.feature.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-stone">
                        {activeConfig.feature.caption}
                      </p>
                      <span className="editorial-label mt-6 inline-block border-b border-obsidian pb-1 text-obsidian">
                        Discover Piece
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Full-Screen Animated Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#0F0E0D] px-6 py-6 text-[#FAF8F5]"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-5">
              <span className="font-serif text-xl tracking-[0.26em] uppercase">
                MAISON ÉLÉRA
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex size-10 items-center justify-center border border-white/20 text-[#FAF8F5]"
              >
                <X className="size-5 stroke-[1.5]" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="my-8 space-y-5">
              {[
                { label: "New Arrivals", href: "/shop?filter=new-arrivals" },
                { label: "Women", href: "/shop?gender=Women" },
                { label: "Men", href: "/shop?gender=Men" },
                { label: "Collections", href: "/collections" },
                { label: "Editorial Journal", href: "/editorial" },
                { label: "The Maison", href: "/about" },
              ].map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 + idx * 0.04,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className="block font-serif text-3xl font-light tracking-tight text-[#FAF8F5] transition-colors hover:text-[#C5A880]"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 border-t border-white/15 pt-6 text-xs tracking-[0.18em] uppercase">
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/account"
                  className="flex items-center gap-2 border border-white/20 px-4 py-3 text-[#FAF8F5]"
                >
                  <User className="size-4 stroke-[1.5]" />
                  <span>Account</span>
                </Link>
                <Link
                  href="/wishlist"
                  className="flex items-center gap-2 border border-white/20 px-4 py-3 text-[#FAF8F5]"
                >
                  <Heart className="size-4 stroke-[1.5]" />
                  <span>Wishlist ({wishlistIds.length})</span>
                </Link>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-between border border-white/20 px-4 py-3 text-[#FAF8F5]"
              >
                <span>{isDark ? "Dark Mode" : "Light Mode"}</span>
                {isDark ? (
                  <Sun className="size-4 stroke-[1.5] text-[#C8A97E]" />
                ) : (
                  <Moon className="size-4 stroke-[1.5]" />
                )}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
