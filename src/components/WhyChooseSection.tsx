import Link from "next/link";
import { Button } from "@/components/ui/Button";

const REASONS = [
  {
    num: "01",
    label: "Discovery",
    title: "Problem-focused development",
    description:
      "We understand your challenges before recommending a solution.",
  },
  {
    num: "02",
    label: "Architecture",
    title: "Custom-built systems",
    description:
      "Software designed around your workflows and requirements.",
  },
  {
    num: "03",
    label: "Speed",
    title: "Ready-to-use products",
    description:
      "Existing solutions that help reduce development time.",
  },
  {
    num: "04",
    label: "Growth",
    title: "Scalable technology",
    description:
      "Systems designed to support evolving business needs.",
  },
  {
    num: "05",
    label: "Usability",
    title: "User-focused design",
    description:
      "Simple interfaces that make technology easier to use.",
  },
  {
    num: "06",
    label: "Partnership",
    title: "Ongoing collaboration",
    description:
      "We work with you throughout the development journey.",
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-virelance"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
              Why Choose Virelance
            </h2>
            <p className="mt-3 max-w-xl font-serif text-base leading-relaxed text-muted-foreground">
              We deliver practical software solutions grounded in real business
              workflows, clarity, and long-term reliability.
            </p>
          </div>

          <div className="shrink-0">
            <Button href="/contact" variant="secondary" size="md">
              <span>Discuss Your Project</span>
              <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>

        {/* Inset Container-Inside-Card Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((item) => (
            <Link
              key={item.num}
              href="/contact"
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D12] p-1.5 transition-colors duration-200 hover:border-purple-500/45 hover:bg-[#121218]"
            >
              {/* Inset Darker Inner Container */}
              <div className="flex min-h-[128px] flex-1 flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-[#060609] px-6 py-7 text-center">
                <h3 className="font-sans text-lg font-bold leading-snug tracking-tight text-white sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 max-w-xs font-sans text-xs leading-relaxed text-white/80">
                  {item.description}
                </p>
              </div>

              {/* Bottom Metadata Strip */}
              <div className="flex items-center justify-between px-3.5 py-2.5">
                <span className="font-sans text-[11px] font-medium text-white/75">
                  {item.label}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs text-white/75 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white"
                >
                  ↗
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
