type LogoProps = {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg" | "xl";
  showTagline?: boolean;
  className?: string;
};

const SIZE: Record<NonNullable<LogoProps["size"]>, { word: string; tag: string; ball: number }> = {
  sm: { word: "text-[1.75rem]", tag: "text-[7px] tracking-[0.28em]", ball: 16 },
  md: { word: "text-[2.4rem]", tag: "text-[8px] tracking-[0.34em]", ball: 22 },
  lg: { word: "text-[3.6rem]", tag: "text-[10px] tracking-[0.36em]", ball: 32 },
  xl: { word: "text-[5.2rem]", tag: "text-[12px] tracking-[0.4em]", ball: 46 },
};

export default function Logo({
  variant = "dark",
  size = "md",
  showTagline = true,
  className = "",
}: LogoProps) {
  const dims = SIZE[size];
  const wordColor = variant === "dark" ? "text-charcoal" : "text-cream";
  const tagColor = variant === "dark" ? "text-charcoal/70" : "text-cream/70";

  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span className="inline-flex items-end">
        <span
          className={`font-script ${dims.word} ${wordColor} -mb-1`}
          style={{
            textShadow:
              variant === "dark" ? "2px 2px 0 #c95a2e" : "2px 2px 0 rgba(201,90,46,0.85)",
            lineHeight: 1,
          }}
        >
          Fancave
        </span>
        <svg
          width={dims.ball}
          height={dims.ball * 0.66}
          viewBox="0 0 46 30"
          className="-ml-1 mb-1 shrink-0"
          aria-hidden="true"
        >
          <ellipse
            cx="23"
            cy="15"
            rx="21"
            ry="13"
            fill="#c95a2e"
            transform="rotate(-16 23 15)"
          />
          <g stroke="#171412" strokeWidth="2.4" strokeLinecap="round">
            <line x1="18" y1="9" x2="20" y2="15" />
            <line x1="23" y1="8" x2="25" y2="14" />
            <line x1="28" y1="7" x2="30" y2="13" />
          </g>
        </svg>
      </span>
      {showTagline && (
        <span
          className={`mt-2 font-sans font-medium uppercase ${dims.tag} ${tagColor}`}
          style={{ letterSpacing: "0.3em" }}
        >
          Sports Framing &amp; Memorabilia
        </span>
      )}
    </span>
  );
}
