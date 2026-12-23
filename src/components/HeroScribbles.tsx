export function LeftHeadlineTicks({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 36 32"
      fill="none"
      className={`h-7 w-8 text-[#14121D] ${className}`}
    >
      <path
        d="M8 23 C11 16 15 10 20 5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M15 24 C18 19 22 15 28 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ElevateBrandScribble({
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
        className="ml-3 rotate-[22deg] text-center text-xl font-semibold leading-[0.95] text-[#14121D] sm:text-2xl"
      >
        Elevate
        <br />
        your brand
      </p>
      <svg
        viewBox="0 0 92 66"
        fill="none"
        className="-mt-1 h-14 w-20 text-[#14121D]"
      >
        <path
          d="M8 8 C38 8 68 20 68 54"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M57 44 L68 56 L79 44"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function CtaPointerScribble({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none flex flex-col items-start ${className}`}
    >
      <svg
        viewBox="0 0 46 30"
        fill="none"
        className="ml-7 h-6 w-10 text-[#14121D]"
      >
        <path
          d="M6 4 C10 17 22 22 39 20"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M32 14 L40 20 L33 26"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{ fontFamily: "var(--font-scribble), cursive" }}
        className="-mt-1 rotate-[24deg] text-xl font-semibold leading-none text-[#14121D] sm:text-[1.35rem]"
      >
        Free audit
      </span>
    </div>
  );
}
