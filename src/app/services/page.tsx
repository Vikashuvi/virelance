import { ZeroFrameChrome } from "@/components/ZeroFrameChrome";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/Button";
import "./services.css";

interface ServiceCard {
  num: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bullets?: string[];
  ctaLabel?: string;
}

const SERVICE_CARDS: ServiceCard[] = [
  {
    num: "01",
    category: "Custom Software",
    title: "Custom Software Development",
    subtitle: "Software Designed Around Your Business.",
    description:
      "Every organisation operates differently. We develop customised software that matches your business processes, requirements and objectives.",
    image: "/images/hero/campaign-1.jpg",
    bullets: [
      "Business process automation",
      "Industry-specific management systems",
      "Custom ERP development",
      "CRM and workflow applications",
      "Database-driven applications",
      "Third-party API integrations",
    ],
    ctaLabel: "Discuss Your Software Requirements",
  },
  {
    num: "02",
    category: "Web Apps",
    title: "Web Application Development",
    subtitle: "Build Powerful Digital Experiences.",
    description:
      "We develop modern web applications that make business operations easier, improve accessibility and connect users through a centralised digital platform.",
    image: "/images/hero/campaign-2.jpg",
  },
  {
    num: "03",
    category: "Mobile Apps",
    title: "Mobile Application Development",
    subtitle: "Your Business, Connected Through Mobile.",
    description:
      "We develop mobile applications that help organisations improve communication, accessibility and user engagement.",
    image: "/images/hero/campaign-4.jpg",
  },
  {
    num: "04",
    category: "ERP Systems",
    title: "ERP & Management Software",
    subtitle: "Bring Your Operations Together.",
    description:
      "Our ERP development approach helps businesses and institutions manage multiple activities through integrated software systems.",
    image: "/images/hero/campaign-5.jpg",
  },
  {
    num: "05",
    category: "SaaS",
    title: "SaaS Product Development",
    subtitle: "From Software Ideas to Scalable Products.",
    description:
      "We help transform software concepts into functional SaaS platforms with practical features, structured workflows and scalable architecture.",
    image: "/images/hero/campaign-3.jpg",
  },
  {
    num: "06",
    category: "Support",
    title: "Maintenance & Support",
    subtitle: "Technology That Continues to Evolve.",
    description:
      "We assist with software maintenance, technical improvements, troubleshooting and feature enhancements based on project requirements.",
    image: "/images/hero/campaign-6.jpg",
  },
];

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <ZeroFrameChrome />

      <SmoothScrollProvider>
        <main>
          {/* Zenvira-Inspired Full-Bleed Image Hero */}
          <section className="relative flex min-h-[78svh] w-full items-end overflow-hidden bg-[#14121D] pt-[80px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero/campaign-4.jpg"
              alt="Software engineering workspace"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#14121D]/70"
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

              {/* 6-Card Grid (Formix Journal-Style Square-to-Circle Hover) */}
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {SERVICE_CARDS.map((card) => (
                  <article
                    key={card.num}
                    className="svc_card group flex flex-col gap-3"
                  >
                    {/* 1:1 Square Image smoothly morphing into a Circle on hover */}
                    <div className="svc_img_wrap aspect-square w-full bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image}
                        alt={card.title}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Clean Formix Typography Below Image */}
                    <h3 className="font-sans text-2xl font-medium leading-[1.3] tracking-[-0.02em] text-foreground">
                      {card.title}
                    </h3>
                    <p className="font-serif text-[15px] leading-relaxed text-muted-foreground">
                      {card.description}
                    </p>
                    <div className="flex items-center gap-3 font-sans text-sm">
                      <span className="font-medium text-foreground">
                        {card.subtitle}
                      </span>
                      <span className="text-muted-foreground">
                        {card.category}
                      </span>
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
