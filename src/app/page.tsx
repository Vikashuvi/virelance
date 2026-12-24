import { Button } from "@/components/ui/Button";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import GradientASCII from "@/components/GradientASCII";
import LogoLoop, { type LogoLoopItem } from "@/components/LogoLoop";

const HERO_LOGOS: LogoLoopItem[] = [
  {
    title: "Next.js",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.75" />
          <path d="M8.5 16.5V8L17 18.5M15.5 8V13" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">Next.js</span>
      </span>
    ),
  },
  {
    title: "React",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">React</span>
      </span>
    ),
  },
  {
    title: "TypeScript",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M7.5 11H12.5M10 11V17M14.5 16.5C15 17 16.8 17.2 17.2 15.8C17.5 14.5 14.5 14.3 14.6 12.8C14.7 11.4 16.6 11.3 17.3 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">TypeScript</span>
      </span>
    ),
  },
  {
    title: "Tailwind CSS",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M6 10.5C7 7.5 9.5 6.5 12 8C14 9.2 15.5 10.5 18 9C17 12 14.5 13 12 11.5C10 10.3 8.5 9 6 10.5ZM3 15.5C4 12.5 6.5 11.5 9 13C11 14.2 12.5 15.5 15 14C14 17 11.5 18 9 16.5C7 15.3 5.5 14 3 15.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">Tailwind</span>
      </span>
    ),
  },
  {
    title: "Node.js",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
          <path d="M9.5 15V9L14.5 15V9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">Node.js</span>
      </span>
    ),
  },
  {
    title: "PostgreSQL",
    node: (
      <span className="inline-flex items-center gap-2.5 text-foreground/75 transition-colors hover:text-foreground">
        <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7" ry="3" stroke="currentColor" strokeWidth="1.75" />
          <path d="M5 6.5V17.5C5 19.16 8.13 20.5 12 20.5C15.87 20.5 19 19.16 19 17.5V6.5" stroke="currentColor" strokeWidth="1.75" />
          <path d="M5 12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12" stroke="currentColor" strokeWidth="1.75" />
        </svg>
        <span className="font-sans text-base font-bold tracking-tight">PostgreSQL</span>
      </span>
    ),
  },
];
import { IntroductionSection } from "@/components/IntroductionSection";
import { WhatWeDoSection } from "@/components/WhatWeDoSection";
import { OurProductsSection } from "@/components/OurProductsSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { DevelopmentProcessSection } from "@/components/DevelopmentProcessSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Black-First Hero Section with GradientASCII Top Backdrop */}
          <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 pt-[96px] pb-16 sm:px-10 sm:pt-[112px] sm:pb-20">
            {/* Interactive Purple GradientASCII at top behind hero */}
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

            <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
              {/* Top Announcement Pill */}
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface px-2.5 py-1">
                <span className="rounded-full bg-purple-600 px-2.5 py-0.5 font-sans text-[11px] font-bold text-white">
                  Virelance
                </span>
                <span className="pr-1.5 font-sans text-xs font-medium text-foreground">
                  Custom Software &amp; Digital Products
                </span>
              </div>

              {/* Bold Manrope Display Headline */}
              <h1 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-[4.25rem]">
                Turning Vision
                <br />
                Into <span className="text-purple-400">Technology.</span>
              </h1>

              {/* IM Fell DW Pica Paratext */}
              <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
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

            {/* React Bits LogoLoop */}
            <div className="relative z-10 mx-auto mt-16 w-full max-w-5xl sm:mt-20">
              <LogoLoop
                logos={HERO_LOGOS}
                speed={28}
                direction="left"
                gap={48}
                pauseOnHover
                scaleOnHover
                fadeOut
                ariaLabel="Technology stack and platform logos"
              />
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
