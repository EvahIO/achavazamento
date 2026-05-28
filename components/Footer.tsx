import { Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Logo } from "./Logo";
import { coverage, services, site } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden bg-gradient-to-b from-ink-900 to-[#050b16] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-500/60 to-transparent" aria-hidden />
      <div className="absolute -top-32 right-[-10%] h-72 w-72 rounded-full bg-brand-500/20 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo className="text-white" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/60">
              Há mais de {site.yearsExperience} anos resolvendo vazamentos, infiltrações e desentupimentos em {site.city} e região, com diagnóstico preciso e garantia em todo serviço.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={site.whatsappLink}
                target="_blank"
                rel="noopener"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-4 text-sm font-bold text-white shadow-md shadow-brand-500/30 transition hover:brightness-110"
              >
                <FaWhatsapp className="h-4 w-4" />
                WhatsApp
              </a>
              <a
                href={`tel:+${site.whatsappPrimary}`}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/80 transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" />
                {site.whatsappPrimaryDisplay}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Serviços
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {services.slice(0, 6).map((s) => (
                <li key={s.title}>
                  <a
                    href="#servicos"
                    className="transition hover:text-white"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white/50">
              Atendimento
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-white/75">
              {coverage.map((c) => (
                <li key={c} className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-brand-300" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-2 text-sm text-white/75">
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-brand-300" />
                {site.email}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-8 text-xs text-white/50 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {site.name} • Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{" "}
            <a
              href="https://evah.io"
              target="_blank"
              rel="noopener"
              className="font-bold text-white/80 underline-offset-4 transition hover:text-white hover:underline"
            >
              Evah.io
            </a>{" "}
            • {site.city} - {site.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
