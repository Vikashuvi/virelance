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
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Large "Introduction" Title */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SplitText
                tag="h2"
                text="Introduction"
                splitType="words"
                scrub
                from={{ opacity: 0.15, y: 20 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.18}
                rootMargin="-40px"
                className="w-full font-sans text-4xl font-extrabold leading-[1.02] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]"
              />
            </div>
          </div>

          {/* Right Column: Subheading + Introduction Content */}
          <div className="space-y-6 lg:col-span-7">
            <SplitText
              tag="h3"
              text="Technology Built Around Your Needs."
              splitType="words"
              scrub
              from={{ opacity: 0.15, y: 18 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.18}
              rootMargin="-40px"
              className="w-full font-sans text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-purple-400 sm:text-3xl lg:text-[2.25rem]"
            />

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
                className="w-full font-sans text-xl font-semibold leading-[1.45] tracking-[-0.02em] text-foreground/90 sm:text-2xl lg:text-[1.65rem]"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
