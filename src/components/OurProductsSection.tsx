"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

interface ProductItem {
  id: string;
  tags: [string, string];
  title: string;
  description: string;
  frameBg: string;
  image: string;
}

const PRODUCTS: ProductItem[] = [
  {
    id: "school-erp",
    tags: ["Education", "ERP"],
    title: "Virelance School ERP",
    description:
      "Complete campus operations in one platform—automating admissions, attendance, fee collection, timetables, and parent communication.",
    frameBg: "bg-purple-600",
    image: "/images/hero/campaign-4.jpg",
  },
  {
    id: "commerce-suite",
    tags: ["Retail", "Inventory"],
    title: "Virelance Commerce Suite",
    description:
      "Multi-branch billing, real-time inventory sync, GST invoicing, and supplier analytics built for fast-moving retail and wholesale teams.",
    frameBg: "bg-[#14121D]",
    image: "/images/hero/campaign-1.jpg",
  },
  {
    id: "flow-crm",
    tags: ["Sales", "Automation"],
    title: "Virelance Flow CRM",
    description:
      "Track leads, automate follow-up workflows, and monitor team conversion metrics from a clean, distraction-free workspace.",
    frameBg: "bg-purple-100",
    image: "/images/hero/campaign-2.jpg",
  },
  {
    id: "clinic-hms",
    tags: ["Healthcare", "Operations"],
    title: "Virelance Clinic & HMS",
    description:
      "Streamline patient appointments, digital prescriptions, lab reports, and pharmacy billing for clinics and diagnostic centres.",
    frameBg: "bg-purple-600",
    image: "/images/hero/campaign-5.jpg",
  },
];

export function OurProductsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const prev = () => {
    setActiveIndex((i) => (i === 0 ? PRODUCTS.length - 1 : i - 1));
  };

  const next = () => {
    setActiveIndex((i) => (i === PRODUCTS.length - 1 ? 0 : i + 1));
  };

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
      id="products"
      className="w-full overflow-hidden border-t border-border-subtle bg-surface py-20 sm:py-28"
    >
      {/* Header + Prev / Next Controls */}
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="mb-4 inline-flex items-center rounded-full border border-border-subtle bg-white px-3.5 py-1 font-sans text-xs font-semibold text-purple-700">
              Our Products
            </span>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
              Ready-to-Use Software
            </h2>
          </div>

          {/* Prev / Next Pill Controls */}
          <div className="flex items-center gap-2.5">
            <Button
              variant="secondary"
              size="md"
              onClick={prev}
              ariaLabel="Previous product"
            >
              <span aria-hidden="true">←</span>
              <span>Prev</span>
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={next}
              ariaLabel="Next product"
            >
              <span>Next</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Centered Mask with Overflow Visible (Relab-style peeking adjacent cards) */}
      <div
        className="mx-auto mt-12 w-full max-w-[820px] px-6 sm:mt-16 sm:px-4"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.215,0.61,0.355,1)]"
          style={{
            transform: `translateX(calc(-${activeIndex} * (100% + 16px)))`,
            gap: "16px",
          }}
        >
          {PRODUCTS.map((product, idx) => {
            const isActive = idx === activeIndex;
            return (
              <article
                key={product.id}
                aria-hidden={!isActive}
                className={`w-full shrink-0 rounded-[32px] border border-border-subtle bg-white p-5 transition-opacity duration-500 sm:p-8 ${
                  isActive ? "opacity-100" : "opacity-60"
                }`}
              >
                <div className="flex h-full flex-col justify-between gap-8 md:flex-row md:items-center md:gap-10">
                  {/* Left Column: Tags, Title, Paratext, Pill CTA */}
                  <div className="flex flex-1 flex-col justify-between gap-8 md:min-h-[410px]">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        {product.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-3 py-1 font-sans text-xs font-semibold text-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="font-sans text-2xl font-bold leading-[1.12] tracking-[-0.025em] text-foreground sm:text-3xl">
                        {product.title}
                      </h3>
                    </div>

                    <div className="space-y-6">
                      <p className="font-serif text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                        {product.description}
                      </p>

                      <Button
                        href="/contact"
                        variant="primary"
                        size="md"
                        tabIndex={isActive ? 0 : -1}
                      >
                        Request Demo
                      </Button>
                    </div>
                  </div>

                  {/* Right Column: Framed Media Card */}
                  <div
                    className={`relative flex h-[280px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[24px] p-4 md:h-[410px] md:w-[320px] md:p-7 ${product.frameBg}`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-2xl border border-white/25 bg-white">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Slide Indicator Dots */}
        <div className="mt-8 flex items-center justify-center gap-2">
          {PRODUCTS.map((product, idx) => (
            <button
              key={product.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Show ${product.title}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-7 bg-purple-600"
                  : "w-2 bg-border-strong hover:bg-purple-400"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
