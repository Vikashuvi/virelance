import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import Link from "next/link";
import { AboutHero } from "@/components/AboutHero";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const ABOUT_PILLARS = [
  {
    num: "01",
    title: "Our Mission",
    paragraphs: [
      "To develop accessible, reliable and meaningful software solutions that help businesses and institutions simplify their operations and achieve their goals.",
    ],
  },
  {
    num: "02",
    title: "Our Vision",
    paragraphs: [
      "To become a trusted technology solutions partner, helping organisations across industries adopt digital technology and build a more efficient future.",
    ],
  },
  {
    num: "03",
    title: "What Makes Us Different?",
    paragraphs: [
      "We do not believe in offering the same software to every business.",
      "We focus on understanding individual requirements, identifying operational challenges and selecting the right development approach.",
      "Our combination of custom development and ready-to-use products allows us to serve different technology needs through one platform.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main className="bg-background">
          {/* Formix-Inspired Cursor-Following Hero Section */}
          <AboutHero />

          {/* Who We Are (Text-Only Editorial Layout) */}
          <section
            id="who-we-are"
            className="border-t border-border-subtle bg-background py-20 sm:py-28"
          >
            <div className="mx-auto grid max-w-[1180px] grid-cols-1 items-start gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Label & Headline */}
              <div className="lg:col-span-5">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
                  Who We Are
                </p>

                <h2 className="mt-4 font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                  Turning Business Challenges into Digital Solutions.
                </h2>
              </div>

              {/* Right Column: Editorial Copy */}
              <div className="space-y-5 font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl lg:col-span-7">
                <p>
                  At Virelance, we work towards making technology more
                  accessible, practical and useful for organisations.
                </p>
                <p>
                  We specialise in understanding business requirements and
                  translating them into functional software solutions. Our
                  approach combines customised software development with
                  ready-to-use products that address common operational
                  challenges.
                </p>
                <p>
                  From developing industry-specific applications to providing
                  management software for educational institutions, our focus
                  remains on delivering solutions that create practical value.
                </p>
              </div>
            </div>
          </section>

          {/* Mission, Vision & What Makes Us Different */}
          <section className="border-t border-border-subtle bg-background py-20 sm:py-28">
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              {/* Header Split Row */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <h2 className="max-w-xl font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
                  Purpose, direction, and how we build.
                </h2>

                <Link
                  href="/contact"
                  className="inline-flex w-fit font-sans text-sm font-semibold text-foreground underline decoration-border-subtle underline-offset-4 transition-colors hover:text-purple-400 hover:decoration-purple-400"
                >
                  Ready to get started? Contact us
                </Link>
              </div>

              {/* 3 Hairline-Divided Rows */}
              <div className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
                {ABOUT_PILLARS.map((item) => (
                  <article
                    key={item.num}
                    className="grid grid-cols-1 items-start gap-6 py-12 md:grid-cols-12 md:gap-8 sm:py-16"
                  >
                    {/* Index Number */}
                    <div className="md:col-span-2">
                      <span className="font-sans text-base font-bold tracking-[0.14em] text-purple-600 sm:text-lg">
                        {item.num}
                      </span>
                    </div>

                    {/* Emphasized Title */}
                    <div className="md:col-span-4">
                      <h3 className="font-sans text-2xl font-extrabold leading-[1.12] tracking-[-0.02em] text-foreground sm:text-3xl lg:text-[2.125rem]">
                        {item.title}
                      </h3>
                    </div>

                    {/* Editorial Copy */}
                    <div className="space-y-4 font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl md:col-span-6">
                      {item.paragraphs.map((text, idx) => (
                        <p key={idx}>{text}</p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <CtaSection />
        </main>

        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
