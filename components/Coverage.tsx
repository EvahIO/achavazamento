import { MapPin } from "lucide-react";
import { coverage, site } from "@/lib/site-config";
import { Bubbles } from "./Bubbles";

export function Coverage() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-ink-900 px-5 py-14 text-white md:px-8 md:py-18">
      <div className="absolute inset-0 -z-10 opacity-30" aria-hidden>
        <div className="absolute -top-32 left-[-8%] h-[28rem] w-[28rem] rounded-full bg-brand-400 blur-3xl" />
        <div className="absolute -bottom-40 right-[-8%] h-[28rem] w-[28rem] rounded-full bg-brand-400 blur-3xl" />
      </div>
      <Bubbles variant="white" className="opacity-60" />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white/90 backdrop-blur">
              <MapPin className="h-3.5 w-3.5" />
              Atendemos em
            </span>
            <h2 className="mt-5 text-3xl font-extrabold tracking-tight md:text-5xl">
              {site.city} e toda a região da{" "}
              <span className="glow-text-light">Tríplice Fronteira</span>.
            </h2>
            <p className="mt-4 max-w-md text-base text-white/75 md:text-lg">
              Atendemos rapidamente em todos os bairros de {site.city} e nas cidades vizinhas. Não está aqui na lista? Pergunte que damos um jeito.
            </p>
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener"
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-2xl bg-white px-6 font-extrabold text-brand-700 shadow-lg shadow-brand-900/30 transition hover:-translate-y-0.5 hover:bg-brand-50"
            >
              Consultar minha região →
            </a>
          </div>
          <ul className="grid grid-cols-2 gap-2.5 text-sm font-semibold">
            {coverage.map((city) => (
              <li
                key={city}
                className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-3 backdrop-blur ring-1 ring-white/10 transition hover:bg-white/15"
              >
                <span className="grid h-2 w-2 place-items-center rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                {city}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
