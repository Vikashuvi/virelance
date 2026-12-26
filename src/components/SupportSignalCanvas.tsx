"use client";

import { useEffect, useRef } from "react";

export function SupportSignalCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let visible = true;
    let phase = 0;
    const pointer = { x: 0.5, y: 0.5, active: false };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const cols = isCoarsePointer
        ? Math.max(22, Math.floor(width / 22))
        : Math.max(32, Math.floor(width / 18));
      const rows = 9;
      const padX = width * 0.04;
      const usableW = width - padX * 2;
      const stepX = usableW / Math.max(1, cols - 1);
      const centerY = height * 0.5;
      const rowSpread = height * 0.72;

      for (let r = 0; r < rows; r++) {
        const rn = r / (rows - 1) - 0.5;
        const baseY = centerY + rn * rowSpread;
        const rowDepth = 1 - Math.abs(rn) * 1.4;

        for (let c = 0; c < cols; c++) {
          const cn = cols === 1 ? 0.5 : c / (cols - 1);
          const x = padX + c * stepX;

          // Subtle travelling harmonic wave across horizontal channels
          const wave =
            Math.sin(cn * Math.PI * 3.2 - phase * 1.4 + rn * 2.8) * 9 +
            Math.sin(cn * Math.PI * 6.0 + phase * 0.9 - rn * 1.6) * 4;

          // Gentle pointer ripple on desktop
          let push = 0;
          if (pointer.active) {
            const dx = cn - pointer.x;
            const dy = (baseY / height) - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 0.22) {
              push = ((0.22 - dist) / 0.22) * 12;
            }
          }

          const y = baseY + wave * (0.55 + rowDepth * 0.45) - push;

          // Edge fade so dots dissolve cleanly at card margins
          const edgeX = Math.sin(cn * Math.PI);
          const alpha = Math.max(0.08, Math.min(0.95, edgeX * (0.35 + rowDepth * 0.6) + push * 0.025));

          // Size peaks gently along the active wave crest
          const crest = Math.max(0, Math.sin(cn * Math.PI * 3.2 - phase * 1.4 + rn * 2.8));
          const radius = 1.2 + crest * 1.15 + (push > 0 ? push * 0.08 : 0);

          if (crest > 0.72 || push > 4) {
            ctx.fillStyle = `rgba(196, 181, 253, ${alpha.toFixed(3)})`; // #C4B5FD
          } else {
            ctx.fillStyle = `rgba(124, 58, 237, ${alpha.toFixed(3)})`; // #7C3AED
          }

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = () => {
      if (!visible) {
        rafId = 0;
        return;
      }
      phase += isCoarsePointer ? 0.018 : 0.022;
      drawFrame();
      rafId = requestAnimationFrame(tick);
    };

    resize();
    drawFrame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion || !visible) drawFrame();
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible && !reducedMotion && !rafId) {
          rafId = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.05 },
    );
    io.observe(container);

    const onMove = (e: PointerEvent) => {
      if (isCoarsePointer) return;
      const rect = container.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.y = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointer.active = true;
    };

    const onLeave = () => {
      pointer.active = false;
    };

    if (!isCoarsePointer) {
      container.addEventListener("pointermove", onMove, { passive: true });
      container.addEventListener("pointerleave", onLeave);
    }

    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      if (!isCoarsePointer) {
        container.removeEventListener("pointermove", onMove);
        container.removeEventListener("pointerleave", onLeave);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-full w-full bg-[#07070A]">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="block h-full w-full"
      />
    </div>
  );
}
