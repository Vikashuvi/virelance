"use client";

import Link from "next/link";

interface ProductListingItem {
  id: string;
  num: string;
  name: string;
  description: string;
  cta: string;
  spanClass: string;
}

const PRODUCT_ITEMS: ProductListingItem[] = [
  {
    id: "school-erp",
    num: "01",
    name: "School ERP",
    description:
      "Automate admissions, attendance, fee collection, timetables, and parent portals in one platform.",
    cta: "Explore School ERP",
    spanClass: "lg:col-span-3",
  },
  {
    id: "commerce-suite",
    num: "02",
    name: "Commerce Suite",
    description:
      "Multi-branch POS, real-time inventory sync, GST invoicing, and supplier analytics.",
    cta: "Explore Commerce Suite",
    spanClass: "lg:col-span-3",
  },
  {
    id: "flow-crm",
    num: "03",
    name: "Flow CRM",
    description:
      "Track leads, automate follow-ups, and measure team conversion metrics effortlessly.",
    cta: "Explore Flow CRM",
    spanClass: "lg:col-span-2",
  },
  {
    id: "clinic-hms",
    num: "04",
    name: "Clinic & HMS",
    description:
      "Streamline patient appointments, digital prescriptions, lab reports, and billing.",
    cta: "Explore Clinic & HMS",
    spanClass: "lg:col-span-2",
  },
  {
    id: "custom-saas",
    num: "05",
    name: "SaaS Starter Core",
    description:
      "Multi-tenant billing, role-based access, and analytics ready for rapid product launches.",
    cta: "Explore SaaS Core",
    spanClass: "lg:col-span-2",
  },
];

export function StripeProductListing() {
  return (
    <section
      id="product-lineup"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Top 2-Column Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 className="max-w-md font-sans text-3xl font-bold leading-[1.15] tracking-[-0.03em] text-foreground sm:text-4xl">
              Build a software foundation that enables faster growth
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="max-w-md font-serif text-base leading-relaxed text-muted-foreground sm:text-lg lg:ml-auto">
              From School ERP platforms to multi-branch retail and healthcare
              systems, Virelance builds ready-to-use digital products designed
              for real-world operations.
            </p>
          </div>
        </div>

        {/* 2 + 3 Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-6">
          {PRODUCT_ITEMS.map((item) => (
            <Link
              key={item.id}
              href="/contact"
              className={`group flex min-h-[220px] flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-7 transition-colors duration-200 hover:border-purple-600/60 hover:bg-surface-elevated sm:p-8 ${item.spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-sans text-xs font-bold tracking-[0.16em] text-purple-600">
                    {item.num}
                  </span>
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300"
                  >
                    <path
                      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="mt-5 font-sans text-xl font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-2xl">
                  {item.name}
                </h3>

                <p className="mt-3 font-serif text-[15px] leading-relaxed text-muted-foreground sm:text-base">
                  {item.description}
                </p>
              </div>

              <span className="mt-8 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-purple-300 transition-colors group-hover:text-white">
                <span>{item.cta}</span>
                <span aria-hidden="true">›</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
