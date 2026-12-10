"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { EditorialReveal } from "@/components/animations/reveal";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      setStatus("error");
      setMessage("Please enter a valid email address to continue.");
      return;
    }

    setStatus("success");
    setMessage(
      `Welcome to Maison Éléra. Private dispatches will be sent to ${trimmed}.`
    );
    setEmail("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-beige/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <EditorialReveal>
          <p className="editorial-label text-stone">Private Client List</p>
          <h2
            id="newsletter-heading"
            className="editorial-display mt-4 text-4xl text-obsidian sm:text-5xl lg:text-6xl"
          >
            Enter the World of <span className="italic">ÉLÉRA.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-charcoal">
            Receive seasonal lookbooks, private trunk show invitations, and
            early access to limited house editions.
          </p>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-10 max-w-lg"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:gap-0">
              <input
                id="newsletter-email"
                name="newsletterEmail"
                type="email"
                aria-label="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== "idle") setStatus("idle");
                }}
                placeholder="Enter your email address"
                className="h-13 flex-1 border border-obsidian bg-ivory px-4 text-sm text-obsidian placeholder:text-stone focus:ring-1 focus:ring-champagne focus:outline-none sm:border-r-0"
              />
              <button
                type="submit"
                className="editorial-label inline-flex h-13 items-center justify-center gap-2 bg-obsidian px-8 text-ivory transition-colors hover:bg-charcoal"
              >
                <span>Join List</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>

            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="alert"
                className="mt-3 text-xs text-error"
              >
                {message}
              </motion.p>
            )}

            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="mt-3 inline-flex items-center gap-1.5 text-xs text-success"
              >
                <Check className="size-3.5" />
                <span>{message}</span>
              </motion.p>
            )}

            <p className="mt-4 text-[11px] text-stone">
              By subscribing, you agree to receive editorial dispatches from
              Maison Éléra. You may unsubscribe at any time.
            </p>
          </form>
        </EditorialReveal>
      </div>
    </section>
  );
}
