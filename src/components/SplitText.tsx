"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText as GSAPSplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, GSAPSplitText, useGSAP);
}

export interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  ease?: string;
  splitType?: "chars" | "words" | "lines" | "words, chars";
  from?: gsap.TweenVars;
  to?: gsap.TweenVars;
  threshold?: number;
  rootMargin?: string;
  scrub?: boolean;
  textAlign?: React.CSSProperties["textAlign"];
  tag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";
  onLetterAnimationComplete?: () => void;
}

export function SplitText({
  text,
  className = "",
  delay = 35,
  duration = 0.7,
  ease = "power3.out",
  splitType = "words",
  from = { opacity: 0.18, y: 14 },
  to = { opacity: 1, y: 0 },
  threshold = 0.15,
  rootMargin = "-60px",
  scrub = false,
  textAlign = "center",
  tag = "p",
  onLetterAnimationComplete,
}: SplitTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const onCompleteRef = useRef(onLetterAnimationComplete);

  useEffect(() => {
    onCompleteRef.current = onLetterAnimationComplete;
  }, [onLetterAnimationComplete]);

  useEffect(() => {
    let active = true;
    document.fonts.ready.then(() => {
      if (active) setFontsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !text || !fontsLoaded) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const startPct = (1 - threshold) * 100;
      const start = `top ${startPct}%${rootMargin ? ` ${rootMargin}` : ""}`;

      let targets: Element[] = [];
      let st: ScrollTrigger | null = null;
      const splitInstance = new GSAPSplitText(el, {
        type: splitType,
        smartWrap: true,
        autoSplit: splitType === "lines",
        linesClass: "split-line",
        wordsClass: "split-word",
        charsClass: "split-char",
        onSplit: (self: GSAPSplitText) => {
          if (splitType.includes("chars") && self.chars.length) {
            targets = self.chars;
          } else if (splitType.includes("words") && self.words.length) {
            targets = self.words;
          } else if (splitType.includes("lines") && self.lines.length) {
            targets = self.lines;
          } else {
            targets = self.chars.length ? self.chars : self.words;
          }

          if (scrub) {
            let maxProgress = 0;
            const tl = gsap.fromTo(
              targets,
              { ...from },
              {
                ...to,
                duration: 1,
                ease: "none",
                stagger: 0.08,
                paused: true,
              }
            );
            st = ScrollTrigger.create({
              trigger: el,
              start,
              end: "bottom 68%",
              onUpdate: (selfST) => {
                if (selfST.progress <= maxProgress) return;
                maxProgress = selfST.progress;
                tl.progress(maxProgress);
                if (maxProgress >= 0.999) {
                  onCompleteRef.current?.();
                }
              },
            });
            return tl;
          }

          return gsap.fromTo(
            targets,
            { ...from },
            {
              ...to,
              duration,
              ease,
              stagger: delay / 1000,
              scrollTrigger: {
                trigger: el,
                start,
                once: true,
                fastScrollEnd: true,
              },
              onComplete: () => {
                onCompleteRef.current?.();
              },
            }
          );
        },
      });

      return () => {
        st?.kill();
        splitInstance.revert();
      };
    },
    {
      dependencies: [
        text,
        delay,
        duration,
        ease,
        splitType,
        threshold,
        rootMargin,
        scrub,
        fontsLoaded,
      ],
      scope: ref,
    }
  );

  const Tag = tag as React.ElementType;

  return (
    <Tag
      ref={ref}
      style={{ textAlign, wordWrap: "break-word" }}
      className={`split-parent inline-block overflow-visible whitespace-normal ${className}`}
    >
      {text}
    </Tag>
  );
}
