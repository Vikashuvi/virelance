import { Button } from "@/components/ui/Button";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import GradientASCII from "@/components/GradientASCII";
import { IntroductionSection } from "@/components/IntroductionSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { OurProductsSection } from "@/components/OurProductsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { DevelopmentProcessSection } from "@/components/DevelopmentProcessSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-white">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Standard SaaS Hero Section on White with GradientASCII Top Backdrop */}
          <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-6 pt-[96px] pb-16 sm:px-10 sm:pt-[112px] sm:pb-20">
            {/* Interactive Purple & White GradientASCII at top behind hero */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[540px] sm:h-[640px]"
            >
              <GradientASCII
                lightMode={true}
                colors={["#c4b5fd", "#ede9fe", "#ddd6fe", "#a78bfa"]}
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

            <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
              {/* Top Announcement Pill */}
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white px-2.5 py-1">
                <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-sans text-[11px] font-bold text-white">
                  Virelance
                </span>
                <span className="pr-1.5 font-sans text-xs font-medium text-foreground">
                  Custom Software &amp; Digital Products
                </span>
              </div>

              {/* Bold Manrope Display Headline */}
              <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-[#14121D] sm:text-6xl lg:text-[4.25rem]">
                Turning Vision
                <br />
                Into <span className="text-purple-700">Technology.</span>
              </h1>

              {/* IM Fell DW Pica Paratext */}
              <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-[#14121D] sm:text-xl">
                We build custom software solutions and ready-to-use digital
                products that help businesses solve problems, simplify
                operations and grow with confidence.
              </p>

              {/* Dual Unified Pill CTAs */}
              <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                <Button href="/contact" variant="primary" size="md" className="w-full px-7 sm:w-auto">
                  <span>Discuss Your Project</span>
                  <span aria-hidden="true">→</span>
                </Button>
                <Button href="/products" variant="secondary" size="md" className="w-full px-7 sm:w-auto">
                  Explore Our Products
                </Button>
              </div>
            </div>

            {/* Framed SaaS Product Video Showcase */}
            <div className="relative z-10 mx-auto mt-14 w-full max-w-5xl rounded-2xl border border-border-subtle bg-white p-2.5 sm:mt-16 sm:p-3.5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#14121D]">
                <video
                  src="/videos/hero-showcase.mp4"
                  poster="/images/hero/saas-showcase.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Virelance software product showcase"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </section>

          {/* Scroll-Reveal Introduction Section */}
          <IntroductionSection />

          {/* Formix-Inspired Interactive What We Do Section (6 Rows) */}
          <WhatWeDoSection />

          {/* Relab-Inspired Our Products Carousel */}
          <OurProductsSection />

          {/* Why Choose Virelance */}
          <WhyChooseSection />

          {/* Our Development Process */}
          <DevelopmentProcessSection />

          {/* Relab-Style Purple CTA Banner */}
          <CtaSection />
        </main>

        {/* AWSMD-Style Atmospheric Gradient Footer */}
        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
