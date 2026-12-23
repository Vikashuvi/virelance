import Link from "next/link";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { CircularGallery } from "@/components/CircularGallery";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import {
  CtaPointerScribble,
  ElevateBrandScribble,
  LeftHeadlineTicks,
} from "@/components/HeroScribbles";

const CAMPAIGN_ITEMS = [
  { image: "/images/hero/campaign-1.jpg", text: "Commerce" },
  { image: "/images/hero/campaign-2.jpg", text: "Footwear" },
  { image: "/images/hero/campaign-3.jpg", text: "Hardware" },
  { image: "/images/hero/campaign-4.jpg", text: "Editorial" },
  { image: "/images/hero/campaign-5.jpg", text: "Hospitality" },
  { image: "/images/hero/campaign-6.jpg", text: "Fashion" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#EAE7F3]">
      <ZeroFrameChrome />

      <main>
        <div className="flex min-h-screen flex-col justify-between pt-[72px] pb-10 sm:pt-[84px] sm:pb-12">
          {/* Top Hero Copy + Scribbles */}
          <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-3 text-center sm:pt-5">
            {/* Announcement Pill */}
            <div className="mb-5 inline-flex items-center rounded-full bg-purple-100 px-4 py-1.5">
              <span className="font-sans text-xs font-semibold text-purple-700">
                Trusted by 100+ high-growth brands
              </span>
            </div>

            {/* Headline + Well-Spaced Hand-Drawn Scribbles */}
            <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center">
              <LeftHeadlineTicks className="absolute -bottom-3 -left-2 hidden md:block lg:-left-10" />

              <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4rem]">
                Engage Audiences
                <br />
                with <span className="text-purple-600">Bold Creative</span>
              </h1>

              <ElevateBrandScribble className="absolute -bottom-8 -right-4 hidden md:flex lg:-right-14" />
            </div>

            {/* IM Fell DW Pica Paratext */}
            <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-[1.15rem]">
              Boost your brand with high-impact creative and precision growth
              engineering. Our team is ready to propel your pipeline forward.
            </p>
          </section>

          {/* Concave Cylindrical Media Strip */}
          <section className="my-1 w-full sm:my-2">
            <CircularGallery
              items={CAMPAIGN_ITEMS}
              bend={-3.4}
              borderRadius={0.07}
              scrollSpeed={2}
              scrollEase={0.06}
              autoScrollSpeed={0.018}
              className="h-[290px] sm:h-[350px] lg:h-[390px]"
            />
          </section>

          {/* Bottom Dashed-Ring CTA + Pointer Scribble */}
          <section className="mx-auto flex w-full max-w-4xl items-center justify-center px-6 pt-1">
            <div className="relative inline-flex items-center justify-center">
              <CtaPointerScribble className="absolute -left-28 top-1 hidden sm:flex" />

              <div className="rounded-full border border-dashed border-purple-400 p-1.5">
                <Link
                  href="#contact"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-purple-600 px-8 font-sans text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                >
                  Get Started
                </Link>
              </div>
            </div>
          </section>
        </div>

        {/* Formix-Inspired Interactive Services Section */}
        <WhatWeDoSection />
      </main>
    </div>
  );
}
