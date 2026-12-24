"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Design System", href: "/design-system" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-20 flex w-full justify-center px-4 sm:px-8">
      {/* Centered Black Notched Tab */}
      <div className="relative flex h-14 w-full max-w-5xl items-center justify-between gap-4 rounded-b-[22px] bg-[#07070A] px-5 sm:h-16 sm:px-7">
        {/* Left Concave Fillet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute -left-6 top-0 hidden h-6 w-6 text-[#07070A] sm:block"
        >
          <path d="M0 0 A24 24 0 0 1 24 24 L24 0 Z" fill="currentColor" />
        </svg>

        {/* Right Concave Fillet */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="pointer-events-none absolute -right-6 top-0 hidden h-6 w-6 text-[#07070A] sm:block"
        >
          <path d="M0 24 A24 24 0 0 1 24 0 L0 0 Z" fill="currentColor" />
        </svg>

        {/* Left: Logo + Inline Navigation */}
        <div className="flex items-center gap-7">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600"
            aria-label="Virelance Home"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/virelance-logo.svg"
              alt="Virelance"
              className="h-6 w-auto brightness-0 invert sm:h-7"
            />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-sans text-[13px] font-medium text-foreground/80 transition-colors hover:text-purple-600"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: Dual Pill Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="#audit"
            className="inline-flex h-9 items-center justify-center rounded-full border border-border-subtle bg-surface px-4 font-sans text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated"
          >
            Book a call
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-9 items-center justify-center rounded-full bg-purple-600 px-4 font-sans text-xs font-semibold text-white transition-colors hover:bg-purple-700"
          >
            Start a project
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border-subtle bg-surface font-sans text-sm font-semibold text-foreground md:hidden"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="absolute left-4 right-4 top-16 z-30 rounded-2xl border border-border-subtle bg-surface p-4 shadow-sm md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-3">
            <Link
              href="#audit"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-full border border-border-subtle bg-surface-elevated px-4 font-sans text-sm font-semibold text-foreground"
            >
              Book a call
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 items-center justify-center rounded-full bg-purple-600 px-4 font-sans text-sm font-semibold text-white"
            >
              Start a project
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
