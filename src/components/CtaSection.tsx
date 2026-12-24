import { Button } from "@/components/ui/Button";

export function CtaSection() {
  return (
    <section id="contact" className="w-full bg-white px-4 py-14 sm:px-10 sm:py-24">
      <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[32px] bg-linear-to-br from-[#8B5CF6] via-[#7C3AED] to-[#5B21B6] px-6 py-14 text-center text-white sm:px-12 sm:py-24">
        {/* Left Geometric Shapes (Relab-style) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-64 sm:block"
        >
          <div className="absolute -left-16 -top-12 h-44 w-44 rounded-br-[64px] bg-white/12" />
          <div className="absolute left-12 top-28 h-40 w-40 rounded-tl-[56px] rounded-br-[56px] bg-white/14" />
          <div className="absolute -bottom-10 -left-12 h-36 w-36 rounded-tr-[48px] bg-white/10" />
          <div className="absolute -bottom-14 left-24 h-28 w-52 rounded-tl-[48px] rounded-tr-[48px] bg-white/12" />
        </div>

        {/* Right Geometric Shapes (Relab-style) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-64 sm:block"
        >
          <div className="absolute -right-8 -top-14 h-36 w-60 rounded-bl-[56px] rounded-br-[56px] bg-white/14" />
          <div className="absolute right-12 top-24 h-44 w-44 rounded-tl-[56px] rounded-br-[56px] bg-white/12" />
          <div className="absolute -right-10 -bottom-10 h-40 w-36 rounded-tl-[52px] bg-white/14" />
        </div>

        {/* Centered CTA Content */}
        <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
          {/* White Virelance Lockup */}
          <div className="mb-6 flex items-center gap-2 text-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/virelance-logo.svg"
              alt="Virelance"
              className="h-6 w-auto brightness-0 invert"
            />
          </div>

          <h2 className="font-sans text-3xl font-bold leading-[1.12] tracking-[-0.03em] text-white sm:text-5xl">
            Have a Problem That Needs a Technology Solution?
          </h2>

          <p className="mt-5 max-w-xl font-serif text-lg leading-relaxed text-purple-100 sm:text-xl">
            Let&apos;s understand your requirements and find the right way to
            build it. Whether you need custom software, a web application, a
            mobile app or an existing software product, Virelance is ready to
            help.
          </p>

          <div className="mt-9">
            <Button href="/contact" variant="inverted" size="md" className="px-8">
              Let&apos;s Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
