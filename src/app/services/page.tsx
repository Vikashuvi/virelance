import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { ServicesBentoGrid } from "@/components/ServicesBentoGrid";
import Threads from "@/components/react-bits/Threads";

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Full-Bleed React Bits Hero */}
          <section className="relative flex min-h-[78svh] w-full items-end overflow-hidden bg-[#07070A] pt-[80px]">
            <div className="absolute inset-0">
              <Threads
                color="#7C3AED"
                accentColor="#C4B5FD"
                amplitude={1.2}
                distance={0.25}
                angle={18}
                speed={0.6}
                brightness={1.1}
                opacity={0.8}
                enableMouseInteraction
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#07070A]/35"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1180px] px-6 pb-14 pt-24 sm:px-10 sm:pb-20">
              <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
                {/* Left: Bold Display Heading + IM Fell Paratext */}
                <div className="max-w-2xl space-y-5">
                  <h1 className="font-sans text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.5rem]">
                    Software Development Services for Modern Businesses.
                  </h1>
                  <p className="max-w-xl font-serif text-lg leading-relaxed text-white/85 sm:text-xl">
                    From customised business applications to integrated
                    management systems, we develop digital solutions that
                    address your organisation&apos;s specific requirements.
                  </p>
                </div>

                {/* Right: Email Pill + Primary Button */}
                <form
                  action="/contact"
                  className="flex w-full max-w-md flex-col gap-2 rounded-2xl border border-border-subtle bg-surface-elevated p-2 sm:flex-row sm:items-center sm:gap-0 sm:rounded-full sm:p-1.5"
                >
                  <label htmlFor="services-hero-email" className="sr-only">
                    Work email address
                  </label>
                  <input
                    id="services-hero-email"
                    type="email"
                    placeholder="Type your email address"
                    className="h-10 min-w-0 flex-1 bg-transparent px-4 font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none sm:h-auto"
                  />
                  <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto">
                    Get Started
                  </Button>
                </form>
              </div>
            </div>
          </section>

          {/* Formix-Style Services Grid Section */}
          <section className="w-full bg-background py-20 sm:py-28">
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              {/* Header Row */}
              <div className="mb-14 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                <div>
                  <span className="mb-4 inline-flex items-center rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-sans text-xs font-semibold text-foreground">
                    Services
                  </span>
                  <h2 className="max-w-xl font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
                    Solutions built around your business workflows.
                  </h2>
                </div>

                <Button href="/contact" variant="secondary" size="md">
                  Discuss Your Software Requirements
                </Button>
              </div>

              {/* Bento Grid with React-Based Visual Components */}
              <ServicesBentoGrid />
            </div>
          </section>

          <CtaSection />
        </main>

        <Footer />
      </SmoothScrollProvider>
    </div>
  );
}
