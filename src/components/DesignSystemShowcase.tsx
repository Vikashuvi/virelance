"use client";

import { useEffect, useState } from "react";
import { virelanceTokens } from "@/styles/design-tokens";

const VL_MARK_PATH =
  "M77.59 0.38 C78.82 0.15 80.10 0.01 81.35 0.00 C82.80 -0.01 84.30 0.08 85.73 0.33 C87.08 0.57 88.57 1.05 89.72 1.46 C90.54 1.75 91.35 2.14 92.11 2.58 C93.11 3.17 94.34 3.97 95.29 4.72 C96.05 5.32 96.77 6.02 97.39 6.76 C98.14 7.62 98.84 8.57 99.43 9.54 C100.03 10.55 100.58 11.63 100.97 12.73 C101.46 14.09 101.87 15.75 102.13 17.11 C102.33 18.15 102.41 19.25 102.41 20.30 L102.43 60.15 C102.44 60.84 102.75 61.66 103.12 62.14 C103.42 62.53 103.96 62.80 104.46 62.82 L124.38 62.83 C125.18 62.85 126.03 62.97 126.77 63.28 C127.68 63.65 128.67 64.23 129.43 64.93 C130.15 65.59 130.75 66.44 131.18 67.32 C131.61 68.18 131.85 69.32 132.00 70.11 C132.09 70.62 132.06 71.18 132.00 71.70 C131.94 72.24 131.84 72.79 131.63 73.29 C131.34 74.01 130.89 74.96 130.38 75.69 C129.94 76.31 129.38 76.91 128.76 77.36 C128.04 77.88 127.22 78.34 126.37 78.60 C125.49 78.87 124.51 78.94 123.58 78.96 L102.86 78.95 C101.68 78.93 100.45 78.85 99.28 78.65 C98.21 78.47 96.95 78.10 96.09 77.81 C95.54 77.62 95.00 77.36 94.50 77.06 C93.78 76.63 92.83 76.04 92.11 75.43 C91.50 74.92 90.95 74.31 90.45 73.69 C89.97 73.08 89.50 72.40 89.14 71.70 C88.71 70.84 88.24 69.88 88.02 68.91 C87.68 67.48 87.31 65.46 87.28 63.73 L87.20 20.70 C87.20 20.02 86.93 19.28 86.68 18.71 C86.49 18.26 86.17 17.85 85.82 17.51 C85.37 17.07 84.66 16.57 84.14 16.27 C83.78 16.05 83.36 15.90 82.94 15.83 C82.30 15.72 81.34 15.59 80.55 15.65 C79.75 15.71 78.91 15.87 78.16 16.17 C77.44 16.46 76.75 16.90 76.17 17.42 C75.51 18.02 74.86 18.71 74.47 19.51 L56.92 56.96 L49.94 71.70 C49.61 72.35 49.16 72.97 48.68 73.51 C47.95 74.32 46.92 75.45 45.89 76.21 C44.80 77.01 43.38 77.74 42.30 78.23 C41.55 78.57 40.72 78.76 39.91 78.92 C39.13 79.08 38.31 79.20 37.52 79.20 C36.37 79.19 34.83 79.17 33.54 78.89 C32.17 78.59 30.81 78.08 29.55 77.48 C28.43 76.94 27.32 76.24 26.36 75.45 C25.20 74.48 23.90 73.41 23.08 72.10 L7.94 46.20 L0.70 33.05 C0.19 31.96 -0.00 30.67 0.00 29.47 C0.00 28.39 0.36 27.21 0.71 26.28 C0.99 25.55 1.50 24.87 1.96 24.29 C2.33 23.82 2.81 23.40 3.26 23.03 C3.62 22.73 4.02 22.44 4.45 22.25 C5.10 21.97 6.05 21.62 6.84 21.46 C7.49 21.33 8.18 21.30 8.83 21.36 C9.51 21.42 10.22 21.55 10.83 21.85 C11.69 22.26 12.81 22.94 13.61 23.67 C14.30 24.28 14.84 25.08 15.29 25.88 L34.23 59.75 C34.44 60.11 34.82 60.43 35.13 60.64 C35.36 60.81 35.65 60.90 35.93 60.94 C36.19 60.98 36.49 60.99 36.72 60.87 C37.12 60.65 37.86 60.28 38.12 59.75 L57.28 18.31 C57.96 16.85 58.76 15.15 59.41 13.93 C59.84 13.11 60.33 12.28 60.89 11.54 C61.83 10.30 63.25 8.43 64.61 7.07 C65.81 5.88 67.18 4.77 68.60 3.87 C70.08 2.92 71.76 2.13 73.38 1.50 C74.72 0.98 76.18 0.65 77.59 0.38 Z";

function VirelanceMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 132 79.2"
      fill="none"
      role="img"
      aria-label="Virelance monogram"
      className={className}
    >
      <path d={VL_MARK_PATH} fill="currentColor" />
    </svg>
  );
}

function VirelanceLockup({ className = "h-9 w-auto" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 470 79.2"
      fill="none"
      role="img"
      aria-label="Virelance logo"
      className={className}
    >
      <path d={VL_MARK_PATH} fill="currentColor" />
      <text
        x="150"
        y="64"
        fill="currentColor"
        className="font-sans"
        fontSize="66"
        fontWeight="600"
        letterSpacing="-0.025em"
      >
        Virelance
      </text>
    </svg>
  );
}

export function DesignSystemShowcase() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
  }, [theme]);

  const copyColor = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <VirelanceLockup className="h-8 w-auto text-foreground" />
            <span className="hidden rounded-full border border-border-subtle bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent-text sm:inline-block">
              Design System v1.1
            </span>
          </div>

          <div className="flex items-center gap-4">
            <nav
              aria-label="Design system sections"
              className="hidden gap-6 text-sm font-semibold text-muted-foreground md:flex"
            >
              <a href="#logos" className="hover:text-foreground transition">
                Logos
              </a>
              <a href="#colors" className="hover:text-foreground transition">
                Colors
              </a>
              <a href="#typography" className="hover:text-foreground transition">
                Typography
              </a>
              <a href="#components" className="hover:text-foreground transition">
                Components
              </a>
            </nav>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("virelance:replay-preloader"))
              }
              className="inline-flex items-center gap-1.5 rounded-full border border-purple-300 bg-purple-50 px-3.5 py-1.5 text-xs font-semibold text-purple-700 transition hover:bg-purple-100"
            >
              <span aria-hidden="true">↻</span>
              <span>Replay Loader</span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface px-3.5 py-1.5 text-xs font-semibold text-foreground transition hover:bg-surface-elevated"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
              <span>{theme === "light" ? "Dark Preview" : "Light Default"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16">
        {/* Hero Specimen */}
        <section className="relative overflow-hidden rounded-3xl border border-border-subtle bg-surface p-8 sm:p-14">
          <div className="relative z-10 max-w-3xl space-y-6">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              Digital Marketing Agency • Brand Foundation
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-6xl">
              We engineer{" "}
              <span className="text-accent-text">unignorable</span> digital
              growth.
            </h1>
            <p className="max-w-2xl font-serif text-xl leading-relaxed text-muted-foreground">
              Virelance leads with crisp{" "}
              <strong className="font-sans text-base font-bold text-foreground">
                Manrope
              </strong>{" "}
              headings and warm{" "}
              <em className="text-foreground">IM Fell DW Pica</em> paratext,
              anchored in luminous White and Electric Purple with Black used
              sparingly for typographic contrast.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#logos"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Explore Brand Assets
              </a>
              <a
                href="#components"
                className="inline-flex items-center justify-center rounded-full border border-border-strong bg-background px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-elevated"
              >
                View UI Kit
              </a>
            </div>
          </div>
        </section>

        {/* SVG Logos */}
        <section id="logos" className="space-y-10 scroll-mt-24">
          <div className="space-y-2">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              01 / Brand Marks (SVG)
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Vector Monogram &amp; Lockup
            </h2>
            <p className="max-w-2xl font-serif text-lg text-muted-foreground">
              Clean vector SVGs using{" "}
              <code className="font-mono text-sm text-foreground">
                currentColor
              </code>{" "}
              for crisp scaling across White, Purple, and minimal dark
              surfaces.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Mark on White */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-6 text-[#14121D]">
              <div className="flex h-28 items-center justify-center">
                <VirelanceMark className="h-14 w-auto text-[#7C3AED]" />
              </div>
              <div className="border-t border-black/10 pt-3">
                <p className="text-sm font-bold">VL Monogram (Purple)</p>
                <p className="font-serif text-sm text-[#524E63]">
                  public/images/virelance-mark.svg
                </p>
              </div>
            </div>

            {/* Lockup on Alabaster */}
            <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-[#F7F6FA] p-6 text-[#14121D]">
              <div className="flex h-28 items-center justify-center">
                <VirelanceLockup className="h-11 w-auto text-[#14121D]" />
              </div>
              <div className="border-t border-black/10 pt-3">
                <p className="text-sm font-bold">Primary Lockup (Ink)</p>
                <p className="font-serif text-sm text-[#524E63]">
                  public/images/virelance-logo.svg
                </p>
              </div>
            </div>

            {/* Lockup on Purple */}
            <div className="flex flex-col justify-between rounded-2xl border border-purple-700 bg-purple-600 p-6 text-white">
              <div className="flex h-28 items-center justify-center">
                <VirelanceLockup className="h-11 w-auto text-white" />
              </div>
              <div className="border-t border-white/20 pt-3">
                <p className="text-sm font-bold">Reversed Lockup (White)</p>
                <p className="font-serif text-sm text-purple-100">
                  For purple hero &amp; CTA surfaces
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Colors */}
        <section id="colors" className="space-y-10 scroll-mt-24">
          <div className="space-y-2">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              02 / Color System
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              White-First, Purple-Led Palette
            </h2>
            <p className="max-w-2xl font-serif text-lg text-muted-foreground">
              White and soft Alabaster form the primary canvas, Purple drives
              brand identity and actions, and Black is reserved sparingly for
              high-contrast ink. Click any swatch to copy its hex value.
            </p>
          </div>

          {/* Neutrals */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Core Neutrals
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {virelanceTokens.colors.neutrals.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => copyColor(c.hex)}
                  className="group flex items-center gap-4 rounded-xl border border-border-subtle bg-surface p-3.5 text-left transition hover:border-border-strong hover:bg-surface-elevated"
                >
                  <span
                    className="h-12 w-12 shrink-0 rounded-lg border border-border-strong"
                    style={{ backgroundColor: c.hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-bold">
                        {c.name}
                      </span>
                      <span className="font-mono text-xs text-accent-text">
                        {copiedHex === c.hex ? "Copied!" : c.hex}
                      </span>
                    </div>
                    <p className="truncate font-serif text-xs text-muted-foreground">
                      {c.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Purple Ramp */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Purple Brand Ramp
            </h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {virelanceTokens.colors.purple.map((p) => (
                <button
                  key={p.step}
                  type="button"
                  onClick={() => copyColor(p.hex)}
                  className="group overflow-hidden rounded-xl border border-border-subtle bg-surface text-left transition hover:border-border-strong"
                >
                  <div
                    className="h-16 w-full"
                    style={{ backgroundColor: p.hex }}
                  />
                  <div className="p-3">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>Purple {p.step}</span>
                      <span className="font-mono text-muted-foreground">
                        {copiedHex === p.hex ? "Copied!" : p.hex}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 font-serif text-xs leading-snug text-muted-foreground">
                      {p.role}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Typography */}
        <section id="typography" className="space-y-10 scroll-mt-24">
          <div className="space-y-2">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              03 / Typography
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Manrope Headings &amp; IM Fell DW Pica Paratext
            </h2>
            <p className="max-w-2xl font-serif text-lg text-muted-foreground">
              Manrope provides geometric precision for headings, navigation,
              buttons, and metrics. IM Fell DW Pica brings editorial warmth to
              paratext, body copy, and storytelling.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-6">
              <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                Primary • Headings &amp; UI
              </span>
              <h3 className="text-4xl font-extrabold tracking-tight">
                Manrope
              </h3>
              <p className="font-serif text-base text-muted-foreground">
                Weights: 400, 500, 600, 700, 800 — Used for all headings,
                navigation, buttons, labels, form controls, and KPIs.
              </p>
              <p className="pt-2 font-sans text-base font-semibold tracking-tight">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
                <br />
                abcdefghijklmnopqrstuvwxyz 0123456789
              </p>
            </div>

            <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-6">
              <span className="inline-block rounded-full bg-purple-100 px-3 py-1 text-xs font-bold text-purple-700">
                Secondary • Paratext
              </span>
              <h3 className="font-serif text-4xl font-normal">
                IM Fell DW Pica
              </h3>
              <p className="font-serif text-base text-muted-foreground">
                Styles: Regular &amp; Italic — Used for body paragraphs,
                editorial descriptions, case study narratives, and pull quotes.
              </p>
              <p className="pt-2 font-serif text-xl italic text-foreground">
                “Attention is earned through craft, never bought by noise.”
              </p>
            </div>
          </div>

          {/* Type Scale Table */}
          <div className="divide-y divide-border-subtle overflow-hidden rounded-2xl border border-border-subtle bg-surface">
            {virelanceTokens.typographyScale.map((row) => (
              <div
                key={row.name}
                className="grid gap-3 p-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-4">
                  <h4 className="text-sm font-bold">{row.name}</h4>
                  <p className="font-serif text-sm text-muted-foreground">
                    {row.font} • {row.weight}
                  </p>
                </div>
                <div className="font-mono text-xs text-muted-foreground sm:col-span-4">
                  {row.size} / LH {row.lineHeight}
                </div>
                <div className="text-right font-mono text-xs text-accent-text sm:col-span-4">
                  tracking: {row.tracking}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Components */}
        <section id="components" className="space-y-10 scroll-mt-24">
          <div className="space-y-2">
            <p className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-accent-text">
              04 / UI Components
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Foundational Patterns
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Buttons & Badges */}
            <div className="space-y-6 rounded-2xl border border-border-subtle bg-surface p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Buttons &amp; Badges
              </h3>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-accent-hover"
                >
                  Primary Action
                </button>
                <button
                  type="button"
                  className="rounded-full border border-border-strong bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-surface-elevated"
                >
                  Secondary
                </button>
                <button
                  type="button"
                  className="rounded-full px-4 py-2.5 text-sm font-semibold text-accent-text transition hover:bg-purple-100"
                >
                  Ghost Link →
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold text-purple-700">
                  <span aria-hidden="true">●</span> Active Campaign
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-background px-3 py-1 text-xs font-semibold text-foreground">
                  <span aria-hidden="true">★</span> Featured Case Study
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-surface-elevated px-2.5 py-1 font-serif text-xs italic text-foreground">
                  Editorial Tag
                </span>
              </div>
            </div>

            {/* Form Controls */}
            <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                Form Controls
              </h3>
              <div className="space-y-3">
                <div>
                  <label
                    htmlFor="ds-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Work Email
                  </label>
                  <input
                    id="ds-email"
                    type="email"
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-border-strong bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70"
                  />
                </div>
                <label className="flex items-center gap-2.5 font-serif text-base text-muted-foreground">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded accent-purple-600"
                  />
                  <span>Receive quarterly growth insights</span>
                </label>
              </div>
            </div>

            {/* Agency KPI & Service Card */}
            <div className="rounded-2xl border border-border-subtle bg-surface p-6 lg:col-span-2">
              <div className="grid gap-6 md:grid-cols-3">
                <div className="rounded-xl border border-border-subtle bg-background p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-accent-text">
                    Paid Acquisition
                  </h4>
                  <p className="mt-2 font-sans text-3xl font-extrabold tracking-tight">
                    4.8× ROAS
                  </p>
                  <p className="mt-1.5 font-serif text-base text-muted-foreground">
                    Precision targeting paired with high-velocity creative
                    testing.
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-background p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-accent-text">
                    Brand Strategy
                  </h4>
                  <p className="mt-2 font-sans text-3xl font-extrabold tracking-tight">
                    +190% Reach
                  </p>
                  <p className="mt-1.5 font-serif text-base text-muted-foreground">
                    Distinctive positioning that compounds organic authority.
                  </p>
                </div>
                <div className="rounded-xl border border-border-subtle bg-background p-5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-accent-text">
                    Conversion UX
                  </h4>
                  <p className="mt-2 font-sans text-3xl font-extrabold tracking-tight">
                    38% Lift
                  </p>
                  <p className="mt-1.5 font-serif text-base text-muted-foreground">
                    Every landing experience engineered to turn attention into
                    pipeline.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
