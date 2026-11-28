type LogoMarkProps = {
  className?: string;
  variant?: "light" | "dark";
};

/**
 * Abstract monogram: two angled strokes forming an "M" peak that doubles as
 * a circuit trace, with a cyan node marking the connection point. Works as a
 * standalone app icon / favicon source as well as alongside the wordmark.
 */
export function LogoMark({ className, variant = "dark" }: LogoMarkProps) {
  const panel = variant === "dark" ? "#101C35" : "#FFFFFF";
  const stroke = variant === "dark" ? "#F8FAFC" : "#101C35";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="MKARR TECH"
    >
      <rect width="48" height="48" rx="12" fill={panel} />
      <path
        d="M10 33V16.5C10 16.2239 10.2239 16 10.5 16H13.2C13.3657 16 13.5214 16.0804 13.6172 16.2156L23.5 30.1C23.7449 30.4464 24.2551 30.4464 24.5 30.1L34.3828 16.2156C34.4786 16.0804 34.6343 16 34.8 16H37.5C37.7761 16 38 16.2239 38 16.5V33"
        stroke={stroke}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 33V23.8L23.4 30.5"
        stroke="#06B6D4"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M31 33V23.8L24.6 30.5"
        stroke="#06B6D4"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="30.3" r="2.4" fill="#06B6D4" />
    </svg>
  );
}
