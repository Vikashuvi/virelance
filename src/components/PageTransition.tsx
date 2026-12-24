"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import type { ComponentProps, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Mesh, Program, Renderer, Triangle } from "ogl";
import gsap from "gsap";

const VERTEX_SHADER = `
  attribute vec2 position;
  attribute vec2 uv;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform float uProgress;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.0 + vec2(13.7, 9.1);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    if (uProgress <= 0.001 || uProgress >= 0.999) {
      gl_FragColor = vec4(0.0);
      return;
    }

    vec2 p = vUv * 3.0;
    float t = uProgress * 3.14159;

    vec2 warp = vec2(
      fbm(p + vec2(0.0, t * 0.2)),
      fbm(p + vec2(5.2, 1.3) - vec2(t * 0.15, 0.0))
    );
    float w = fbm(p + 0.9 * warp);

    float waves = sin(vUv.x * 6.0 + t) * 0.03 + sin(vUv.x * 13.0 - t) * 0.012;
    float wipe = vUv.y + (w - 0.5) * 0.3 + waves;

    float coverP = smoothstep(0.0, 0.55, uProgress);
    float clearP = smoothstep(0.45, 1.0, uProgress);
    float frontPos = coverP * 2.2 - 0.35;
    float backPos = clearP * 2.2 - 0.35;
    float covered = smoothstep(wipe - 0.1, wipe + 0.1, frontPos);
    float cleared = smoothstep(wipe - 0.1, wipe + 0.1, backPos);
    float band = covered - cleared;

    float dEdge = min(frontPos - wipe, wipe - backPos);
    float body = smoothstep(0.05, 0.6, dEdge);
    float hide = 1.0 - smoothstep(0.08, 0.18, abs(uProgress - 0.5));
    float alpha = band * mix(0.3, 1.0, max(body, hide));

    float tint = clamp(1.0 - body + (w - 0.5) * 0.4, 0.0, 1.0);
    vec3 color = mix(uColorA, uColorB, tint);
    color += 0.03 * vec3(sin(w * 8.0 + t), sin(w * 8.0 + t + 2.1), sin(w * 8.0 + t + 4.2));

    float frontGlow = 1.0 - smoothstep(0.0, 0.25, abs(frontPos - wipe));
    float backGlow = 1.0 - smoothstep(0.0, 0.25, abs(backPos - wipe));
    color += (frontGlow + backGlow) * 0.12;

    gl_FragColor = vec4(color, alpha);
  }
`;

interface TransitionContextValue {
  navigate: (href: string) => void;
  prefetch: (href: string) => void;
}

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) {
    throw new Error(
      "usePageTransition must be used inside <TransitionProvider>"
    );
  }
  return ctx;
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef({ value: 0 });
  const pendingTargetRef = useRef<string | null>(null);
  const isCoveredRef = useRef(false);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const renderer = new Renderer({
      alpha: true,
      antialias: true,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
    });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    gl.canvas.style.pointerEvents = "none";
    host.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uProgress: { value: 0 },
        // Virelance Purple 600 (#7C3AED) & Soft Lilac (#DDD6FE)
        uColorA: { value: [0.486, 0.227, 0.929] },
        uColorB: { value: [0.867, 0.839, 0.996] },
      },
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });

    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const tick = () => {
      const p = progressRef.current.value;
      program.uniforms.uProgress.value = p;
      if (p > 0.001 && p < 0.999) {
        renderer.render({ scene: mesh });
      } else {
        gl.clear(gl.COLOR_BUFFER_BIT);
      }
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (gl.canvas.parentNode === host) {
        host.removeChild(gl.canvas);
      }
    };
  }, []);

  const revealNewPage = useCallback(() => {
    if (!isCoveredRef.current) return;
    isCoveredRef.current = false;
    pendingTargetRef.current = null;
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }

    // Wait 2 frames so the newly mounted route has painted before sweeping the wave up to reveal it
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        gsap.killTweensOf(progressRef.current);
        gsap.to(progressRef.current, {
          value: 1,
          duration: 0.72,
          ease: "power1.out",
          onComplete() {
            progressRef.current.value = 0;
            window.dispatchEvent(new Event("transition:done"));
          },
        });
      });
    });
  }, []);

  // Trigger Phase 2 (reveal) as soon as Next.js commits the new pathname
  useEffect(() => {
    if (pendingTargetRef.current && isCoveredRef.current) {
      revealNewPage();
    }
  }, [pathname, revealNewPage]);

  const prefetch = useCallback(
    (href: string) => {
      if (href.startsWith("/") && !href.startsWith("/#")) {
        router.prefetch(href.split("#")[0]);
      }
    },
    [router]
  );

  const navigate = useCallback(
    (href: string) => {
      if (href.startsWith("#")) {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
        return;
      }

      const [targetPath, targetHash] = href.split("#");
      const normalizedTarget = targetPath || "/";
      if (normalizedTarget === pathname) {
        if (targetHash) {
          const el = document.getElementById(targetHash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
        return;
      }

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) {
        router.push(href);
        return;
      }

      const v = progressRef.current.value;
      if (v > 0 && v < 0.98) return;

      router.prefetch(normalizedTarget);
      gsap.killTweensOf(progressRef.current);
      if (fallbackTimerRef.current) {
        clearTimeout(fallbackTimerRef.current);
        fallbackTimerRef.current = null;
      }

      progressRef.current.value = 0;
      pendingTargetRef.current = normalizedTarget;
      isCoveredRef.current = false;

      // Phase 1: Sweep wave upward until the screen is 100% covered (uProgress = 0.5)
      gsap.to(progressRef.current, {
        value: 0.5,
        duration: 0.55,
        ease: "power1.in",
        onComplete() {
          isCoveredRef.current = true;
          router.push(href);

          // Safety fallback in case pathname change takes longer or is intercepted
          fallbackTimerRef.current = setTimeout(() => {
            revealNewPage();
          }, 1200);
        },
      });
    },
    [pathname, router, revealNewPage]
  );

  return (
    <TransitionContext.Provider value={{ navigate, prefetch }}>
      {children}
      <div
        ref={canvasHostRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60]"
      />
    </TransitionContext.Provider>
  );
}

export function TransitionLink({
  href,
  onClick,
  onMouseEnter,
  ...rest
}: ComponentProps<"a"> & { href: string }) {
  const { navigate, prefetch } = usePageTransition();

  return (
    <a
      href={href}
      {...rest}
      onMouseEnter={(e) => {
        prefetch(href);
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        if (
          e.metaKey ||
          e.ctrlKey ||
          e.shiftKey ||
          e.altKey ||
          e.button !== 0
        ) {
          return;
        }
        e.preventDefault();
        onClick?.(e);
        navigate(href);
      }}
    />
  );
}
