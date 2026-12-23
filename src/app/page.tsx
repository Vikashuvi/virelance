import { Button } from "@/components/ui/Button";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CircularGallery } from "@/components/CircularGallery";
import { IntroductionSection } from "@/components/IntroductionSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { OurProductsSection } from "@/components/OurProductsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import {
  BuiltToScaleScribble,
  LeftHeadlineAccent,
} from "@/components/HeroScribbles";

const CAMPAIGN_ITEMS = [
  { image: "/images/hero/campaign-1.jpg", text: "Custom Software" },
  { image: "/images/hero/campaign-2.jpg", text: "Web Apps" },
  { image: "/images/hero/campaign-3.jpg", text: "Mobile Apps" },
  { image: "/images/hero/campaign-4.jpg", text: "School ERP" },
  { image: "/images/hero/campaign-5.jpg", text: "SaaS Products" },
  { image: "/images/hero/campaign-6.jpg", text: "Support" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-white">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
        {/* Hero Section */}
        <div className="flex min-h-screen flex-col justify-between bg-[#EAE7F3] pt-[72px] pb-10 sm:pt-[84px] sm:pb-12">
          {/* Top Hero Copy + Scribbles */}
          <section className="mx-auto flex w-full max-w-5xl flex-col items-center px-6 pt-6 text-center sm:pt-8">
            {/* Headline + Well-Spaced Hand-Drawn Scribbles */}
            <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center">
              <LeftHeadlineAccent className="absolute -top-2 left-4 hidden md:block lg:left-2" />

              <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4rem]">
                Turning Vision
                <br />
                Into <span className="text-purple-600">Technology.</span>
              </h1>

              <BuiltToScaleScribble className="absolute -bottom-8 -right-4 hidden md:flex lg:-right-12" />
            </div>

            {/* IM Fell DW Pica Paratext */}
            <p className="mt-5 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-[1.15rem]">
              We build custom software solutions and ready-to-use digital
              products that help businesses solve problems, simplify operations
              and grow with confidence. From industry-specific software and web
              applications to School ERP systems, we turn your requirements into
              practical technology solutions.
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
              className="h-[270px] sm:h-[320px] lg:h-[350px]"
            />
          </section>

          {/* Bottom Single CTA */}
          <section className="mx-auto flex w-full max-w-4xl items-center justify-center px-6 pt-1">
            <Button href="#contact" variant="primary" size="md" className="px-8">
              Discuss Your Project
            </Button>
          </section>
        </div>

        {/* Scroll-Reveal Introduction Section */}
        <IntroductionSection />

        {/* Formix-Inspired Interactive What We Do Section (6 Rows) */}
        <WhatWeDoSection />

        {/* Relab-Inspired Our Products Carousel */}
        <OurProductsSection />

        {/* Relab-Style Purple Gradient CTA Banner */}
        <CtaSection />
      </main>

        {/* AWSMD-Style Atmospheric Gradient Footer */}
        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
