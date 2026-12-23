import Link from "next/link";
import "./WhatWeDoSection.css";

interface ServiceItem {
  titleLine1: string;
  titleLine2: string;
  tags: [string, string];
  subtitle: string;
  description: string;
  image: string;
  href: string;
}

const SERVICES: ServiceItem[] = [
  {
    titleLine1: "Paid Media &",
    titleLine2: "Acquisition",
    tags: ["Strategy", "Performance"],
    subtitle: "Full-Funnel Revenue Scaling",
    description:
      "Precision media buying across Meta, Google, and TikTok engineered to lower acquisition costs and compound profitable return on ad spend.",
    image: "/images/hero/campaign-1.jpg",
    href: "#contact",
  },
  {
    titleLine1: "Brand Strategy",
    titleLine2: "& Identity",
    tags: ["Positioning", "Creative"],
    subtitle: "Category-Defining Storytelling",
    description:
      "Sharp market positioning, verbal identity, and visual systems that make your brand unmistakable in crowded feeds.",
    image: "/images/hero/campaign-2.jpg",
    href: "#contact",
  },
  {
    titleLine1: "Content &",
    titleLine2: "Short-Form",
    tags: ["Production", "UGC"],
    subtitle: "High-Velocity Social Engine",
    description:
      "Scroll-stopping creator videos, studio shoots, and iterative ad hooks tested weekly to keep creative fatigue at zero.",
    image: "/images/hero/campaign-4.jpg",
    href: "#contact",
  },
  {
    titleLine1: "SEO & Organic",
    titleLine2: "Growth",
    tags: ["Technical", "Editorial"],
    subtitle: "Compounding Search Authority",
    description:
      "Search architecture and editorial authority programs built to capture high-intent demand without paying for every click.",
    image: "/images/hero/campaign-5.jpg",
    href: "#contact",
  },
  {
    titleLine1: "Conversion &",
    titleLine2: "Web UX",
    tags: ["Design", "Optimization"],
    subtitle: "Landing Pages Built to Convert",
    description:
      "High-converting landing experiences, rapid A/B experimentation, and funnel diagnostics that turn traffic into pipeline.",
    image: "/images/hero/campaign-3.jpg",
    href: "#contact",
  },
  {
    titleLine1: "Lifecycle &",
    titleLine2: "Retention",
    tags: ["Automation", "CRM"],
    subtitle: "LTV & Repeat Purchase Loops",
    description:
      "Segmented email and SMS flows that nurture leads, recover abandoned intent, and maximize customer lifetime value.",
    image: "/images/hero/campaign-6.jpg",
    href: "#contact",
  },
];

export function WhatWeDoSection() {
  return (
    <section
      id="services"
      className="w-full border-t border-border-subtle bg-white py-20 sm:py-28"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        <div className="mb-14 max-w-sm sm:mb-20">
          <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-purple-600">
            Our Capabilities
          </p>
          <h2 className="font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl">
            What We Do
          </h2>
        </div>
      </div>

      {/* 6 Interactive Service Rows */}
      <div role="list" className="w-full border-t border-border-subtle">
        {SERVICES.map((service) => (
          <div key={service.titleLine1 + service.titleLine2} role="listitem">
            <Link
              href={service.href}
              className="wwd_row block w-full border-b border-border-subtle py-9 text-foreground sm:py-10"
            >
              <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
                <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end lg:gap-12">
                  {/* Left Group: Tag Pills + 2-Line Title */}
                  <div className="flex flex-col items-start gap-6 lg:flex-1 lg:flex-row lg:items-end lg:gap-16">
                    <div className="order-2 flex shrink-0 items-center gap-2.5 lg:order-1">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="wwd_tag inline-flex items-center justify-center rounded-lg bg-surface-elevated px-4 py-2.5 font-sans text-xs font-semibold text-foreground"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3 className="order-1 font-sans text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-4xl lg:order-2">
                      {service.titleLine1}
                      <br />
                      {service.titleLine2}
                    </h3>
                  </div>

                  {/* Right Column: Subtitle + Hover-Revealed Paratext & Image */}
                  <div className="w-full lg:w-[330px] lg:shrink-0">
                    <p className="font-sans text-base font-semibold tracking-tight">
                      {service.subtitle}
                    </p>

                    <div className="wwd_reveal">
                      <p className="wwd_desc py-4 font-serif text-[15px] leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                      <div className="overflow-hidden rounded-xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={service.image}
                          alt={`${service.titleLine1} ${service.titleLine2}`}
                          loading="lazy"
                          className="h-[183px] w-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
