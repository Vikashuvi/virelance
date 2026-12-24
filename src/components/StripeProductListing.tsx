"use client";

import { useRef, useState } from "react";
import { TransitionLink } from "@/components/PageTransition";

interface ProductListingItem {
  id: string;
  name: string;
  description: string;
  cta: string;
  image: string;
}

const PRODUCT_ITEMS: ProductListingItem[] = [
  {
    id: "school-erp",
    name: "School ERP",
    description:
      "Automate admissions, attendance, fee collection, timetables, and parent portals in one platform.",
    cta: "Explore School ERP",
    image: "/images/hero/campaign-4.jpg",
  },
  {
    id: "commerce-suite",
    name: "Commerce Suite",
    description:
      "Multi-branch POS, real-time inventory sync, GST invoicing, and supplier analytics.",
    cta: "Explore Commerce Suite",
    image: "/images/hero/campaign-1.jpg",
  },
  {
    id: "flow-crm",
    name: "Flow CRM",
    description:
      "Track leads, automate follow-ups, and measure team conversion metrics effortlessly.",
    cta: "Explore Flow CRM",
    image: "/images/hero/campaign-2.jpg",
  },
  {
    id: "clinic-hms",
    name: "Clinic & HMS",
    description:
      "Streamline patient appointments, digital prescriptions, lab reports, and billing.",
    cta: "Explore Clinic & HMS",
    image: "/images/hero/campaign-5.jpg",
  },
  {
    id: "custom-saas",
    name: "SaaS Starter Core",
    description:
      "Multi-tenant billing, role-based access, and analytics ready for rapid product launches.",
    cta: "Explore SaaS Core",
    image: "/images/hero/campaign-3.jpg",
  },
];

export function StripeProductListing() {
  const [offset, setOffset] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const maxOffset = PRODUCT_ITEMS.length - 3;

  const prev = () => setOffset((v) => Math.max(0, v - 1));
  const next = () => setOffset((v) => Math.min(maxOffset, v + 1));

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 40) {
      if (dx < 0) next();
      else prev();
    }
  };

  return (
    <section
      id="product-lineup"
      className="w-full overflow-hidden border-t border-border-subtle bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Top 2-Column Header (Stripe-style) */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 className="max-w-md font-sans text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
              Build a software foundation that enables faster growth
            </h2>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <p className="max-w-md font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
              From School ERP platforms to multi-branch retail and healthcare
              systems, Virelance builds ready-to-use digital products designed
              for real-world operations.
            </p>

            <div className="flex items-center gap-2 lg:justify-end">
              <button
                type="button"
                onClick={prev}
                disabled={offset === 0}
                aria-label="Previous products"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface font-sans text-sm font-semibold text-foreground transition-colors hover:bg-surface-elevated disabled:opacity-40"
              >
                ←
              </button>
              <button
                type="button"
                onClick={next}
                disabled={offset >= maxOffset}
                aria-label="Next products"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-surface font-sans text-sm font-semibold text-foreground transition-colors hover:bg-surface-elevated disabled:opacity-40"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Peeking Product Lineup */}
        <div
          className="mt-10 overflow-visible"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex gap-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(calc(-${offset} * (31% + 24px)))`,
            }}
          >
            {PRODUCT_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group w-[82%] shrink-0 sm:w-[46%] lg:w-[31%]"
              >
                {/* Portrait Visual Card */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl border border-border-subtle bg-[#14121D]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Solid dark bottom label bar (zero gradients) */}
                  <div className="absolute inset-x-0 bottom-0 bg-[#14121D]/85 px-5 py-4">
                    <h3 className="font-sans text-xl font-bold tracking-tight text-white">
                      {item.name}
                    </h3>
                  </div>
                </div>

                {/* Copy & Action Link Below Card */}
                <p className="mt-4 font-serif text-[15px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <TransitionLink
                  href="/contact"
                  className="mt-2.5 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-purple-600 transition-colors hover:text-purple-700"
                >
                  <span>{item.cta}</span>
                  <span aria-hidden="true">›</span>
                </TransitionLink>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
