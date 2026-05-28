import { Droplet } from "lucide-react";
import { services } from "@/lib/site-config";

export function Marquee() {
  const items = [...services, ...services];
  return (
    <div
      aria-hidden
      className="relative overflow-hidden border-y border-brand-900/10 bg-gradient-to-r from-brand-900 via-brand-700 to-brand-900 py-4 text-white"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-brand-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-brand-900 to-transparent" />

      <div className="marquee-track flex gap-12">
        {items.map((s, i) => (
          <div key={`${s.title}-${i}`} className="flex shrink-0 items-center gap-3">
            <Droplet
              className="h-4 w-4 text-brand-200"
              fill="currentColor"
              strokeWidth={0}
            />
            <span className="text-sm font-bold uppercase tracking-[0.18em] text-white/90">
              {s.title}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
