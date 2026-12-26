import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { AsciiLogoMark } from "@/components/AsciiLogoMark";

const CAPABILITY_BADGES = [
  "Custom Software",
  "Web Apps",
  "Mobile Apps",
  "School ERP",
  "SaaS",
];

export function Footer() {
  return (
    <footer
      className="w-full text-white"
      style={{
        background:
          "linear-gradient(180deg, #07070a 0%, #1e0b4b 24%, #5b21b6 52%, #7c3aed 72%, #1e0b4b 88%, #07070a 100%)",
      }}
    >
      {/* Upper CTA Band */}
      <div className="mx-auto max-w-[1180px] px-6 pt-32 pb-14 sm:px-10 sm:pt-56 sm:pb-20">
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
          {/* Left CTA Block */}
          <div className="max-w-md space-y-5">
            <h2 className="font-sans text-3xl font-medium leading-[1.15] tracking-[-0.025em] text-white sm:text-4xl">
              We would <em className="font-serif italic font-normal">love</em>{" "}
              to
              <br />
              hear from <em className="font-serif italic font-normal">you.</em>
            </h2>

            <p className="font-serif text-base leading-relaxed text-white/85 sm:text-lg">
              Feel free to reach out if you want to build custom software,
              launch a digital product, or simply have a chat.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Button href="/contact" variant="inverted" size="md">
                Book a call
              </Button>

              <span className="font-sans text-xs font-medium text-white/80">
                Response in 30 min
              </span>
            </div>
          </div>

          {/* Right: Interactive ASCII / Particle Virelance Monogram */}
          <div className="flex shrink-0 items-center justify-start lg:justify-end">
            <AsciiLogoMark />
          </div>
        </div>
      </div>

      {/* Middle Row: Capabilities & Socials */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-6 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
          <div className="space-y-2">
            <p className="font-sans text-xs font-medium text-white/70">
              What we build:
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {CAPABILITY_BADGES.map((item) => (
                <span
                  key={item}
                  className="font-sans text-sm font-semibold tracking-tight text-white/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-2 sm:text-right">
            <p className="font-sans text-xs font-medium text-white/70">
              Follow us:
            </p>
            <div className="flex items-center gap-4 sm:justify-end">
              <Link
                href="/contact"
                aria-label="Virelance on X"
                className="font-sans text-xs font-semibold text-white/85 transition-colors hover:text-white"
              >
                X
              </Link>
              <a
                href="https://www.linkedin.com/company/virelance/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Virelance on LinkedIn"
                className="font-sans text-xs font-semibold text-white/85 transition-colors hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/virelancetech?hvrq=MW5vNGcybXQ5aXZwZg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Virelance on Instagram"
                className="font-sans text-xs font-semibold text-white/85 transition-colors hover:text-white"
              >
                Instagram
              </a>
              <Link
                href="/contact"
                aria-label="Virelance on GitHub"
                className="font-sans text-xs font-semibold text-white/85 transition-colors hover:text-white"
              >
                GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1180px] flex-col justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center sm:px-10">
          <p className="font-sans text-xs text-white/75">
            © 2026 Virelance. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/careers"
              className="font-sans text-xs font-medium text-white/85 underline underline-offset-4 transition-colors hover:text-white"
            >
              Careers
            </Link>
            <Link
              href="/design-system"
              className="font-sans text-xs font-medium text-white/85 underline underline-offset-4 transition-colors hover:text-white"
            >
              Design System
            </Link>
            <Link
              href="/contact"
              className="font-sans text-xs font-medium text-white/85 underline underline-offset-4 transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
