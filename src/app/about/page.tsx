import Image from "next/image";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { TransitionLink } from "@/components/PageTransition";
import { AboutHero } from "@/components/AboutHero";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const ABOUT_PILLARS = [
  {
    num: "01",
    title: "Our Mission",
    image: "/images/hero/campaign-1.jpg",
    imageAlt: "Software solutions engineered for business operations",
    paragraphs: [
      "To develop accessible, reliable and meaningful software solutions that help businesses and institutions simplify their operations and achieve their goals.",
    ],
  },
  {
    num: "02",
    title: "Our Vision",
    image: "/images/hero/campaign-2.jpg",
    imageAlt: "Digital transformation and long-term technology partnership",
    paragraphs: [
      "To become a trusted technology solutions partner, helping organisations across industries adopt digital technology and build a more efficient future.",
    ],
  },
  {
    num: "03",
    title: "What Makes Us Different?",
    image: "/images/hero/campaign-3.jpg",
    imageAlt: "Tailored custom development and ready-to-use digital products",
    paragraphs: [
      "We do not believe in offering the same software to every business.",
      "We focus on understanding individual requirements, identifying operational challenges and selecting the right development approach.",
      "Our combination of custom development and ready-to-use products allows us to serve different technology needs through one platform.",
    ],
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-white">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main className="bg-white">
          {/* Formix-Inspired Cursor-Following Hero Section */}
          <AboutHero />

          {/* Who We Are (Left Editorial Copy + Right-Bleed Framed Image) */}
          <section
            id="who-we-are"
            className="overflow-hidden border-t border-border-subtle bg-white py-20 sm:py-28"
          >
            <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              {/* Left Column: Standalone Heading, Headline, Copy */}
              <div className="px-6 sm:px-10 lg:col-span-5 lg:pl-[max(2.5rem,calc((100vw-1180px)/2+2.5rem))] lg:pr-0">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-purple-600">
                  Who We Are
                </p>

                <h2 className="mt-4 font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                  Turning Business Challenges into Digital Solutions.
                </h2>

                <div className="mt-7 space-y-4 font-serif text-base leading-relaxed text-muted-foreground sm:text-[17px]">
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

              {/* Right Column: Full-Bleed Right-Extended Thick Framed Image */}
              <div className="pl-6 sm:pl-10 lg:col-span-7 lg:pl-0">
                <div className="rounded-l-3xl border-y border-l border-border-subtle bg-surface-elevated p-3 pr-0 sm:p-4 sm:pr-0">
                  <div className="relative min-h-[280px] w-full overflow-hidden rounded-l-2xl sm:min-h-[420px] lg:min-h-[540px]">
                    <Image
                      src="/images/hero/campaign-4.jpg"
                      alt="Virelance software engineering and digital product development"
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mission, Vision & What Makes Us Different */}
          <section className="border-t border-border-subtle bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              {/* Header Split Row */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <h2 className="max-w-xl font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
                  Purpose, direction, and how we build.
                </h2>

                <TransitionLink
                  href="/contact"
                  className="inline-flex w-fit font-sans text-sm font-semibold text-foreground underline decoration-border-subtle underline-offset-4 transition-colors hover:text-purple-600 hover:decoration-purple-600"
                >
                  Ready to get started? Contact us
                </TransitionLink>
              </div>

              {/* 3 Hairline-Divided Rows */}
              <div className="mt-14 divide-y divide-border-subtle border-y border-border-subtle">
                {ABOUT_PILLARS.map((item) => (
                  <article
                    key={item.num}
                    className="grid grid-cols-1 items-start gap-6 py-10 md:grid-cols-12 md:gap-8 sm:py-12"
                  >
                    {/* Thumbnail Image */}
                    <div className="md:col-span-4">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated sm:max-w-[260px]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 768px) 100vw, 260px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Index Number */}
                    <div className="md:col-span-2">
                      <span className="font-sans text-sm font-bold tracking-[0.12em] text-purple-600">
                        {item.num}
                      </span>
                    </div>

                    {/* Title & Editorial Copy */}
                    <div className="md:col-span-6">
                      <h3 className="font-sans text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                        {item.title}
                      </h3>
                      <div className="mt-3 space-y-3 font-serif text-base leading-relaxed text-muted-foreground sm:text-[17px]">
                        {item.paragraphs.map((text, idx) => (
                          <p key={idx}>{text}</p>
                        ))}
                      </div>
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
