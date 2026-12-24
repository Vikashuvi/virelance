"use client";

import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function AboutHero() {
  const heroRef = useRef<HTMLElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const mx = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const my = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));

    el.style.setProperty("--mx", mx.toFixed(4));
    el.style.setProperty("--my", my.toFixed(4));
  };

  const handlePointerLeave = () => {
    const el = heroRef.current;
    if (!el) return;
    el.style.setProperty("--mx", "0.5");
    el.style.setProperty("--my", "0.5");
  };

  return (
    <section
      ref={heroRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--mx": "0.5",
          "--my": "0.5",
        } as React.CSSProperties
      }
      className="relative flex min-h-[calc(100dvh-16px)] w-full flex-col justify-between overflow-hidden bg-white px-6 pt-28 pb-12 sm:px-10 sm:pt-36 sm:pb-16"
    >
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between">
        {/* Center Oversized Display Title + Cursor-Following Image */}
        <div className="relative my-auto flex flex-col items-center justify-center py-10 text-center select-none sm:py-14">
          {/* Line 1 (Behind floating image) */}
          <h1 className="relative z-0 font-sans text-[clamp(2.25rem,10.5vw,9.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-[#9E99B0]">
            Building
          </h1>

          {/* Floating Cursor-Following Image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <div
              className="w-[180px] overflow-hidden sm:w-[220px] md:w-[260px] lg:w-[300px]"
              style={{
                transform:
                  "translate(calc((var(--mx, 0.5) - 0.5) * 180%), calc((var(--my, 0.5) - 0.5) * 90%))",
                transition: "transform 0.2s ease-out",
                willChange: "transform",
              }}
            >
              <div className="relative aspect-[1.26/1] w-full bg-surface-elevated">
                <Image
                  src="/images/hero/campaign-2.jpg"
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 180px, (max-width: 1024px) 260px, 300px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Line 2 (Above image with difference blend) */}
          <div
            aria-hidden="true"
            className="relative z-20 -mt-1 font-sans text-[clamp(2.25rem,10.5vw,9.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white mix-blend-difference sm:-mt-3"
          >
            Technology
          </div>
          <span className="sr-only">
            Building Technology Around Real-World Needs.
          </span>
        </div>

        {/* Bottom Bar: Editorial Paratext + Unified CTA */}
        <div className="relative z-10 flex flex-col items-start justify-between gap-6 border-b border-border-subtle pb-6 sm:flex-row sm:items-end">
          <div className="max-w-md space-y-2">
            <p className="font-serif text-base leading-relaxed text-foreground sm:text-[17px]">
              Virelance is a technology solutions company focused on developing
              customised software and practical digital products for businesses
              and institutions.
            </p>
            <p className="font-serif text-sm leading-relaxed text-muted-foreground sm:text-base">
              We believe the best technology begins with understanding the
              problem.
            </p>
          </div>

          <div className="shrink-0">
            <Button href="/contact" variant="primary" size="md" className="px-7">
              Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
