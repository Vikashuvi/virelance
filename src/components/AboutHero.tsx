"use client";

import { Button } from "@/components/ui/Button";
import GradientASCII from "@/components/GradientASCII";

export function AboutHero() {
  return (
    <section
      id="about-hero"
      className="relative flex min-h-[calc(100dvh-16px)] w-full flex-col justify-between overflow-hidden bg-background px-6 pt-28 pb-12 sm:px-10 sm:pt-36 sm:pb-16"
    >
      {/* Interactive Purple GradientASCII Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[540px] sm:h-[640px]"
      >
        <GradientASCII
          lightMode={false}
          colors={["#7c3aed", "#a78bfa", "#5b21b6", "#c4b5fd"]}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={11}
          density={0.75}
          glyphOpacity={0.42}
          gradientOpacity={0.55}
          glow={0.12}
          depthOfField={0}
          flicker={0.2}
          softness={0.5}
          scale={1}
          flow={0.5}
          speed={1}
          grain={0.08}
          scrambleRadius={0.1}
          mouseInteraction={true}
          clickEffect="wave"
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-between">
        {/* Center Oversized Display Title */}
        <div className="relative my-auto flex flex-col items-center justify-center py-10 text-center select-none sm:py-14">
          <h1 className="font-sans text-[clamp(2.25rem,10.5vw,9.5rem)] font-bold uppercase leading-[0.94] tracking-[-0.03em] text-white">
            Building
            <span className="-mt-1 block sm:-mt-3">Technology</span>
          </h1>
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
