import { Button } from "@/components/ui/Button";

const REASONS = [
  {
    num: "01",
    title: "Problem-focused development",
    description:
      "We understand your challenges before recommending a solution.",
  },
  {
    num: "02",
    title: "Custom-built systems",
    description:
      "Software designed around your workflows and requirements.",
  },
  {
    num: "03",
    title: "Ready-to-use products",
    description:
      "Existing solutions that help reduce development time.",
  },
  {
    num: "04",
    title: "Scalable technology",
    description:
      "Systems designed to support evolving business needs.",
  },
  {
    num: "05",
    title: "User-focused design",
    description:
      "Simple interfaces that make technology easier to use.",
  },
  {
    num: "06",
    title: "Ongoing collaboration",
    description:
      "We work with you throughout the development journey.",
  },
];

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-virelance"
      className="w-full border-t border-border-subtle bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Eyebrow */}
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-purple-600">
          Why Choose Virelance
        </p>

        {/* Header Split Row */}
        <div className="mt-4 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
              A Practical Approach
              <br />
              to Technology.
            </h2>

            <p className="mt-4 font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
              We deliver practical software solutions grounded in real business
              workflows, clarity, and long-term reliability.
            </p>
          </div>

          <div className="shrink-0">
            <Button href="/contact" variant="primary" size="md" className="px-7">
              Discuss Your Project
            </Button>
          </div>
        </div>

        {/* Architectural Hairline 3x2 Grid */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-border-subtle sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((item) => (
            <article
              key={item.num}
              className="group flex flex-col justify-between border-b border-r border-border-subtle bg-white p-8 transition-colors duration-200 hover:bg-surface-elevated sm:p-10"
            >
              <div className="flex items-center gap-3">
                <span className="font-sans text-xs font-bold tracking-[0.14em] text-purple-600">
                  {item.num}
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-6 bg-border-subtle transition-all duration-300 group-hover:w-12 group-hover:bg-purple-600"
                />
              </div>

              <div className="mt-12 sm:mt-16">
                <h3 className="font-sans text-xl font-bold tracking-tight text-foreground">
                  {item.title}
                </h3>

                <p className="mt-2.5 font-serif text-base leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
