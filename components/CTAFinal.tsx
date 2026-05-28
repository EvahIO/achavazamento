import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/lib/site-config";
import { Bubbles } from "./Bubbles";

export function CTAFinal() {
  return (
    <section className="relative px-5 py-12 md:px-8 md:py-16">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-brand-800 to-ink-900 p-10 text-white shadow-2xl shadow-brand-900/40 md:p-16">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-brand-300/30 blur-3xl" aria-hidden />
        <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-400/40 blur-3xl" aria-hidden />
        <Bubbles variant="white" className="opacity-50" />

        <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              Vazamento não espera.
              <br />
              <span className="text-white/85">A gente também não.</span>
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85 md:text-lg">
              Mande uma mensagem agora — descrevemos o serviço, passamos o orçamento e marcamos a visita.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-white px-6 text-base font-extrabold text-brand-700 shadow-2xl shadow-black/20 ring-4 ring-white/40 transition hover:-translate-y-0.5 hover:ring-white/60"
            >
              <FaWhatsapp className="h-5 w-5" />
              Falar no WhatsApp
              <span className="ml-1 transition group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={`tel:+${site.whatsappPrimary}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-6 text-base font-bold text-white backdrop-blur transition hover:bg-white/15"
            >
              <Phone className="h-5 w-5" />
              {site.whatsappPrimaryDisplay}
            </a>
            <a
              href={`tel:+${site.whatsappSecondary}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-6 text-base font-bold text-white backdrop-blur transition hover:bg-white/15"
            >
              <Phone className="h-5 w-5" />
              {site.whatsappSecondaryDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
