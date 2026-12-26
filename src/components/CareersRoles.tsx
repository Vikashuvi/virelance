"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

export interface CareerRole {
  id: string;
  title: string;
  department: "Engineering" | "Design" | "Operations";
  location: string;
  type: string;
  summary: string;
}

const DEPARTMENTS = ["All", "Engineering", "Design", "Operations"] as const;

const OPEN_ROLES: CareerRole[] = [
  {
    id: "full-stack-engineer",
    title: "Full-Stack Engineer (Next.js / Node.js)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    summary:
      "Build end-to-end web applications, APIs, and custom business platforms with clean architecture and dependable performance.",
  },
  {
    id: "frontend-ui-engineer",
    title: "Frontend / UI Engineer",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    summary:
      "Translate design systems into crisp, responsive, accessible interfaces across our client projects and internal products.",
  },
  {
    id: "product-designer",
    title: "Product Designer",
    department: "Design",
    location: "Remote",
    type: "Full-time",
    summary:
      "Shape intuitive workflows, interface systems, and editorial web experiences for businesses and SaaS products.",
  },
  {
    id: "erp-implementation-specialist",
    title: "ERP Implementation Specialist",
    department: "Operations",
    location: "Hybrid",
    type: "Full-time",
    summary:
      "Partner with organisations and educational institutions to configure, onboard, and support integrated management software.",
  },
];

export function CareersRoles() {
  const [activeDept, setActiveDept] =
    useState<(typeof DEPARTMENTS)[number]>("All");

  const filteredRoles =
    activeDept === "All"
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === activeDept);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter open positions by department"
        className="flex flex-wrap items-center gap-2"
      >
        {DEPARTMENTS.map((dept) => {
          const isActive = activeDept === dept;
          return (
            <button
              key={dept}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveDept(dept)}
              className={`rounded-full border px-4 py-1.5 font-sans text-xs font-semibold transition-colors ${
                isActive
                  ? "border-purple-600 bg-purple-600 text-white"
                  : "border-border-subtle bg-surface text-muted-foreground hover:border-purple-600/50 hover:text-foreground"
              }`}
            >
              {dept}
            </button>
          );
        })}
      </div>

      {/* Hairline-Divided Role List */}
      <div className="mt-10 divide-y divide-border-subtle border-y border-border-subtle">
        {filteredRoles.map((role) => (
          <article
            key={role.id}
            className="grid grid-cols-1 items-start gap-6 py-8 sm:py-10 md:grid-cols-12 md:items-center md:gap-8"
          >
            <div className="space-y-2 md:col-span-6">
              <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-foreground sm:text-2xl">
                {role.title}
              </h3>
              <p className="font-serif text-base leading-relaxed text-muted-foreground">
                {role.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 md:col-span-4 md:justify-end">
              <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 font-sans text-xs font-semibold text-purple-300">
                {role.department}
              </span>
              <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-3 py-1 font-sans text-xs font-medium text-muted-foreground">
                {role.location}
              </span>
              <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface px-3 py-1 font-sans text-xs font-medium text-muted-foreground">
                {role.type}
              </span>
            </div>

            <div className="flex md:col-span-2 md:justify-end">
              <Button
                href={`mailto:virelancetech@gmail.com?subject=${encodeURIComponent(
                  `Application: ${role.title}`,
                )}`}
                variant="secondary"
                size="sm"
              >
                Apply
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
