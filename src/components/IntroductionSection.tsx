"use client";

import { SplitText } from "@/components/SplitText";

const INTRO_PARAGRAPHS = [
  "Every business has different challenges. We believe technology should adapt to your business, not the other way around.",
  "At Virelance, we develop customised software solutions based on real-world business requirements. We also offer ready-to-use software products that help organisations manage their operations more efficiently.",
  "Whether you need a completely customised system or an existing software solution, we help you find the right technology for your goals.",
];

export function IntroductionSection() {
  return (
    <section
      id="introduction"
      className="w-full border-t border-border-subtle bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-6 text-center sm:px-10">
        <p className="mb-4 font-sans text-xs font-bold uppercase tracking-[0.14em] text-purple-600">
          Introduction
        </p>

        <SplitText
          tag="h2"
          text="Technology Built Around Your Needs."
          splitType="words"
          scrub
          from={{ opacity: 0.15, y: 20 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0.18}
          rootMargin="-40px"
          className="mb-10 w-full font-sans text-3xl font-extrabold tracking-[-0.03em] text-foreground sm:text-4xl"
        />

        <div className="space-y-6">
          {INTRO_PARAGRAPHS.map((text, idx) => (
            <SplitText
              key={idx}
              tag="p"
              text={text}
              splitType="words"
              scrub
              from={{ opacity: 0.18, y: 14 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.15}
              rootMargin="-30px"
              className="w-full font-sans text-2xl font-semibold leading-[1.38] tracking-[-0.02em] text-[#14121D] sm:text-3xl lg:text-[2rem]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
