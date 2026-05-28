type Variant = "light" | "dark" | "brand" | "cream";

const variants: Record<Variant, { from: string; to: string }> = {
  light: { from: "#f7fbff", to: "#ffffff" },
  dark: { from: "#0b1727", to: "#11406a" },
  brand: { from: "#0a72c0", to: "#11406a" },
  cream: { from: "#fffaf3", to: "#f7fbff" },
};

export function WaveDivider({
  variant = "light",
  flip = false,
  className = "",
}: {
  variant?: Variant;
  flip?: boolean;
  className?: string;
}) {
  const { from, to } = variants[variant];
  return (
    <div
      aria-hidden
      className={`pointer-events-none relative h-20 w-full overflow-hidden md:h-28 ${className}`}
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="wave-svg"
      >
        <defs>
          <linearGradient id={`waveGradient-${variant}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <path
          d="M0,140 C240,180 480,80 720,120 C960,160 1200,80 1440,120 L1440,200 L0,200 Z"
          fill={`url(#waveGradient-${variant})`}
          opacity="0.45"
        />
        <path
          d="M0,160 C240,200 480,120 720,150 C960,180 1200,110 1440,140 L1440,200 L0,200 Z"
          fill={`url(#waveGradient-${variant})`}
          opacity="0.7"
        />
        <path
          d="M0,180 C240,200 480,150 720,170 C960,190 1200,150 1440,170 L1440,200 L0,200 Z"
          fill={`url(#waveGradient-${variant})`}
        />
      </svg>
    </div>
  );
}
