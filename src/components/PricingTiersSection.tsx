"use client";

import { useState } from "react";
import Link from "next/link";

type BillingMode = "annual" | "quarterly";

interface TierItem {
  id: string;
  name: string;
  description: string;
  annualBillingNote: string;
  quarterlyBillingNote: string;
  audience: string;
  features: string[];
  ctaLabel: string;
  highlighted?: boolean;
}

const TIERS: TierItem[] = [
  {
    id: "foundation",
    name: "Foundation Tier",
    description:
      "Designed for high-growth tech startups and focused teams looking to establish modern cloud foundations.",
    annualBillingNote: "billed annually or monthly",
    quarterlyBillingNote: "billed per sprint",
    audience: "For: Early-stage & growing teams up to 25 engineers",
    features: [
      "Single-region cloud deployment architecture",
      "Virelance Core Engine standard runtime (up to 50k req/s)",
      "Basic Flow Automator (up to 15 active workflows)",
      "Community & standard email technical support",
      "Standard SSL & automated backup snapshotting",
      "Standard weekly telemetry reports",
    ],
    ctaLabel: "Request Tier Details",
  },
  {
    id: "accelerate",
    name: "Accelerate",
    description:
      "The optimal choice for scaling companies needing multi-region redundancy, advanced workflows, and proactive monitoring.",
    annualBillingNote: "custom enterprise agreement",
    quarterlyBillingNote: "billed per sprint",
    audience: "For: Scaling enterprises with multiple cross-functional squads",
    features: [
      "Multi-region high-availability cluster architecture",
      "Full Virelance Core Engine with auto-leveling throughput",
      "Unlimited Flow Automator workflows with AI decision nodes",
      "Virelance Pulse Observability with 30-day telemetry retention",
      "Dedicated engineering Slack channel & 4-hour SLA response",
      "Custom CI/CD GitOps deployment pipeline setup",
      "Quarterly architectural review and cost audit",
    ],
    ctaLabel: "Book Strategy Consultation",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise Bespoke",
    description:
      "Tailored for large organizations requiring bespoke development, zero-trust security perimeter, and embedded engineering squads.",
    annualBillingNote: "custom scoped engagement",
    quarterlyBillingNote: "billed per sprint",
    audience:
      "For: Global enterprises with mission-critical compliance & scale needs",
    features: [
      "Dedicated private cloud or on-premise VPC isolation",
      "Virelance Shield continuous zero-trust security & SOC2 suite",
      "Unlimited telemetry ingestion with custom data retention policies",
      "24/7/365 dedicated incident response team with 15-min SLA",
      "Embedded senior engineering squad for bespoke co-development",
      "Custom third-party enterprise integrations & data migrations",
      "Full source-code escrow and bespoke licensing terms",
    ],
    ctaLabel: "Speak with Enterprise Architect",
  },
];

function CheckIcon({ highlighted }: { highlighted?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`mt-1 h-3.5 w-3.5 shrink-0 ${
        highlighted ? "text-purple-300" : "text-purple-600"
      }`}
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 4.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PricingTiersSection() {
  const [billing, setBilling] = useState<BillingMode>("annual");

  return (
    <section
      id="pricing-tiers"
      className="w-full border-t border-border-subtle bg-background py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1180px] px-6 sm:px-10">
        {/* Heading + Billing Toggle */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="font-sans text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl">
              Predictable Tiers for{" "}
              <span className="text-purple-600">Every Stage of Scale</span>
            </h2>
            <p className="mt-4 font-serif text-base leading-relaxed text-muted-foreground sm:text-lg">
              Select the tier that aligns with your operational throughput. All
              agreements include verified SLAs and senior architectural support.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cadence"
            className="inline-flex w-fit shrink-0 items-center rounded-full border border-border-subtle bg-surface p-1"
          >
            <button
              type="button"
              onClick={() => setBilling("annual")}
              className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors sm:text-sm ${
                billing === "annual"
                  ? "bg-purple-600 text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Annual (Save 15%)
            </button>
            <button
              type="button"
              onClick={() => setBilling("quarterly")}
              className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-colors sm:text-sm ${
                billing === "quarterly"
                  ? "bg-purple-600 text-white"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Quarterly Sprints
            </button>
          </div>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            const billingNote =
              billing === "annual"
                ? tier.annualBillingNote
                : tier.quarterlyBillingNote;

            return (
              <article
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-7 transition-colors duration-200 sm:p-8 ${
                  isHighlighted
                    ? "border-purple-600/70 bg-surface-elevated"
                    : "border-border-subtle bg-surface hover:border-border-strong"
                }`}
              >
                <div>
                  <h3 className="font-sans text-xl font-extrabold tracking-[-0.02em] text-foreground sm:text-2xl">
                    {tier.name}
                  </h3>

                  <p className="mt-2.5 font-serif text-[15px] leading-relaxed text-muted-foreground">
                    {tier.description}
                  </p>

                  <div className="mt-6">
                    <p className="font-sans text-2xl font-extrabold tracking-tight text-foreground">
                      Contact for pricing
                    </p>
                    <p className="mt-1 font-sans text-xs font-semibold text-purple-300">
                      {billingNote}
                    </p>
                    <p className="mt-1 font-sans text-xs text-muted-foreground">
                      {tier.audience}
                    </p>
                  </div>

                  <div className="my-6 border-t border-border-subtle" />

                  <p className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                    What&apos;s Included:
                  </p>

                  <ul className="mt-4 space-y-3">
                    {tier.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 font-sans text-sm leading-snug text-foreground/90"
                      >
                        <CheckIcon highlighted={isHighlighted} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/contact"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-sans text-sm font-semibold transition-colors ${
                    isHighlighted
                      ? "bg-purple-600 text-white hover:bg-purple-700"
                      : "border border-border-strong bg-surface-elevated text-foreground hover:border-purple-600/60 hover:text-purple-300"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
