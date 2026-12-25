"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import Threads from "@/components/react-bits/Threads";
import Waves from "@/components/react-bits/Waves";
import Topography from "@/components/react-bits/Topography";
import DotGrid from "@/components/react-bits/DotGrid";
import LineWaves from "@/components/react-bits/LineWaves";
import Radar from "@/components/react-bits/Radar";

export interface ServiceCardItem {
  num: string;
  category: string;
  title: string;
  description: string;
  visual: "threads" | "waves" | "topography" | "dotgrid" | "linewaves" | "radar";
  spanClass: string;
}

export const SERVICE_BENTO_ITEMS: ServiceCardItem[] = [
  {
    num: "01",
    category: "Custom Software",
    title: "Custom Software Development",
    description:
      "Every organisation operates differently. We develop customised software that matches your business processes, requirements and objectives.",
    visual: "threads",
    spanClass: "lg:col-span-3",
  },
  {
    num: "02",
    category: "Web Apps",
    title: "Web Application Development",
    description:
      "We develop modern web applications that make business operations easier, improve accessibility and connect users through a centralised digital platform.",
    visual: "waves",
    spanClass: "lg:col-span-3",
  },
  {
    num: "03",
    category: "Mobile Apps",
    title: "Mobile Application Development",
    description:
      "We develop mobile applications that help organisations improve communication, accessibility and user engagement.",
    visual: "topography",
    spanClass: "lg:col-span-2",
  },
  {
    num: "04",
    category: "ERP Systems",
    title: "ERP & Management Software",
    description:
      "Our ERP development approach helps businesses and institutions manage multiple activities through integrated software systems.",
    visual: "dotgrid",
    spanClass: "lg:col-span-2",
  },
  {
    num: "05",
    category: "SaaS",
    title: "SaaS Product Development",
    description:
      "We help transform software concepts into functional SaaS platforms with practical features, structured workflows and scalable architecture.",
    visual: "linewaves",
    spanClass: "lg:col-span-2",
  },
  {
    num: "06",
    category: "Support",
    title: "Maintenance & Support",
    description:
      "We assist with software maintenance, technical improvements, troubleshooting and feature enhancements based on project requirements.",
    visual: "radar",
    spanClass: "lg:col-span-6",
  },
];

const VISUAL_MAP: Record<ServiceCardItem["visual"], () => ReactNode> = {
  threads: () => (
    <Threads
      color="#7C3AED"
      accentColor="#C4B5FD"
      amplitude={1.1}
      distance={0.2}
      enableMouseInteraction
    />
  ),
  waves: () => (
    <Waves
      lineColor="#7C3AED"
      accentColor="#C4B5FD"
      backgroundColor="transparent"
      spacing={18}
      lineWidth={1.2}
      amplitude={22}
      speed={0.45}
      mouseInteraction
    />
  ),
  topography: () => (
    <Topography
      color="#7C3AED"
      lineCount={18}
      lineWidth={1.1}
      speed={0.4}
      mouseInteraction
    />
  ),
  dotgrid: () => (
    <DotGrid
      dotSize={5}
      gap={18}
      baseColor="#2A2438"
      activeColor="#7C3AED"
      proximity={110}
      mouseInteraction
    />
  ),
  linewaves: () => (
    <LineWaves
      color1="#7C3AED"
      color2="#C4B5FD"
      color3="#6D28D9"
      lineCount={10}
      speed={0.6}
      enableMouseInteraction
    />
  ),
  radar: () => (
    <Radar
      color="#7C3AED"
      backgroundColor="transparent"
      mode="sweep"
      speed={0.6}
      ringCount={5}
      mouseInteraction
    />
  ),
};

export function ServicesBentoGrid() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-6">
      {SERVICE_BENTO_ITEMS.map((item) => (
        <Link
          key={item.num}
          href="/contact"
          className={`group flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface p-3 transition-colors duration-200 hover:border-purple-600/60 hover:bg-surface-elevated ${item.spanClass}`}
        >
          {/* React Bits Component Stage */}
          <div className="relative h-52 w-full overflow-hidden rounded-xl bg-[#07070A] sm:h-60">
            <div className="absolute inset-0">
              {VISUAL_MAP[item.visual]()}
            </div>

            {/* Centered Category Pill */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="inline-flex items-center rounded-full border border-purple-300/30 bg-purple-600 px-4 py-1.5 font-sans text-xs font-semibold tracking-tight text-white transition-colors duration-200 group-hover:bg-purple-700 sm:text-sm">
                {item.category}
              </span>
            </div>
          </div>

          {/* Card Content */}
          <div className="flex flex-col gap-2 px-3 pb-3 pt-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-sans text-lg font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-xl">
                {item.title}
              </h3>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                aria-hidden="true"
                className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-purple-300"
              >
                <path
                  d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <p className="font-serif text-[15px] leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
