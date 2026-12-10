"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";

const ANNOUNCEMENTS = [
  {
    text: "Autumn / Winter 2026 — The Autumn Edit is now available",
    href: "/collections/the-autumn-edit",
  },
  {
    text: "Complimentary express courier delivery on orders over $500",
    href: "/shop",
  },
  {
    text: "Explore the Fashion Journal — Essays on tailoring & minimalism",
    href: "/editorial",
  },
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4800);
    return () => clearInterval(interval);
  }, []);

  const current = ANNOUNCEMENTS[index];

  return (
    <div className="relative z-50 flex min-h-9 w-full items-center justify-center border-b border-[#2C2A29] bg-[#0F0E0D] px-4 py-1.5 text-[#FAF8F5]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -3 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <Link
            href={current.href}
            className="text-[10px] leading-snug tracking-[0.16em] uppercase text-[#FAF8F5]/90 transition-colors hover:text-[#C5A880] sm:text-[11px] sm:tracking-[0.2em]"
          >
            {current.text}
          </Link>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
