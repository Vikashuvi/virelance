import { Button } from "@/components/ui/Button";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand",
    description:
      "We study your requirements, challenges and business objectives.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We define the features, system structure and development approach.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We create user-friendly interfaces and practical workflows.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "We build and integrate the software based on the approved requirements.",
  },
  {
    step: "05",
    title: "Test",
    description:
      "We validate functionality, performance and usability.",
  },
  {
    step: "06",
    title: "Deploy & Support",
    description:
      "We launch the solution and provide ongoing support as agreed.",
  },
];

export function DevelopmentProcessSection() {
  return (
    <section
      id="development-process"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Our Development Process
              </p>

              <h2 className="mt-4 font-sans text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
                From Business Problem to Working Solution.
              </h2>

              <p className="mt-4 max-w-md font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
                A structured, transparent workflow that turns real operational
                requirements into reliable, production-ready software.
              </p>

              <div className="mt-8">
                <Button href="/contact" variant="primary" size="md" className="px-7">
                  Start Your Project
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Hairline-Divided List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-border-subtle border-y border-border-subtle">
              {PROCESS_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-baseline gap-4 py-6 sm:gap-10 sm:py-7"
                >
                  <span className="w-8 shrink-0 font-sans text-xs font-bold tracking-wider text-purple-600">
                    {item.step}
                  </span>

                  <div className="min-w-0 flex-1 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground sm:col-span-4">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-serif text-[15px] leading-relaxed text-muted-foreground sm:col-span-8 sm:mt-0">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
