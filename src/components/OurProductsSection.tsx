import Link from "next/link";
import { Button } from "@/components/ui/Button";

const BENTO_PRODUCTS = [
  {
    title: "Virelance School ERP",
    category: "Education · ERP",
    description:
      "Complete campus operations in one platform—automating admissions, attendance, fee collection, timetables, and parent communication.",
    span: "lg:col-span-7",
  },
  {
    title: "Virelance Commerce Suite",
    category: "Retail · Inventory",
    description:
      "Multi-branch billing, real-time inventory sync, GST invoicing, and supplier analytics built for fast-moving retail and wholesale teams.",
    span: "lg:col-span-5",
  },
  {
    title: "Virelance Flow CRM",
    category: "Sales · Automation",
    description:
      "Track leads, automate follow-up workflows, and monitor team conversion metrics from a clean, distraction-free workspace.",
    span: "lg:col-span-5",
  },
  {
    title: "Virelance Clinic & HMS",
    category: "Healthcare · Operations",
    description:
      "Streamline patient appointments, digital prescriptions, lab reports, and pharmacy billing for clinics and diagnostic centres.",
    span: "lg:col-span-7",
  },
];

export function OurProductsSection() {
  return (
    <section
      id="products"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Top Split Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 font-sans text-xs font-bold uppercase tracking-[0.14em] text-purple-400">
              Our Products
            </p>
            <h2 className="font-sans text-4xl font-extrabold leading-[1.05] tracking-[-0.03em] text-foreground sm:text-5xl">
              Ready-to-Use Software
            </h2>
          </div>

          <p className="max-w-sm font-serif text-base leading-relaxed text-muted-foreground">
            Every product comes ready to deploy, tailored to real operational
            workflows, and backed by dedicated engineering support.
          </p>
        </div>

        {/* Text-Only Asymmetric Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {BENTO_PRODUCTS.map((product) => (
            <Link
              key={product.title}
              href="/products"
              className={`group flex min-h-[220px] flex-col justify-between rounded-2xl border border-white/10 bg-[#0D0D12] p-7 transition-colors duration-200 hover:border-white/25 hover:bg-[#111116] sm:p-8 ${product.span}`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.12em] text-purple-400">
                  {product.category}
                </span>
                <span
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-white"
                >
                  →
                </span>
              </div>

              <div className="mt-10">
                <h3 className="font-sans text-2xl font-bold tracking-tight text-foreground">
                  {product.title}
                </h3>
                <p className="mt-3 max-w-xl font-serif text-base leading-relaxed text-muted-foreground">
                  {product.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Bottom Action Bar */}
        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-border-subtle pt-8 sm:flex-row sm:items-center">
          <p className="font-sans text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            See them in action
          </p>

          <Button href="/products" variant="secondary" size="md">
            <span>Browse all products</span>
            <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
