export function LeftHeadlineAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 38 38"
      fill="none"
      className={`h-7 w-7 text-purple-600/80 ${className}`}
    >
      <path
        d="M11 26 C12 18 15 12 19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M18 28 C21 22 25 18 31 15"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M6 17 C9 15 12 13 14 10"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BuiltToScaleScribble({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-start ${className}`}
    >
      <p
        style={{ fontFamily: "var(--font-scribble), cursive" }}
        className="ml-2 rotate-[14deg] text-center text-xl font-semibold leading-[0.95] text-[#14121D] sm:text-2xl"
      >
        Tailored
        <br />
        for you
      </p>
      <svg
        viewBox="0 0 88 64"
        fill="none"
        className="-mt-1 h-12 w-16 text-[#14121D]"
      >
        <path
          d="M10 6 C36 8 58 24 56 52"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
        />
        <path
          d="M46 43 L56 54 L66 43"
          stroke="currentColor"
          strokeWidth="1.85"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
