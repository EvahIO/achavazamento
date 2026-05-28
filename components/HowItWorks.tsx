import { ArrowRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SectionHeader } from "./Services";
import { site, steps } from "@/lib/site-config";
import { Bubbles } from "./Bubbles";

export function HowItWorks() {
  return (
    <section id="como-funciona" className="relative isolate overflow-hidden">
      <WaveTransition position="top" />

      <div className="relative bg-gradient-to-b from-brand-700 via-brand-800 to-brand-700 px-5 pb-16 pt-8 text-white md:px-8 md:pb-20 md:pt-12">
        <div className="absolute inset-0 -z-10 opacity-25" aria-hidden>
          <div className="absolute -top-32 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-brand-300 blur-3xl" />
          <div className="absolute -bottom-40 left-[-8%] h-[28rem] w-[28rem] rounded-full bg-brand-300 blur-3xl" />
        </div>
        <Bubbles variant="white" className="opacity-50" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white/90 backdrop-blur">
              Como funciona
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl lg:text-5xl">
              Do primeiro WhatsApp ao{" "}
              <span className="glow-text-light">problema resolvido</span>, em 4 passos.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">
              Um processo simples, transparente e sem surpresas — você sabe exatamente o que vai acontecer.
            </p>
          </div>

          <ol className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <span
              aria-hidden
              className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-white/30 to-transparent lg:block"
            />
            {steps.map((step, i) => (
              <li
                key={step.number}
                className="group relative rounded-3xl bg-white/95 p-7 shadow-2xl shadow-ink-900/40 ring-1 ring-white/40 backdrop-blur transition hover:-translate-y-1 hover:bg-white"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-base font-black text-white shadow-lg shadow-brand-700/40">
                    {step.number}
                  </span>
                  {i < steps.length - 1 && (
                    <ArrowRight className="h-5 w-5 text-brand-300 transition group-hover:text-brand-600" />
                  )}
                </div>
                <h3 className="mt-5 text-lg font-bold text-ink-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14 flex justify-center">
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener"
              className="animate-glow-pulse group inline-flex h-14 items-center gap-2 rounded-2xl bg-gradient-to-r from-white to-brand-100 px-7 text-base font-extrabold text-brand-800 transition hover:-translate-y-0.5"
            >
              <FaWhatsapp className="h-5 w-5" />
              Começar agora pelo WhatsApp
              <span className="ml-1 transition group-hover:translate-x-0.5">→</span>
            </a>
          </div>
        </div>
      </div>

      <WaveTransition position="bottom" />
    </section>
  );
}

function WaveTransition({ position }: { position: "top" | "bottom" }) {
  const flip = position === "bottom";
  return (
    <div
      aria-hidden
      className="relative -mb-px h-24 w-full overflow-hidden md:h-36"
      style={{ transform: flip ? "scaleY(-1)" : undefined }}
    >
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="block h-full w-full"
      >
        {/* Lightest wave on top */}
        <path
          d="M0,60 C300,0 600,40 900,30 C1140,22 1320,60 1440,50 L1440,240 L0,240 Z"
          fill="#b6dffc"
          opacity="0.55"
        />
        {/* Mid blue */}
        <path
          d="M0,110 C300,50 600,90 900,80 C1140,72 1320,110 1440,100 L1440,240 L0,240 Z"
          fill="#7ec7f9"
          opacity="0.75"
        />
        {/* Brand blue */}
        <path
          d="M0,150 C300,90 600,130 900,120 C1140,112 1320,150 1440,140 L1440,240 L0,240 Z"
          fill="#178fe1"
          opacity="0.9"
        />
        {/* Solid dark blue (matches section bg) */}
        <path
          d="M0,190 C300,130 600,170 900,160 C1140,152 1320,190 1440,180 L1440,240 L0,240 Z"
          fill="#095b9c"
        />
      </svg>
    </div>
  );
}
