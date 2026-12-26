"use client";

import { useEffect, useRef } from "react";

const VL_MARK_PATH =
  "M77.59 0.38 C78.82 0.15 80.10 0.01 81.35 0.00 C82.80 -0.01 84.30 0.08 85.73 0.33 C87.08 0.57 88.57 1.05 89.72 1.46 C90.54 1.75 91.35 2.14 92.11 2.58 C93.11 3.17 94.34 3.97 95.29 4.72 C96.05 5.32 96.77 6.02 97.39 6.76 C98.14 7.62 98.84 8.57 99.43 9.54 C100.03 10.55 100.58 11.63 100.97 12.73 C101.46 14.09 101.87 15.75 102.13 17.11 C102.33 18.15 102.41 19.25 102.41 20.30 L102.43 60.15 C102.44 60.84 102.75 61.66 103.12 62.14 C103.42 62.53 103.96 62.80 104.46 62.82 L124.38 62.83 C125.18 62.85 126.03 62.97 126.77 63.28 C127.68 63.65 128.67 64.23 129.43 64.93 C130.15 65.59 130.75 66.44 131.18 67.32 C131.61 68.18 131.85 69.32 132.00 70.11 C132.09 70.62 132.06 71.18 132.00 71.70 C131.94 72.24 131.84 72.79 131.63 73.29 C131.34 74.01 130.89 74.96 130.38 75.69 C129.94 76.31 129.38 76.91 128.76 77.36 C128.04 77.88 127.22 78.34 126.37 78.60 C125.49 78.87 124.51 78.94 123.58 78.96 L102.86 78.95 C101.68 78.93 100.45 78.85 99.28 78.65 C98.21 78.47 96.95 78.10 96.09 77.81 C95.54 77.62 95.00 77.36 94.50 77.06 C93.78 76.63 92.83 76.04 92.11 75.43 C91.50 74.92 90.95 74.31 90.45 73.69 C89.97 73.08 89.50 72.40 89.14 71.70 C88.71 70.84 88.24 69.88 88.02 68.91 C87.68 67.48 87.31 65.46 87.28 63.73 L87.20 20.70 C87.20 20.02 86.93 19.28 86.68 18.71 C86.49 18.26 86.17 17.85 85.82 17.51 C85.37 17.07 84.66 16.57 84.14 16.27 C83.78 16.05 83.36 15.90 82.94 15.83 C82.30 15.72 81.34 15.59 80.55 15.65 C79.75 15.71 78.91 15.87 78.16 16.17 C77.44 16.46 76.75 16.90 76.17 17.42 C75.51 18.02 74.86 18.71 74.47 19.51 L56.92 56.96 L49.94 71.70 C49.61 72.35 49.16 72.97 48.68 73.51 C47.95 74.32 46.92 75.45 45.89 76.21 C44.80 77.01 43.38 77.74 42.30 78.23 C41.55 78.57 40.72 78.76 39.91 78.92 C39.13 79.08 38.31 79.20 37.52 79.20 C36.37 79.19 34.83 79.17 33.54 78.89 C32.17 78.59 30.81 78.08 29.55 77.48 C28.43 76.94 27.32 76.24 26.36 75.45 C25.20 74.48 23.90 73.41 23.08 72.10 L7.94 46.20 L0.70 33.05 C0.19 31.96 -0.00 30.67 0.00 29.47 C0.00 28.39 0.36 27.21 0.71 26.28 C0.99 25.55 1.50 24.87 1.96 24.29 C2.33 23.82 2.81 23.40 3.26 23.03 C3.62 22.73 4.02 22.44 4.45 22.25 C5.10 21.97 6.05 21.62 6.84 21.46 C7.49 21.33 8.18 21.30 8.83 21.36 C9.51 21.42 10.22 21.55 10.83 21.85 C11.69 22.26 12.81 22.94 13.61 23.67 C14.30 24.28 14.84 25.08 15.29 25.88 L34.23 59.75 C34.44 60.11 34.82 60.43 35.13 60.64 C35.36 60.81 35.65 60.90 35.93 60.94 C36.19 60.98 36.49 60.99 36.72 60.87 C37.12 60.65 37.86 60.28 38.12 59.75 L57.28 18.31 C57.96 16.85 58.76 15.15 59.41 13.93 C59.84 13.11 60.33 12.28 60.89 11.54 C61.83 10.30 63.25 8.43 64.61 7.07 C65.81 5.88 67.18 4.77 68.60 3.87 C70.08 2.92 71.76 2.13 73.38 1.50 C74.72 0.98 76.18 0.65 77.59 0.38 Z";

const ASCII_CHARS = ".:+*";
const REST_COLORS = [
  "rgba(255, 255, 255, 0.82)", // soft white
  "rgba(237, 233, 254, 0.88)", // #EDE9FE whitish lavender
  "rgba(221, 214, 254, 0.8)",  // #DDD6FE light lavender
];

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  char: string;
  colorIndex: number;
}

export function AsciiLogoMark({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = 540;
    const height = 324;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Sample the exact VL monogram SVG path on an offscreen canvas
    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = height;
    const offCtx = offscreen.getContext("2d");
    if (!offCtx) return;

    const padX = 24;
    const padY = 14;
    const scaleX = (width - padX * 2) / 132;
    const scaleY = (height - padY * 2) / 79.2;
    const scale = Math.min(scaleX, scaleY);

    offCtx.save();
    offCtx.translate((width - 132 * scale) / 2, (height - 79.2 * scale) / 2);
    offCtx.scale(scale, scale);
    const path = new Path2D(VL_MARK_PATH);
    offCtx.fillStyle = "#ffffff";
    offCtx.fill(path);
    offCtx.restore();

    const imgData = offCtx.getImageData(0, 0, width, height).data;
    // 6px spacing keeps each tiny ASCII glyph crisp at the larger scale
    const step = 6;
    const particles: Particle[] = [];

    for (let y = 0; y < height; y += step) {
      for (let x = 0; x < width; x += step) {
        const idx = (y * width + x) * 4;
        if (imgData[idx + 3] > 128) {
          const hash = (x * 7 + y * 13) % ASCII_CHARS.length;
          particles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            char: ASCII_CHARS[hash],
            colorIndex: (x + y) % REST_COLORS.length,
          });
        }
      }
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let frame = 0;

    const drawParticles = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "600 5.5px monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const disp = Math.hypot(p.x - p.ox, p.y - p.oy);

        if (disp > 1.2) {
          ctx.fillStyle = disp > 10 ? "#FFFFFF" : "#EDE9FE";
        } else {
          ctx.fillStyle = REST_COLORS[p.colorIndex];
        }

        ctx.fillText(p.char, p.x, p.y);
      }
    };

    if (reducedMotion) {
      drawParticles();
      return;
    }

    const render = () => {
      frame += 1;
      const radius = 76;
      let anyMoving = false;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist < radius && dist > 0.01) {
            const force = ((radius - dist) / radius) * 2.4;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
            if (frame % 3 === 0) {
              p.char =
                ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)];
            }
          }
        }

        p.vx += (p.ox - p.x) * 0.09;
        p.vy += (p.oy - p.y) * 0.09;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        const disp = Math.hypot(p.x - p.ox, p.y - p.oy);
        if (disp > 0.2 || Math.abs(p.vx) > 0.04 || Math.abs(p.vy) > 0.04) {
          anyMoving = true;
        }
      }

      drawParticles();

      if (pointer.active || anyMoving) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = 0;
      }
    };

    drawParticles();

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * width;
      pointer.y = ((e.clientY - rect.top) / rect.height) * height;
      pointer.active = true;
      startLoop();
    };

    const handleLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    canvas.addEventListener("pointermove", handleMove);
    canvas.addEventListener("pointerleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Virelance monogram"
      className={`h-[192px] w-[320px] max-w-full cursor-crosshair select-none sm:h-[270px] sm:w-[450px] lg:h-[324px] lg:w-[540px] ${className}`}
    />
  );
}
