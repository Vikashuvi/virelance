"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/PageTransition";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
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

function getRadii(w: number, h: number) {
  const isMobile = w < 640;
  const f = isMobile ? 4 : FRAME;
  const r = Math.min(isMobile ? 14 : CORNER_R, Math.floor(Math.min(w, h) / 4));
  const concaveR = isMobile ? 12 : CONCAVE_R;
  const convexR = isMobile ? 14 : CONVEX_R;
  return { f, r, concaveR, convexR };
}

function buildFramePath(g: Geometry): string {
  const { w, h, left, right, bottom } = g;
  const { f, r, concaveR, convexR } = getRadii(w, h);
  const cTop = f + r;
  const cRight = w - f - r;
  const cBottom = h - f - r;
  const k = 0.32;
  const cOff = concaveR * k;
  const bOff = convexR * (1 - 0.55228);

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
  const flareL = left - concaveR;
  const flareR = right + concaveR;
  const topJoinY = f + concaveR;
  const botJoinY = bottom - convexR;

  const notch = [
    `M${flareL} -64`,
    `L${flareR} -64`,
    `L${flareR} ${f}`,
    `C${right + cOff} ${f} ${right} ${f + cOff} ${right} ${topJoinY}`,
    `L${right} ${botJoinY}`,
    `C${right} ${bottom - bOff} ${right - bOff} ${bottom} ${right - convexR} ${bottom}`,
    `L${left + convexR} ${bottom}`,
    `C${left + bOff} ${bottom} ${left} ${bottom - bOff} ${left} ${botJoinY}`,
    `L${left} ${topJoinY}`,
    `C${left} ${f + cOff} ${left - cOff} ${f} ${flareL} ${f}`,
    "Z",
  ].join(" ");

  return `${outer} ${inner} ${notch}`;
}

function buildInnerBorderPath(g: Geometry): string {
  const { w, h, left, right, bottom } = g;
  const { f, r, concaveR, convexR } = getRadii(w, h);
  const cTop = f + r;
  const cRight = w - f - r;
  const cBottom = h - f - r;
  const k = 0.32;
  const cOff = concaveR * k;
  const bOff = convexR * (1 - 0.55228);
  const flareL = left - concaveR;
  const flareR = right + concaveR;
  const topJoinY = f + concaveR;
  const botJoinY = bottom - convexR;

  // Single continuous perimeter tracing the inner rounded frame + notched navbar edge
  return [
    `M${flareL} ${f}`,
    `C${left - cOff} ${f} ${left} ${f + cOff} ${left} ${topJoinY}`,
    `L${left} ${botJoinY}`,
    `C${left} ${bottom - bOff} ${left + bOff} ${bottom} ${left + convexR} ${bottom}`,
    `L${right - convexR} ${bottom}`,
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
      const w = document.documentElement.clientWidth || window.innerWidth;
      const h = document.documentElement.clientHeight || window.innerHeight;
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
        className="pointer-events-none fixed inset-0 z-40 h-full w-full overflow-hidden"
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
          className="pointer-events-auto flex h-[50px] w-full max-w-[1100px] items-center justify-between gap-4 py-2 pl-5 pr-3.5 sm:pl-6 sm:pr-4"
        >
          {/* Left: Logo + Inline Navigation */}
          <div className="flex items-center gap-7">
            <TransitionLink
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
            </TransitionLink>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-6 md:flex"
            >
              {NAV_LINKS.map((item) => (
                <TransitionLink
                  key={item.label}
                  href={item.href}
                  className="font-sans text-[13px] font-medium text-foreground/80 transition-colors hover:text-purple-600"
                >
                  {item.label}
                </TransitionLink>
              ))}
            </nav>
          </div>

          {/* Right: Unified Pill Actions */}
          <div className="hidden items-center gap-2 md:flex">
            <Button href="/contact" variant="secondary" size="sm">
              Book a call
            </Button>
            <Button href="/contact" variant="primary" size="sm">
              Start a project
            </Button>
          </div>

          {/* Mobile Menu Toggle (Animated Burger <-> Close SVG) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-border-subtle bg-white text-foreground transition-colors hover:bg-surface md:hidden"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              className="h-4 w-4"
            >
              <line
                x1="3.5"
                y1="6.5"
                x2="16.5"
                y2="6.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className={`origin-center transition-transform duration-200 ease-out motion-reduce:transition-none ${
                  mobileOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <line
                x1="3.5"
                y1="13.5"
                x2="16.5"
                y2="13.5"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className={`origin-center transition-transform duration-200 ease-out motion-reduce:transition-none ${
                  mobileOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </svg>
          </button>
        </div>

        {/* Animated Mobile Dropdown */}
        <div
          id="mobile-nav-menu"
          aria-hidden={!mobileOpen}
          className={`absolute left-4 right-4 top-[62px] z-50 origin-top rounded-2xl border border-border-subtle bg-white p-4 shadow-sm transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none md:hidden ${
            mobileOpen
              ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0"
          }`}
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-1.5"
          >
            {NAV_LINKS.map((item) => (
              <TransitionLink
                key={item.label}
                href={item.href}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-sans text-sm font-medium text-foreground transition-colors hover:bg-surface"
              >
                {item.label}
              </TransitionLink>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-border-subtle pt-3">
            <Button
              href="/contact"
              variant="secondary"
              size="md"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
            >
              Book a call
            </Button>
            <Button
              href="/contact"
              variant="primary"
              size="md"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
            >
              Start a project
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
