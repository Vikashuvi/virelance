"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { CustomEase } from "gsap/CustomEase";
import "./VirelancePreloader.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, CustomEase);
  CustomEase.create("virelanceEase", "M0,0 C0.3,0.9 0.1,1 1,1");
  CustomEase.create("virelanceInOut", "M0,0 C0.7,0 0.16,1 1,1");
}

const SVG_NS = "http://www.w3.org/2000/svg";

const VL_MARK_PATH =
  "M77.59 0.38 C78.82 0.15 80.10 0.01 81.35 0.00 C82.80 -0.01 84.30 0.08 85.73 0.33 C87.08 0.57 88.57 1.05 89.72 1.46 C90.54 1.75 91.35 2.14 92.11 2.58 C93.11 3.17 94.34 3.97 95.29 4.72 C96.05 5.32 96.77 6.02 97.39 6.76 C98.14 7.62 98.84 8.57 99.43 9.54 C100.03 10.55 100.58 11.63 100.97 12.73 C101.46 14.09 101.87 15.75 102.13 17.11 C102.33 18.15 102.41 19.25 102.41 20.30 L102.43 60.15 C102.44 60.84 102.75 61.66 103.12 62.14 C103.42 62.53 103.96 62.80 104.46 62.82 L124.38 62.83 C125.18 62.85 126.03 62.97 126.77 63.28 C127.68 63.65 128.67 64.23 129.43 64.93 C130.15 65.59 130.75 66.44 131.18 67.32 C131.61 68.18 131.85 69.32 132.00 70.11 C132.09 70.62 132.06 71.18 132.00 71.70 C131.94 72.24 131.84 72.79 131.63 73.29 C131.34 74.01 130.89 74.96 130.38 75.69 C129.94 76.31 129.38 76.91 128.76 77.36 C128.04 77.88 127.22 78.34 126.37 78.60 C125.49 78.87 124.51 78.94 123.58 78.96 L102.86 78.95 C101.68 78.93 100.45 78.85 99.28 78.65 C98.21 78.47 96.95 78.10 96.09 77.81 C95.54 77.62 95.00 77.36 94.50 77.06 C93.78 76.63 92.83 76.04 92.11 75.43 C91.50 74.92 90.95 74.31 90.45 73.69 C89.97 73.08 89.50 72.40 89.14 71.70 C88.71 70.84 88.24 69.88 88.02 68.91 C87.68 67.48 87.31 65.46 87.28 63.73 L87.20 20.70 C87.20 20.02 86.93 19.28 86.68 18.71 C86.49 18.26 86.17 17.85 85.82 17.51 C85.37 17.07 84.66 16.57 84.14 16.27 C83.78 16.05 83.36 15.90 82.94 15.83 C82.30 15.72 81.34 15.59 80.55 15.65 C79.75 15.71 78.91 15.87 78.16 16.17 C77.44 16.46 76.75 16.90 76.17 17.42 C75.51 18.02 74.86 18.71 74.47 19.51 L56.92 56.96 L49.94 71.70 C49.61 72.35 49.16 72.97 48.68 73.51 C47.95 74.32 46.92 75.45 45.89 76.21 C44.80 77.01 43.38 77.74 42.30 78.23 C41.55 78.57 40.72 78.76 39.91 78.92 C39.13 79.08 38.31 79.20 37.52 79.20 C36.37 79.19 34.83 79.17 33.54 78.89 C32.17 78.59 30.81 78.08 29.55 77.48 C28.43 76.94 27.32 76.24 26.36 75.45 C25.20 74.48 23.90 73.41 23.08 72.10 L7.94 46.20 L0.70 33.05 C0.19 31.96 -0.00 30.67 0.00 29.47 C0.00 28.39 0.36 27.21 0.71 26.28 C0.99 25.55 1.50 24.87 1.96 24.29 C2.33 23.82 2.81 23.40 3.26 23.03 C3.62 22.73 4.02 22.44 4.45 22.25 C5.10 21.97 6.05 21.62 6.84 21.46 C7.49 21.33 8.18 21.30 8.83 21.36 C9.51 21.42 10.22 21.55 10.83 21.85 C11.69 22.26 12.81 22.94 13.61 23.67 C14.30 24.28 14.84 25.08 15.29 25.88 L34.23 59.75 C34.44 60.11 34.82 60.43 35.13 60.64 C35.36 60.81 35.65 60.90 35.93 60.94 C36.19 60.98 36.49 60.99 36.72 60.87 C37.12 60.65 37.86 60.28 38.12 59.75 L57.28 18.31 C57.96 16.85 58.76 15.15 59.41 13.93 C59.84 13.11 60.33 12.28 60.89 11.54 C61.83 10.30 63.25 8.43 64.61 7.07 C65.81 5.88 67.18 4.77 68.60 3.87 C70.08 2.92 71.76 2.13 73.38 1.50 C74.72 0.98 76.18 0.65 77.59 0.38 Z";

let uid = 0;

const SIZE = [0.34, 0.26, 0.4, 0.22, 0.3, 0.28, 0.36, 0.24];
const DIST = [2.1, 1.7, 2.4, 1.9, 2.25, 1.8, 2.0, 2.3];
const JITTER = [0.2, -0.15, 0.1, -0.25, 0.05, 0.18, -0.1, 0.22];
const SWIRL = 1.1;
const STEPS = 4;
const STEP_AT = [0.12, 0.4, 0.68, 0.96];
const STEP_DUR = 0.5;
const FINISH_AT = 0.985;
const FLOW_EASE = 6;
const STEP_HOLD = 0.08;
const LOWER = 0.45;
const MARK_SHARE = 0.5;
const MARK_FROM = 0.78;
const MARK_REVEAL = 0.95;
const RING_GAP = 32;

interface BlobItem {
  el: SVGCircleElement;
  angle: number;
  spin: number;
  size: number;
  dist: number;
}

interface VirelancePreloaderProps {
  children: React.ReactNode;
  minDuration?: number;
  goo?: number;
  blobs?: number;
  revealDuration?: number;
}

export function VirelancePreloader({
  children,
  minDuration = 1.8,
  goo = 14,
  blobs = 5,
  revealDuration = 0.95,
}: VirelancePreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const blobGroupRef = useRef<SVGGElement>(null);
  const blobFilterRef = useRef<SVGFilterElement>(null);
  const blobBlurRef = useRef<SVGFEGaussianBlurElement>(null);
  const markRef = useRef<SVGSVGElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    (_context, contextSafe) => {
      const root = rootRef.current;
      const page = pageRef.current;
      const loader = loaderRef.current;
      const svg = svgRef.current;
      const blobGroup = blobGroupRef.current;
      const blobFilter = blobFilterRef.current;
      const blobBlur = blobBlurRef.current;
      const mark = markRef.current;
      const count = countRef.current;

      if (
        !root ||
        !page ||
        !loader ||
        !svg ||
        !blobGroup ||
        !blobFilter ||
        !blobBlur
      ) {
        return;
      }

      const id = ++uid;
      const blobCount = Math.round(Math.min(8, Math.max(3, blobs)));
      const prog = { v: 0 };
      const flow = { v: 0, t: 0 };
      const gooState = { blobs: 0 };
      const clip = { r: 0 };

      let w = 1;
      let h = 1;
      let disc = 120;
      let blobItems: BlobItem[] = [];
      let mass: SVGCircleElement | null = null;
      let digits: HTMLSpanElement[] = [];
      let countFrom = 0;
      let countTo = 0;
      let ringScale = 1;
      let landedAt = 0;
      let target = 0;
      let startedAt = 0;
      let running = false;
      let follow: gsap.core.Tween | null = null;
      let exitTl: gsap.core.Timeline | null = null;
      let reduced = false;
      let resizeTimer: ReturnType<typeof setTimeout> | null = null;

      function smoothstep(a: number, b: number, x: number) {
        const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
        return t * t * (3 - 2 * t);
      }

      function assetProgress() {
        const imgs = Array.from(document.images).filter(
          (img) => !loader!.contains(img) && img.loading !== "lazy"
        );
        if (!imgs.length) return 1;
        return imgs.filter((img) => img.complete).length / imgs.length;
      }

      function applyBlur() {
        blobBlur!.setAttribute("stdDeviation", gooState.blobs.toFixed(2));
      }

      function applyClip() {
        root!.style.setProperty("--vp-r", clip.r.toFixed(2) + "px");
      }

      function makeCircle(
        attrs: Record<string, string | number>,
        parent: SVGGElement
      ) {
        const el = document.createElementNS(SVG_NS, "circle");
        Object.entries(attrs).forEach(([k, v]) =>
          el.setAttribute(k, String(v))
        );
        parent.appendChild(el);
        return el;
      }

      function measure() {
        w = Math.max(1, window.innerWidth);
        h = Math.max(1, window.innerHeight);
        disc = Math.min(200, Math.max(120, w * 0.12));
        svg!.setAttribute("viewBox", `0 0 ${w} ${h}`);
        root!.style.setProperty(
          "--vp-mark",
          `${Math.round(disc * MARK_SHARE)}px`
        );
      }

      function buildBlobs() {
        blobGroup!.textContent = "";
        mass = makeCircle({ cx: w / 2, cy: h / 2, r: 0 }, blobGroup!);
        blobItems = [];
        for (let i = 0; i < blobCount; i++) {
          blobItems.push({
            el: makeCircle({ cx: w / 2, cy: h / 2, r: 0 }, blobGroup!),
            angle: (i / blobCount) * Math.PI * 2 + JITTER[i] - Math.PI / 2,
            spin: i % 2 ? -1 : 1,
            size: SIZE[i],
            dist: DIST[i],
          });
        }
      }

      function buildCounter() {
        if (!count) return;
        count.textContent = "";
        digits = [
          ["", "1"],
          "01234567890".split(""),
          "01234567890".split(""),
        ].map((cells) => {
          const col = document.createElement("span");
          col.className = "vp_digit";
          const strip = document.createElement("span");
          strip.className = "vp_strip";
          cells.forEach((c) => {
            const cell = document.createElement("span");
            cell.className = "vp_cell";
            cell.textContent = c;
            strip.appendChild(cell);
          });
          col.appendChild(strip);
          count.appendChild(col);
          return strip;
        });
      }

      function measureCount() {
        if (!count || !digits.length) return;
        const width = count.offsetWidth;
        const margin = parseFloat(getComputedStyle(count).left) || 0;
        countFrom = -width / 3;
        countTo = w - margin * 2 - width;
        const lane = margin + count.offsetHeight + RING_GAP;
        ringScale = Math.min(
          1,
          Math.max(
            0.4,
            (h / 2 - lane) / (Math.max(...DIST) * disc * LOWER + disc / 4)
          )
        );
      }

      function counterEnd() {
        return (
          Math.max(
            minDuration * STEP_AT[STEPS - 1],
            minDuration * STEP_AT[0] + (STEPS - 1) * (STEP_DUR + STEP_HOLD)
          ) + STEP_DUR
        );
      }

      function digitsOf(n: number) {
        return n >= 100 ? [1, 10, 10] : [0, Math.floor(n / 10), n % 10];
      }

      function paintCounter(rawV: number) {
        if (!digits.length || !count) return;
        const v = Math.min(1, Math.max(0, rawV));
        const n = v * 100;
        const k = Math.min(STEPS - 1, Math.floor(n / 25));
        const t = Math.min(1, Math.max(0, (n - k * 25) / 25));
        const a = digitsOf(k * 25);
        const b = digitsOf((k + 1) * 25);
        if (b[2] < a[2]) b[2] += 10;
        [0, 1, 2].forEach((i) => {
          const pos = a[i] + (b[i] - a[i]) * t;
          digits[i].style.transform = `translateY(${(-pos).toFixed(3)}em)`;
        });
        count.style.transform = `translateX(${(
          countFrom +
          (countTo - countFrom) * v
        ).toFixed(2)}px)`;
      }

      function paint() {
        const v = flow.v;
        const s = reduced ? 1 : smoothstep(0, 0.8, v);
        const cx = w / 2;
        const cy = h / 2;
        const radius = disc / 2;

        if (mass) {
          mass.setAttribute(
            "r",
            (radius * (reduced ? 1 : 0.45 + 0.55 * v)).toFixed(2)
          );
        }

        blobItems.forEach((b) => {
          const a = b.angle + b.spin * v * SWIRL;
          const d = b.dist * disc * ringScale * (1 - s);
          b.el.setAttribute("cx", (cx + Math.cos(a) * d).toFixed(2));
          b.el.setAttribute(
            "cy",
            (cy + Math.sin(a) * d * (Math.sin(a) > 0 ? LOWER : 1)).toFixed(2)
          );
          b.el.setAttribute("r", (b.size * radius).toFixed(2));
        });

        gooState.blobs = reduced ? 0 : goo * smoothstep(0.25, 0.7, v);
        applyBlur();

        if (mark) {
          gsap.set(mark, {
            autoAlpha: reduced ? 1 : smoothstep(MARK_FROM, 1, v),
          });
        }

        paintCounter(prog.v);
        loader!.setAttribute("aria-valuenow", String(Math.round(prog.v * 100)));
      }

      function done() {
        gsap.set(page, { clearProps: "opacity" });
        if (mark) gsap.set(mark, { autoAlpha: 0 });
        gsap.set(loader, { autoAlpha: 0 });
        root!.classList.remove("is-loading");
        root!.style.removeProperty("--vp-r");
        loader!.classList.add("is-done");
        loader!.setAttribute("aria-valuenow", "100");
        window.dispatchEvent(new CustomEvent("virelance:preloader-done"));
      }

      function buildExit() {
        if (exitTl) exitTl.kill();
        const full = Math.hypot(w, h) / 2 + 2;
        const startR = mass ? parseFloat(mass.getAttribute("r") || "") : disc / 2;
        const tl = gsap.timeline({ onComplete: done });

        tl.to(
          gooState,
          {
            blobs: 0,
            duration: 0.45,
            ease: "virelanceEase",
            onUpdate: applyBlur,
          },
          0
        );

        if (count) {
          tl.to(
            count,
            {
              opacity: 0,
              duration: 0.4,
              ease: "virelanceEase",
            },
            0
          );
        }

        tl.fromTo(
          page,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "virelanceEase" },
          0
        );

        tl.fromTo(
          clip,
          { r: startR || disc / 2 },
          {
            r: full,
            duration: revealDuration,
            ease: "virelanceInOut",
            onUpdate: applyClip,
          },
          0
        );

        if (mark) {
          tl.to(
            mark,
            { autoAlpha: 1, duration: 0.4, ease: "virelanceEase" },
            0
          );
        }

        exitTl = tl;
      }

      function finish() {
        running = false;
        if (reduced) {
          gsap.set(page, { opacity: 1 });
          root!.classList.remove("is-loading");
          root!.style.removeProperty("--vp-r");
          if (mark) gsap.to(mark, { autoAlpha: 0, duration: 0.25 });
          gsap.to(loader, { autoAlpha: 0, duration: 0.25, onComplete: done });
          return;
        }
        buildExit();
      }

      function tick() {
        if (!running) return;
        const now = performance.now();
        const dt = flow.t ? Math.min(0.05, (now - flow.t) / 1000) : 0;
        flow.t = now;

        const elapsed = (now - startedAt) / 1000;
        const assets = elapsed > minDuration + 1.5 ? 1 : assetProgress();

        const raw = Math.min(
          1,
          elapsed / (counterEnd() - 1 / FLOW_EASE),
          assets
        );
        flow.v = reduced
          ? raw
          : flow.v + (raw - flow.v) * (1 - Math.exp(-dt * FLOW_EASE));

        const frac = elapsed / minDuration;
        const due = STEP_AT.filter((at) => frac >= at).length;
        const step = Math.min(due, Math.floor(assets * STEPS + 1e-6));
        const want = step / STEPS;
        const settled = !follow || !follow.isActive();

        if (
          want > target + 0.001 &&
          settled &&
          now - landedAt >= STEP_HOLD * 1000
        ) {
          target = Math.min(want, target + 1 / STEPS);
          follow = gsap.to(prog, {
            v: target,
            duration: reduced ? 0 : STEP_DUR,
            ease: "virelanceInOut",
            onComplete: () => {
              landedAt = performance.now();
            },
          });
        }

        paint();

        if (
          target >= 1 &&
          prog.v >= FINISH_AT &&
          smoothstep(MARK_FROM, 1, flow.v) >= MARK_REVEAL
        ) {
          finish();
        }
      }

      function play() {
        if (exitTl) exitTl.kill();
        exitTl = null;
        if (follow) follow.kill();
        gsap.killTweensOf([gooState, clip, loader, mark, page, count]);
        root!.classList.add("is-loading");
        gsap.set(loader, { autoAlpha: 1 });
        loader!.classList.remove("is-done");
        gsap.set(page, { opacity: reduced ? 1 : 0 });
        if (count) gsap.set(count, { opacity: 1 });

        gooState.blobs = 0;
        clip.r = 0;
        applyClip();

        prog.v = 0;
        landedAt = 0;
        flow.v = 0;
        flow.t = 0;
        target = 0;

        buildBlobs();
        buildCounter();
        measureCount();
        paint();
        startedAt = performance.now();
        running = true;
      }

      const handleReplay = contextSafe!(() => {
        play();
      });

      function handleResize() {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          measure();
          measureCount();
          if (running) {
            buildBlobs();
            paint();
          }
        }, 150);
      }

      function handleVisibility() {
        if (document.hidden) gsap.globalTimeline.pause();
        else gsap.globalTimeline.resume();
      }

      blobFilter.id = `vp-blobs-${id}`;
      blobGroup.setAttribute("filter", `url(#vp-blobs-${id})`);
      measure();

      const tickSafe = contextSafe!(tick);
      gsap.ticker.add(tickSafe);
      window.addEventListener("virelance:replay-preloader", handleReplay);
      window.addEventListener("resize", handleResize);
      document.addEventListener("visibilitychange", handleVisibility);

      if (document.fonts) {
        document.fonts.ready.then(() => {
          if (running) measureCount();
        });
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          reduced = !!ctx.conditions?.reduce;
        }
      );

      play();

      return () => {
        running = false;
        gsap.ticker.remove(tickSafe);
        if (exitTl) exitTl.kill();
        if (follow) follow.kill();
        gsap.killTweensOf([gooState, clip]);
        root.classList.remove("is-loading");
        root.style.removeProperty("--vp-r");
        if (resizeTimer) clearTimeout(resizeTimer);
        window.removeEventListener("virelance:replay-preloader", handleReplay);
        window.removeEventListener("resize", handleResize);
        document.removeEventListener("visibilitychange", handleVisibility);
        mm.revert();
      };
    },
    { dependencies: [minDuration, goo, blobs, revealDuration] }
  );

  return (
    <div ref={rootRef} className="vp_root is-loading">
      <div ref={pageRef} className="vp_page">
        {children}
      </div>

      <div
        ref={loaderRef}
        className="vp_loader"
        role="progressbar"
        aria-label="Loading Virelance"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
      >
        <svg
          ref={svgRef}
          className="vp_goo"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <filter
              ref={blobFilterRef}
              x="-50%"
              y="-50%"
              width="200%"
              height="200%"
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur
                ref={blobBlurRef}
                in="SourceGraphic"
                stdDeviation="0"
              />
              <feColorMatrix
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              />
            </filter>
          </defs>
          <g ref={blobGroupRef} className="vp_blobs" />
        </svg>

        <p ref={countRef} className="vp_count" aria-hidden="true" />
      </div>

      <svg
        ref={markRef}
        className="vp_mark"
        viewBox="0 0 132 79.2"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d={VL_MARK_PATH} fill="currentColor" />
      </svg>
    </div>
  );
}
