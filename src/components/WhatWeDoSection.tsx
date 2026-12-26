import Link from "next/link";
import "./WhatWeDoSection.css";

interface ServiceItem {
  num: string;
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
    num: "01",
    titleLine1: "Custom Software",
    titleLine2: "Development",
    tags: ["Custom", "Architecture"],
    subtitle: "Tailored to Your Business Processes",
    description:
      "We design and develop software tailored to your business processes, operational challenges and industry requirements. Every solution is planned around your specific needs.",
    image: "/images/services/custom-software.webp",
    href: "/contact",
  },
  {
    num: "02",
    titleLine1: "Web Application",
    titleLine2: "Development",
    tags: ["Web", "Workflows"],
    subtitle: "Responsive & Scalable Web Systems",
    description:
      "We build responsive, scalable and user-friendly web applications that help businesses manage information, automate workflows and deliver better digital experiences.",
    image: "/images/services/web-app.webp",
    href: "/contact",
  },
  {
    num: "03",
    titleLine1: "Mobile Application",
    titleLine2: "Development",
    tags: ["iOS & Android", "Mobile"],
    subtitle: "Convenient Digital Experiences",
    description:
      "We develop mobile applications that connect your business with customers, employees and users through convenient digital experiences.",
    image: "/images/services/mobile-app.webp",
    href: "/contact",
  },
  {
    num: "04",
    titleLine1: "ERP & Business",
    titleLine2: "Management",
    tags: ["ERP", "Operations"],
    subtitle: "Integrated Management Systems",
    description:
      "We create integrated management systems that help organisations manage daily operations, improve coordination and access important business information.",
    image: "/images/services/erp-management.webp",
    href: "/contact",
  },
  {
    num: "05",
    titleLine1: "SaaS Product",
    titleLine2: "Development",
    tags: ["SaaS", "Scalable"],
    subtitle: "From Planning to Production",
    description:
      "From product planning to development, we help transform ideas into functional software products designed for long-term use and scalability.",
    image: "/images/services/saas-product.webp",
    href: "/contact",
  },
  {
    num: "06",
    titleLine1: "Software Maintenance",
    titleLine2: "& Support",
    tags: ["Support", "Reliability"],
    subtitle: "Ongoing Technical Partnership",
    description:
      "We provide ongoing technical support, improvements and software updates to help your digital systems remain useful as your requirements evolve.",
    image: "/images/services/maintenance-support.webp",
    href: "/contact",
  },
];

export function WhatWeDoSection() {
  return (
    <section
      id="services"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      {/* Section Heading */}
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        <div className="mb-14 max-w-2xl sm:mb-20">
          <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-purple-600">
            What We Do
          </p>
          <h2 className="font-sans text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground sm:text-5xl">
            Technology Solutions That Make Business Simpler.
          </h2>
        </div>
      </div>

      {/* 6 Interactive Service Rows */}
      <div role="list" className="w-full border-t border-border-subtle">
        {SERVICES.map((service) => (
          <div key={service.num} role="listitem">
            <Link
              href={service.href}
              className="wwd_row block w-full border-b border-border-subtle py-9 text-foreground sm:py-10"
            >
              <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
                <div className="flex flex-col items-start gap-6 lg:grid lg:grid-cols-[250px_1fr_340px] lg:items-end lg:gap-10">
                  {/* Column 1: Tag Pills */}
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

                  {/* Column 2: Number + 2-Line Title */}
                  <div className="order-1 lg:order-2">
                    <span className="mb-1.5 block font-mono text-xs font-semibold opacity-60">
                      {service.num}.
                    </span>
                    <h3 className="font-sans text-3xl font-bold leading-[1.08] tracking-[-0.025em] sm:text-4xl">
                      {service.titleLine1}
                      <br />
                      {service.titleLine2}
                    </h3>
                  </div>

                  {/* Column 3: Subtitle + Hover-Revealed Paratext & Image */}
                  <div className="order-3 w-full">
                    <p className="font-sans text-base font-semibold tracking-tight">
                      {service.subtitle}
                    </p>

                    <div className="wwd_reveal">
                      <p className="wwd_desc py-4 font-serif text-[15px] leading-relaxed text-muted-foreground">
                        {service.description}
                      </p>
                      <div className="overflow-hidden rounded-xl bg-white">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={service.image}
                          alt={`${service.titleLine1} ${service.titleLine2}`}
                          loading="lazy"
                          className="h-[183px] w-full object-contain p-2"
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
