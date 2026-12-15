interface BrandMarkProps {
  variant?: "dark" | "light";
  compact?: boolean;
}

export function BrandMark({ variant = "dark", compact = false }: BrandMarkProps) {
  const slate = variant === "light" ? "#FFFFFF" : "#585D61";
  const belly = variant === "light" ? "#D5D7DA" : "#CECECC";
  const subtitle = variant === "light" ? "#CBD0D4" : "#61656A";
  const crimson = variant === "light" ? "#F07384" : "#A12236";

  return (
    <span className="inline-flex items-center gap-3 select-none">
      {/* Authentic Mas Nou Robin Bird Mark */}
      <svg
        width={compact ? 30 : 38}
        height={compact ? 26 : 33}
        viewBox="0 0 84 72"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Tail */}
        <path d="M18 33L4 40L9 47L21 38Z" fill={slate} />
        {/* Legs */}
        <path d="M40 52V64M47 52L50 64M32 64H56" stroke={slate} strokeWidth="3.5" strokeLinecap="round" />
        {/* Belly */}
        <path
          d="M21 35C22 50 34 57 47 56C56 55 64 46 65 30C66 20 58 14 48 16C37 18 29 28 21 35Z"
          fill={belly}
        />
        {/* Crimson breast */}
        <path
          d="M65 21C67 30 65 42 58 49C52 44 50 36 53 27C55 21 60 18 65 21Z"
          fill="#A12236"
        />
        {/* Slate back & head */}
        <path
          d="M21 35C32 28 40 16 49 12C57 9 65 13 66 22C61 19 54 20 48 25C40 31 32 37 21 35Z"
          fill={slate}
        />
        {/* Eye */}
        <circle cx="57" cy="18" r="2.7" fill="#111315" />
        <circle cx="58" cy="17.2" r="0.9" fill="#FFFFFF" />
        {/* Beak */}
        <path d="M65 18L73 20.5L65.5 22Z" fill="#111315" />
      </svg>

      <span className="flex flex-col leading-none">
        <span className={`${compact ? "text-[16px] sm:text-[19px]" : "text-[18px] sm:text-[21px]"} font-bold tracking-[0.06em]`}>
          <span style={{ color: crimson }}>MAS</span>
          <span style={{ color: slate }}>NOU</span>
        </span>
        <span
          className={`mt-1 ${compact ? "text-[7px] sm:text-[8.5px] tracking-[0.16em] sm:tracking-[0.22em]" : "text-[8px] sm:text-[9px] tracking-[0.18em] sm:tracking-[0.22em]"} font-medium uppercase`}
          style={{ color: subtitle }}
        >
          Real Estate <span style={{ color: crimson }}>&amp;</span> Residential
        </span>
      </span>
    </span>
  );
}
