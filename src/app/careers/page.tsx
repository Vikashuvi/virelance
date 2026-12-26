import type { Metadata } from "next";
import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import { CareersRoles } from "@/components/CareersRoles";

export const metadata: Metadata = {
  title: "Careers — Virelance",
  description:
    "Join Virelance to build practical, reliable software solutions for modern businesses.",
};

export default function CareersPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main className="bg-background">
          {/* Editorial Hero Section */}
          <section className="mx-auto max-w-[1180px] px-6 pb-20 pt-32 sm:px-10 sm:pb-24 sm:pt-40">
            <div className="max-w-3xl space-y-6">
              <span className="inline-flex items-center rounded-lg border border-border-subtle bg-surface-elevated px-3.5 py-1.5 font-sans text-xs font-semibold text-purple-300">
                Careers
              </span>

              <h1 className="font-sans text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.5rem]">
                Build software that{" "}
                <span className="font-serif font-normal italic text-purple-300">
                  matters.
                </span>
              </h1>

              <p className="max-w-2xl font-serif text-lg leading-relaxed text-muted-foreground sm:text-xl">
                We&apos;re a small, focused team turning complex business
                workflows into dependable digital products. If you value clarity,
                ownership, and thoughtful craft, we&apos;d love to hear from
                you.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button href="#open-roles" variant="primary" size="md">
                  View open roles
                </Button>
                <Button href="/contact" variant="secondary" size="md">
                  Send general inquiry
                </Button>
              </div>
            </div>
          </section>

          {/* Open Positions */}
          <section
            id="open-roles"
            className="border-t border-border-subtle bg-background py-20 sm:py-28"
          >
            <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
              <div className="mb-10 space-y-3">
                <p className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-purple-300">
                  Open Positions
                </p>
                <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
                  Join the team.
                </h2>
              </div>

              <CareersRoles />

              {/* General Application Callout */}
              <div className="mt-14 flex flex-col justify-between gap-6 rounded-2xl border border-border-subtle bg-surface-elevated p-6 sm:flex-row sm:items-center sm:p-8">
                <div className="space-y-1.5">
                  <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-foreground">
                    Don&apos;t see a matching role?
                  </h3>
                  <p className="max-w-xl font-serif text-base leading-relaxed text-muted-foreground">
                    We&apos;re always glad to meet thoughtful engineers,
                    designers, and builders. Send us your portfolio or note and
                    we&apos;ll keep in touch.
                  </p>
                </div>

                <Button href="mailto:virelancetech@gmail.com?subject=General%20Application" variant="primary" size="md">
                  Email us
                </Button>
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
