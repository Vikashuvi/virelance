export function LoopArrowScribble({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-center ${className}`}
    >
      <span
        style={{ fontFamily: "var(--font-scribble), cursive" }}
        className="rotate-[10deg] text-2xl font-semibold leading-none text-foreground sm:text-3xl"
      >
        Built to scale
      </span>
      <svg
        viewBox="0 0 112 88"
        fill="none"
        className="mt-1 h-20 w-28 text-foreground sm:h-24 sm:w-32"
      >
        {/* Organic hand-drawn loop-arrow pointing down-left toward the gallery */}
        <path
          d="M62 8 C84 17 92 38 72 45 C52 52 44 30 60 24 C76 17 96 40 72 66 C64 75 53 79 44 80"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M54 71 L42 80 L54 86"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
