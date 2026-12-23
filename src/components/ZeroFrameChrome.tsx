"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Design System", href: "/design-system" },
];

const FRAME = 8; // 8px white frame around all 4 viewport edges
const CORNER_R = 34; // 34px inner corner radius (42 - 8)
const CONCAVE_R = 20; // 20px top-left & top-right concave fillet
const CONVEX_R = 25; // 25px bottom-left & bottom-right convex corner

interface Geometry {
  w: number;
  h: number;
  left: number;
  right: number;
  bottom: number;
}

function buildFramePath(g: Geometry): string {
  const { w, h, left, right, bottom } = g;
  const f = FRAME;
  const r = Math.min(CORNER_R, Math.floor(Math.min(w, h) / 4));
  const cTop = f + r; // 42
  const cRight = w - f - r;
  const cBottom = h - f - r;
  const k = 0.32; // smooth cubic fillet factor matching zero.inc (13.6 / 20 = 0.68 -> 1 - 0.68 = 0.32)
  const cOff = CONCAVE_R * k;
  const bOff = CONVEX_R * (1 - 0.55228);

  // 1. Outer viewport rectangle (clockwise)
  const outer = `M0 0 H${w} V${h} H0 Z`;

  // 2. Inner rounded-rect cutout (counter-clockwise for nonzero fill-rule)
  const inner = [
    `M${f} ${cTop}`,
    `L${f} ${cBottom}`,
    `C${f} ${cBottom + r * 0.68} ${f + r * 0.32} ${h - f} ${cTop} ${h - f}`,
    `L${cRight} ${h - f}`,
    `C${cRight + r * 0.68} ${h - f} ${w - f} ${cBottom + r * 0.68} ${w - f} ${cBottom}`,
    `L${w - f} ${cTop}`,
    `C${w - f} ${f + r * 0.32} ${cRight + r * 0.68} ${f} ${cRight} ${f}`,
    `L${cTop} ${f}`,
    `C${f + r * 0.32} ${f} ${f} ${f + r * 0.32} ${f} ${cTop}`,
    "Z",
  ].join(" ");

  // 3. Top notched navbar cutout (clockwise)
  const flareL = left - CONCAVE_R;
  const flareR = right + CONCAVE_R;
  const topJoinY = f + CONCAVE_R; // 28
  const botJoinY = bottom - CONVEX_R; // 33 when bottom=58

  const notch = [
    `M${flareL} -64`,
    `L${flareR} -64`,
    `L${flareR} ${f}`,
    `C${right + cOff} ${f} ${right} ${f + cOff} ${right} ${topJoinY}`,
    `L${right} ${botJoinY}`,
    `C${right} ${bottom - bOff} ${right - bOff} ${bottom} ${right - CONVEX_R} ${bottom}`,
    `L${left + CONVEX_R} ${bottom}`,
    `C${left + bOff} ${bottom} ${left} ${bottom - bOff} ${left} ${botJoinY}`,
    `L${left} ${topJoinY}`,
    `C${left} ${f + cOff} ${left - cOff} ${f} ${flareL} ${f}`,
    "Z",
  ].join(" ");

  return `${outer} ${inner} ${notch}`;
}

function buildInnerBorderPath(g: Geometry): string {
  const { w, h, left, right, bottom } = g;
  const f = FRAME;
  const r = Math.min(CORNER_R, Math.floor(Math.min(w, h) / 4));
  const cTop = f + r;
  const cRight = w - f - r;
  const cBottom = h - f - r;
  const k = 0.32;
  const cOff = CONCAVE_R * k;
  const bOff = CONVEX_R * (1 - 0.55228);
  const flareL = left - CONCAVE_R;
  const flareR = right + CONCAVE_R;
  const topJoinY = f + CONCAVE_R;
  const botJoinY = bottom - CONVEX_R;

  // Single continuous perimeter tracing the inner rounded frame + notched navbar edge
  return [
    `M${flareL} ${f}`,
    `C${left - cOff} ${f} ${left} ${f + cOff} ${left} ${topJoinY}`,
    `L${left} ${botJoinY}`,
    `C${left} ${bottom - bOff} ${left + bOff} ${bottom} ${left + CONVEX_R} ${bottom}`,
    `L${right - CONVEX_R} ${bottom}`,
    `C${right - bOff} ${bottom} ${right} ${bottom - bOff} ${right} ${botJoinY}`,
    `L${right} ${topJoinY}`,
    `C${right} ${f + cOff} ${right + cOff} ${f} ${flareR} ${f}`,
    `L${cRight} ${f}`,
    `C${cRight + r * 0.68} ${f} ${w - f} ${f + r * 0.32} ${w - f} ${cTop}`,
    `L${w - f} ${cBottom}`,
    `C${w - f} ${cBottom + r * 0.68} ${cRight + r * 0.68} ${h - f} ${cRight} ${h - f}`,
    `L${cTop} ${h - f}`,
    `C${f + r * 0.32} ${h - f} ${f} ${cBottom + r * 0.68} ${f} ${cBottom}`,
    `L${f} ${cTop}`,
    `C${f} ${f + r * 0.32} ${f + r * 0.32} ${f} ${cTop} ${f}`,
    "Z",
  ].join(" ");
}

export function ZeroFrameChrome() {
  const capsuleRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pathD, setPathD] = useState<string>("");
  const [borderD, setBorderD] = useState<string>("");
  const [viewBox, setViewBox] = useState<string>("0 0 1440 900");

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const rect = capsuleRef.current?.getBoundingClientRect();
      const left = rect ? rect.left : Math.max(28, (w - 1100) / 2);
      const right = rect ? rect.right : Math.min(w - 28, (w + 1100) / 2);
      const bottom = rect ? rect.bottom : 58;

      const geom = { w, h, left, right, bottom };
      setViewBox(`0 0 ${w} ${h}`);
      setPathD(buildFramePath(geom));
      setBorderD(buildInnerBorderPath(geom));
    };

    update();

    const ro = new ResizeObserver(update);
    if (capsuleRef.current) ro.observe(capsuleRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      {/* Fixed 8px White Viewport Frame + Notched Navbar Cutout */}
      <svg
        aria-hidden="true"
        viewBox={viewBox}
        preserveAspectRatio="none"
        className="pointer-events-none fixed inset-0 z-40 h-dvh w-screen overflow-hidden"
      >
        {pathD && <path d={pathD} fill="#FFFFFF" fillRule="nonzero" />}
        {borderD && (
          <path
            d={borderD}
            fill="none"
            stroke="rgba(20, 18, 29, 0.07)"
            strokeWidth="1"
          />
        )}
      </svg>

      {/* Transparent Fixed Header sitting inside the SVG notch */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex h-[58px] justify-center px-6 pt-[8px] sm:px-12">
        <div
          ref={capsuleRef}
          className="pointer-events-auto flex h-[50px] w-full max-w-[1100px] items-center justify-between gap-4 py-2 pl-5 pr-2"
        >
          {/* Left: Logo + Inline Navigation */}
          <div className="flex items-center gap-7">
            <Link
              href="/"
              className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600"
              aria-label="Virelance Home"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/virelance-logo.svg"
                alt="Virelance"
                className="h-[22px] w-auto"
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
              className="inline-flex h-[34px] items-center justify-center rounded-full border border-border-subtle bg-white px-4 font-sans text-[13px] font-semibold text-foreground transition-colors hover:bg-surface"
            >
              Book a call
            </Link>
            <Link
              href="#contact"
              className="inline-flex h-[34px] items-center justify-center rounded-full bg-purple-600 px-4 font-sans text-[13px] font-semibold text-white transition-colors hover:bg-purple-700"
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
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-border-subtle bg-white font-sans text-sm font-semibold text-foreground md:hidden"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="pointer-events-auto absolute left-6 right-6 top-[64px] z-50 rounded-2xl border border-border-subtle bg-white p-4 shadow-sm md:hidden"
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
                className="inline-flex h-10 items-center justify-center rounded-full border border-border-subtle bg-white px-4 font-sans text-sm font-semibold text-foreground"
              >
                Book a call
              </Link>
              <Link
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 items-center justify-center rounded-full bg-purple-600 px-4 font-sans text-sm font-semibold text-white"
              >
                Start a project
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
