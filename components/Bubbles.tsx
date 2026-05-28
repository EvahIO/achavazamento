type Bubble = { left: string; size: number; duration: number; delay: number; opacity: number };

const bubbles: Bubble[] = [
  { left: "6%", size: 14, duration: 14, delay: 0, opacity: 0.55 },
  { left: "14%", size: 8, duration: 11, delay: 3, opacity: 0.4 },
  { left: "22%", size: 22, duration: 18, delay: 1.5, opacity: 0.45 },
  { left: "32%", size: 10, duration: 12, delay: 5, opacity: 0.5 },
  { left: "44%", size: 18, duration: 16, delay: 2, opacity: 0.4 },
  { left: "54%", size: 12, duration: 13, delay: 6, opacity: 0.5 },
  { left: "66%", size: 26, duration: 20, delay: 0.5, opacity: 0.35 },
  { left: "76%", size: 9, duration: 11, delay: 4, opacity: 0.6 },
  { left: "84%", size: 16, duration: 15, delay: 2.5, opacity: 0.45 },
  { left: "92%", size: 11, duration: 12, delay: 7, opacity: 0.5 },
];

export function Bubbles({
  className = "",
  variant = "brand",
}: {
  className?: string;
  variant?: "brand" | "white";
}) {
  const bg =
    variant === "white"
      ? "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(255,255,255,0.15) 60%, transparent 70%)"
      : "radial-gradient(circle at 30% 30%, rgba(190,225,250,0.95), rgba(62,170,243,0.4) 55%, transparent 70%)";
  const ring = variant === "white" ? "rgba(255,255,255,0.4)" : "rgba(126,199,249,0.6)";

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="animate-bubble absolute bottom-[-60px] rounded-full"
          style={{
            left: b.left,
            width: b.size,
            height: b.size,
            opacity: b.opacity,
            background: bg,
            boxShadow: `inset 0 0 6px ${ring}`,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
