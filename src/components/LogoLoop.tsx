"use client";

import React from "react";
import "./LogoLoop.css";

export interface LogoLoopItem {
  node?: React.ReactNode;
  src?: string;
  alt?: string;
  title?: string;
  href?: string;
}

export interface LogoLoopProps {
  logos: LogoLoopItem[];
  /** Animation duration in seconds for one full loop */
  speed?: number;
  direction?: "left" | "right";
  gap?: number;
  pauseOnHover?: boolean;
  scaleOnHover?: boolean;
  fadeOut?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function LogoLoop({
  logos,
  speed = 28,
  direction = "left",
  gap = 24,
  pauseOnHover = true,
  scaleOnHover = true,
  fadeOut = true,
  ariaLabel = "Partner logos",
  className = "",
  style,
}: LogoLoopProps) {
  const renderItems = (prefix: string, ariaHidden?: boolean) => (
    <ul
      className="vl-logo-loop__list"
      style={{ gap: `${gap}px`, paddingRight: `${gap}px` }}
      aria-hidden={ariaHidden}
    >
      {logos.map((logo, index) => {
        const content = logo.node ? (
          logo.node
        ) : logo.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo.src}
            alt={logo.alt || ""}
            title={logo.title}
            className="h-7 w-auto object-contain"
            loading="lazy"
          />
        ) : null;

        return (
          <li key={`${prefix}-${index}`} className="vl-logo-loop__item">
            {logo.href ? (
              <a
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                title={logo.title || logo.alt}
                tabIndex={ariaHidden ? -1 : undefined}
                className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-400"
              >
                {content}
              </a>
            ) : (
              content
            )}
          </li>
        );
      })}
    </ul>
  );

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={[
        "vl-logo-loop",
        fadeOut ? "vl-logo-loop--fade" : "",
        pauseOnHover ? "vl-logo-loop--pause" : "",
        scaleOnHover ? "vl-logo-loop--scale" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      style={style}
    >
      <div
        className={[
          "vl-logo-loop__track",
          direction === "right" ? "vl-logo-loop__track--right" : "",
        ]
          .filter(Boolean)
          .join(" ")}
        style={{ animationDuration: `${speed}s` }}
      >
        {renderItems("primary")}
        {renderItems("duplicate", true)}
      </div>
    </div>
  );
}

export default LogoLoop;
