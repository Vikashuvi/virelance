import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";

const PRINCIPLES = [
  {
    number: "01",
    title: "Built Around Your Workflows",
    description:
      "Every organisation operates differently. We design software that adapts to your processes rather than forcing your team into rigid templates.",
  },
  {
    number: "02",
    title: "Practical Engineering",
    description:
      "We focus on reliable architecture, clean interfaces, and maintainable systems that solve real operational challenges from day one.",
  },
  {
    number: "03",
    title: "Ready-to-Use & Custom Solutions",
    description:
      "Whether you need bespoke software from the ground up or a proven product like our School ERP and management suites, we deliver what fits best.",
  },
  {
    number: "04",
    title: "Long-Term Partnership",
    description:
      "Technology evolves alongside your business. We provide ongoing support, enhancements, and technical guidance as your requirements grow.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full bg-white">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main className="bg-white">
          {/* Hero Section */}
          <section className="mx-auto max-w-5xl px-6 pt-28 pb-16 text-center sm:px-10 sm:pt-36 sm:pb-24">
            <span className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-sans text-xs font-semibold text-foreground">
              About Virelance
            </span>

            <h1 className="mt-6 font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.035em] text-foreground sm:text-6xl">
              Technology Built Around{" "}
              <span className="text-purple-600">Real Needs.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
              At Virelance, we develop customised software solutions and
              ready-to-use digital products that help businesses and
              institutions simplify operations and grow with confidence.
            </p>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <Button href="/contact" variant="primary" size="md" className="w-full px-7 sm:w-auto">
                Discuss Your Project
              </Button>
              <Button href="/services" variant="secondary" size="md" className="w-full px-7 sm:w-auto">
                Explore Services
              </Button>
            </div>
          </section>

          {/* Principles Grid */}
          <section className="border-t border-border-subtle bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              <div className="max-w-2xl">
                <h2 className="font-sans text-3xl font-extrabold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl">
                  How we approach every build.
                </h2>
                <p className="mt-4 font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
                  From discovery and system design to deployment and ongoing
                  support, our focus is on clarity, usability, and long-term
                  reliability.
                </p>
              </div>

              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
                {PRINCIPLES.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-2xl border border-border-subtle bg-surface-elevated p-7 sm:p-8"
                  >
                    <span className="font-sans text-xs font-bold tracking-wider text-purple-600">
                      {item.number}
                    </span>
                    <h3 className="mt-3 font-sans text-xl font-bold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-3 font-serif text-base leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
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
