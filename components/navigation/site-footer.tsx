"use client";

import React, { useState } from "react";
import Link from "next/link";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!valid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="border-t border-[#2C2A29] bg-[#0F0E0D] text-[#FAF8F5]">
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-serif text-2xl tracking-[0.28em] uppercase text-[#FAF8F5]"
            >
              MAISON ÉLÉRA
            </Link>
            <p className="mt-3 font-serif text-lg italic text-[#C5A880]">
              The Art of Elegance.
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-[#FAF8F5]/70">
              A contemporary luxury fashion house dedicated to architectural
              silhouette, traceable natural fibers, and enduring restraint.
            </p>
            <p className="mt-6 font-mono text-[11px] text-[#FAF8F5]/50">
              Flagship Boutiques · New York · London · Milan
            </p>
          </div>

          {/* Shop Navigation */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h3 className="editorial-label mb-5 text-[#C5A880]">Shop</h3>
              <ul className="space-y-3 text-xs text-[#FAF8F5]/75">
                <li>
                  <Link href="/shop?filter=new-arrivals" className="hover:text-[#FAF8F5]">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link href="/shop?gender=Women" className="hover:text-[#FAF8F5]">
                    Women
                  </Link>
                </li>
                <li>
                  <Link href="/shop?gender=Men" className="hover:text-[#FAF8F5]">
                    Men
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Bags" className="hover:text-[#FAF8F5]">
                    Leather Goods
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="hover:text-[#FAF8F5]">
                    Collections
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="editorial-label mb-5 text-[#C5A880]">
                Client Care
              </h3>
              <ul className="space-y-3 text-xs text-[#FAF8F5]/75">
                <li>
                  <Link href="/about" className="hover:text-[#FAF8F5]">
                    The Maison
                  </Link>
                </li>
                <li>
                  <Link href="/editorial" className="hover:text-[#FAF8F5]">
                    Fashion Journal
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-[#FAF8F5]">
                    Shipping &amp; Returns
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:text-[#FAF8F5]">
                    Private Appointments
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-[#FAF8F5]">
                    Saved Wishlist
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="editorial-label mb-5 text-[#C5A880]">Connect</h3>
              <ul className="space-y-3 text-xs text-[#FAF8F5]/75">
                <li>
                  <a
                    href="mailto:concierge@maisonelera.example"
                    className="hover:text-[#FAF8F5]"
                  >
                    concierge@maisonelera.example
                  </a>
                </li>
                <li>
                  <span className="text-[#FAF8F5]/60">
                    Instagram · @maisonelera
                  </span>
                </li>
                <li>
                  <span className="text-[#FAF8F5]/60">
                    Editorial Press Inquiries
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Footer Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="editorial-label mb-4 text-[#C5A880]">
              Private Dispatches
            </h3>
            <p className="text-xs leading-relaxed text-[#FAF8F5]/70">
              Receive seasonal lookbooks, private salon invitations, and early
              collection previews.
            </p>
            <form onSubmit={handleSubmit} className="mt-5" noValidate>
              <div className="flex border-b border-white/30 pb-2 focus-within:border-[#C5A880]">
                <input
                  id="footer-newsletter-email"
                  name="footerNewsletterEmail"
                  type="email"
                  aria-label="Footer newsletter email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Email address"
                  className="w-full bg-transparent text-xs text-[#FAF8F5] placeholder:text-[#FAF8F5]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  className="editorial-label ml-3 shrink-0 text-[#C5A880] hover:text-[#FAF8F5]"
                >
                  Subscribe
                </button>
              </div>
              {status === "error" && (
                <p className="mt-2 text-[11px] text-[#E08E8E]">
                  Please enter a valid email address.
                </p>
              )}
              {status === "success" && (
                <p className="mt-2 text-[11px] text-[#C5A880]">
                  Thank you. You are subscribed to Maison Éléra dispatches.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-[11px] text-[#FAF8F5]/55 sm:flex-row sm:items-center">
          <p>© 2026 MAISON ÉLÉRA. Concept luxury fashion showcase.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/about" className="hover:text-[#FAF8F5]">
              Privacy Policy
            </Link>
            <Link href="/about" className="hover:text-[#FAF8F5]">
              Terms of Service
            </Link>
            <Link href="/checkout" className="hover:text-[#FAF8F5]">
              Demo Checkout Notice
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
