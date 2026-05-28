"use client";

import { useEffect, useRef, useState } from "react";
import {
  Award,
  ChevronDown,
  Clock,
  MapPin,
  Users,
  type LucideIcon,
} from "lucide-react";
import { coverage } from "@/lib/site-config";

type Stat = {
  value: string;
  label: string;
  icon: LucideIcon;
  expandable?: boolean;
};

const stats: Stat[] = [
  { value: "+20", label: "anos de experiência", icon: Award },
  { value: "2.500+", label: "vazamentos localizados", icon: Users },
  { value: "24h", label: "atendimento de emergência", icon: Clock },
  {
    value: `${coverage.length}+`,
    label: "cidades atendidas",
    icon: MapPin,
    expandable: true,
  },
];

export function TrustStrip() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section className="relative -mt-2 px-5 md:px-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-visible rounded-3xl bg-ink-900/5 shadow-xl shadow-ink-900/5 md:grid-cols-4">
        {stats.map(({ value, label, icon: Icon, expandable }) => {
          if (expandable) {
            return (
              <div
                key={label}
                ref={wrapRef}
                className="relative bg-white/95"
              >
                <button
                  type="button"
                  onClick={() => setOpen((o) => !o)}
                  aria-expanded={open}
                  aria-controls="coverage-dropdown"
                  className="group flex w-full items-center gap-4 p-5 text-left backdrop-blur transition hover:bg-white md:p-6"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/30 transition group-hover:scale-105">
                    <Icon className="h-5 w-5" strokeWidth={2.5} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-2xl font-extrabold leading-none text-ink-900 md:text-3xl">
                      {value}
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-brand-700 md:text-sm">
                      {label}
                      <span
                        className={`grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-brand-700 transition-transform duration-300 ${
                          open ? "rotate-180 bg-brand-600 text-white" : ""
                        }`}
                      >
                        <ChevronDown className="h-3 w-3" strokeWidth={3} />
                      </span>
                    </p>
                  </div>
                </button>

                <div
                  id="coverage-dropdown"
                  role="region"
                  aria-label="Cidades atendidas"
                  className={`absolute left-0 right-0 top-full z-30 mt-3 origin-top transition-all duration-300 ease-out md:left-auto md:right-0 md:w-72 ${
                    open
                      ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
                      : "pointer-events-none -translate-y-2 scale-95 opacity-0"
                  }`}
                >
                  <div className="relative rounded-2xl border border-ink-900/5 bg-white p-4 shadow-2xl shadow-brand-900/20 ring-1 ring-white">
                    <span
                      aria-hidden
                      className="absolute -top-1.5 right-8 h-3 w-3 rotate-45 border-l border-t border-ink-900/5 bg-white"
                    />
                    <p className="px-1 pb-2 text-[11px] font-bold uppercase tracking-wider text-ink-500">
                      Onde atendemos
                    </p>
                    <ul className="grid grid-cols-1 gap-1">
                      {coverage.map((city) => (
                        <li
                          key={city}
                          className="flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold text-ink-700 transition hover:bg-brand-50"
                        >
                          <span className="grid h-2 w-2 place-items-center rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
                          {city}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 border-t border-ink-900/5 px-1 pt-3 text-[11px] text-ink-500">
                      Sua cidade não está aqui?{" "}
                      <a
                        href="#contato"
                        className="font-bold text-brand-600 hover:text-brand-700"
                      >
                        Pergunte pra gente.
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div
              key={label}
              className="group flex items-center gap-4 bg-white/95 p-5 backdrop-blur transition hover:bg-white md:p-6"
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/30 transition group-hover:scale-105">
                <Icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <div className="min-w-0">
                <p className="text-2xl font-extrabold leading-none text-ink-900 md:text-3xl">
                  {value}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-500 md:text-sm">
                  {label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
