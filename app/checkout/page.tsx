"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Info, Lock, ShoppingBag } from "lucide-react";
import { useCart, type DemoOrder } from "@/context/cart-context";
import {
  COMPLIMENTARY_SHIPPING_THRESHOLD,
  formatPrice,
} from "@/lib/format";

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a contact telephone number"),
  address: z.string().min(5, "Please enter a street address"),
  city: z.string().min(2, "Please enter a city"),
  postalCode: z.string().min(3, "Please enter a postal code"),
  country: z.string().min(2, "Please enter a country"),
  deliveryMethod: z.enum(["express", "salon"]),
  demoCardLast4: z
    .string()
    .regex(/^\d{4}$/, "Enter any 4 demo digits (e.g. 4242)"),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const { items, subtotal, isHydrated, recordDemoOrder } = useCart();
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      postalCode: "",
      country: "United States",
      deliveryMethod: "express",
      demoCardLast4: "4242",
    },
  });

  const deliveryMethod = watch("deliveryMethod");
  const shippingFee =
    deliveryMethod === "salon" ||
    subtotal === 0 ||
    subtotal >= COMPLIMENTARY_SHIPPING_THRESHOLD
      ? 0
      : 35;
  const total = subtotal + shippingFee;

  const onSubmit = (data: CheckoutValues) => {
    const orderNumber = `ME-DEMO-${Math.floor(100000 + Math.random() * 900000)}`;
    const order: DemoOrder = {
      orderNumber,
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
      customerName: data.fullName,
      email: data.email,
      shippingCity: `${data.city}, ${data.country}`,
      items: [...items],
      subtotal,
      shipping: shippingFee,
      total,
    };

    recordDemoOrder(order);
    setCompletedOrder(order);
  };

  if (completedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-8 lg:py-24">
        <div className="border border-hairline bg-offwhite p-8 sm:p-12">
          <div className="flex items-center gap-3 text-success">
            <CheckCircle2 className="size-6 stroke-[1.5]" />
            <span className="editorial-label">
              Demo Checkout Completed · Simulated Order
            </span>
          </div>

          <h1 className="editorial-display mt-5 text-4xl text-obsidian sm:text-5xl">
            Thank you, {completedOrder.customerName}.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-charcoal">
            Reference{" "}
            <span className="font-mono text-obsidian">
              {completedOrder.orderNumber}
            </span>{" "}
            has been saved to your local browser session.{" "}
            <strong>
              No real payment was processed and no live shipment was scheduled.
            </strong>
          </p>

          <div className="mt-8 border-t border-hairline pt-6 text-xs">
            <p className="editorial-label text-stone">Summary</p>
            <ul className="mt-4 space-y-2">
              {completedOrder.items.map((item) => (
                <li
                  key={item.key}
                  className="flex justify-between text-charcoal"
                >
                  <span>
                    {item.name} ({item.color}, {item.size}) × {item.quantity}
                  </span>
                  <span>{formatPrice(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex justify-between border-t border-hairline pt-4 text-sm font-medium text-obsidian">
              <span>Simulated Total</span>
              <span>{formatPrice(completedOrder.total)}</span>
            </div>
          </div>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/account"
              className="editorial-label bg-obsidian px-7 py-4 text-ivory transition-colors hover:bg-charcoal"
            >
              View in Demo Account
            </Link>
            <Link
              href="/shop"
              className="editorial-label border border-obsidian px-7 py-4 text-obsidian transition-colors hover:bg-beige"
            >
              Return to Catalog
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div
        role="note"
        className="mb-10 flex items-start gap-3 border border-champagne bg-offwhite p-4 text-xs text-charcoal"
      >
        <Info className="mt-0.5 size-4 shrink-0 text-warning" />
        <div>
          <strong className="font-medium text-obsidian">
            Frontend Checkout Demonstration:
          </strong>{" "}
          This page demonstrates Maison Éléra&apos;s interactive checkout
          experience. No payment gateway or backend fulfillment is connected; no
          real charges or orders occur.
        </div>
      </div>

      <div className="border-b border-hairline pb-6">
        <p className="editorial-label text-stone">Maison Éléra</p>
        <h1 className="editorial-display mt-2 text-4xl text-obsidian sm:text-5xl">
          Checkout
        </h1>
      </div>

      {!isHydrated ? (
        <div className="py-12 text-xs text-stone">Loading checkout...</div>
      ) : items.length === 0 ? (
        <div className="my-12 border border-hairline bg-offwhite p-12 text-center">
          <ShoppingBag className="mx-auto size-6 stroke-[1.25] text-stone" />
          <h2 className="mt-4 font-serif text-3xl font-light text-obsidian">
            Your bag is empty
          </h2>
          <p className="mt-2 text-xs text-stone">
            Add a garment or accessory to preview the checkout experience.
          </p>
          <Link
            href="/shop"
            className="editorial-label mt-6 inline-block bg-obsidian px-7 py-4 text-ivory"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mt-10 grid gap-12 lg:grid-cols-12"
        >
          <div className="space-y-10 lg:col-span-7">
            <section>
              <h2 className="editorial-label mb-5 text-obsidian">
                01 · Client Contact &amp; Shipping Destination
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-stone">
                    Full Name
                  </label>
                  <input
                    {...register("fullName")}
                    placeholder="Claire Bennett"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-error">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-stone">
                    Email Address
                  </label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="claire@example.com"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-error">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-stone">
                    Telephone
                  </label>
                  <input
                    {...register("phone")}
                    placeholder="+1 (212) 555-0148"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-error">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-stone">
                    Street Address
                  </label>
                  <input
                    {...register("address")}
                    placeholder="450 Madison Avenue"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1 text-xs text-error">
                      {errors.address.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-stone">
                    City
                  </label>
                  <input
                    {...register("city")}
                    placeholder="New York"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs text-error">
                      {errors.city.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs text-stone">
                    Postal Code
                  </label>
                  <input
                    {...register("postalCode")}
                    placeholder="10022"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="mt-1 text-xs text-error">
                      {errors.postalCode.message}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs text-stone">
                    Country / Region
                  </label>
                  <input
                    {...register("country")}
                    placeholder="United States"
                    className="h-11 w-full border border-hairline bg-ivory px-3.5 text-sm text-obsidian focus:border-obsidian focus:outline-none"
                  />
                  {errors.country && (
                    <p className="mt-1 text-xs text-error">
                      {errors.country.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            <section className="border-t border-hairline pt-8">
              <h2 className="editorial-label mb-5 text-obsidian">
                02 · Delivery Preference
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer flex-col border p-4 transition-colors ${
                    deliveryMethod === "express"
                      ? "border-obsidian bg-offwhite"
                      : "border-hairline"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.14em]">
                      Insured Express Courier
                    </span>
                    <input
                      type="radio"
                      value="express"
                      {...register("deliveryMethod")}
                    />
                  </div>
                  <span className="mt-2 text-xs text-stone">
                    {subtotal >= COMPLIMENTARY_SHIPPING_THRESHOLD
                      ? "Complimentary (2–3 business days)"
                      : "$35 (2–3 business days)"}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer flex-col border p-4 transition-colors ${
                    deliveryMethod === "salon"
                      ? "border-obsidian bg-offwhite"
                      : "border-hairline"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-[0.14em]">
                      Flagship Boutique Pickup
                    </span>
                    <input
                      type="radio"
                      value="salon"
                      {...register("deliveryMethod")}
                    />
                  </div>
                  <span className="mt-2 text-xs text-stone">
                    Complimentary private fitting available
                  </span>
                </label>
              </div>
            </section>

            <section className="border-t border-hairline pt-8">
              <h2 className="editorial-label mb-3 text-obsidian">
                03 · Payment Simulation (Demo Only)
              </h2>
              <p className="mb-4 text-xs text-stone">
                Do not enter real payment credentials. Provide any 4-digit
                placeholder reference below to simulate order placement.
              </p>
              <div className="max-w-xs">
                <label className="mb-1.5 block text-xs text-stone">
                  Demo Card Reference (Last 4 Digits)
                </label>
                <input
                  {...register("demoCardLast4")}
                  maxLength={4}
                  placeholder="4242"
                  className="h-11 w-full border border-hairline bg-ivory px-3.5 font-mono text-sm text-obsidian focus:border-obsidian focus:outline-none"
                />
                {errors.demoCardLast4 && (
                  <p className="mt-1 text-xs text-error">
                    {errors.demoCardLast4.message}
                  </p>
                )}
              </div>
            </section>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 border border-hairline bg-offwhite p-8">
              <p className="editorial-label text-stone">Bag Summary</p>

              <ul className="mt-6 divide-y divide-hairline">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-beige">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 justify-between gap-2 text-xs">
                      <div>
                        <p className="font-serif text-base text-obsidian">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-stone">
                          {item.color} · {item.size} · Qty {item.quantity}
                        </p>
                      </div>
                      <span className="font-medium text-obsidian">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-hairline pt-5 text-xs">
                <div className="flex justify-between">
                  <span className="text-stone">Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone">Delivery</span>
                  <span>
                    {shippingFee === 0
                      ? "Complimentary"
                      : formatPrice(shippingFee)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-baseline justify-between border-t border-hairline pt-5">
                <span className="editorial-label text-obsidian">
                  Demo Total
                </span>
                <span className="font-serif text-3xl text-obsidian">
                  {formatPrice(total)}
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                data-testid="complete-demo-order-btn"
                className="editorial-label mt-8 flex w-full items-center justify-center gap-2 bg-obsidian px-6 py-4 text-ivory transition-colors hover:bg-charcoal disabled:opacity-50"
              >
                <Lock className="size-3.5" />
                <span>Complete Demo Order</span>
              </button>

              <p className="mt-3 text-center text-[11px] text-stone">
                Demo mode: clicking submits a local simulation only.
              </p>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
