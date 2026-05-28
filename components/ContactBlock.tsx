import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { SectionHeader } from "./Services";
import { site } from "@/lib/site-config";

export function ContactBlock() {
  return (
    <section id="contato" className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Fale com a gente"
          title={
            <>
              Pronto pra resolver?{" "}
              <span className="text-brand-600">Chama no WhatsApp.</span>
            </>
          }
          subtitle="Atendemos rápido, com resposta em minutos. Sem formulário, sem espera."
        />

        {/* Big WhatsApp CTA */}
        <div className="mt-12 flex justify-center">
          <a
            href={site.whatsappLink}
            target="_blank"
            rel="noopener"
            className="group relative inline-flex items-center gap-4 rounded-3xl bg-gradient-to-r from-emerald-500 to-emerald-600 px-8 py-5 text-white shadow-2xl shadow-emerald-500/40 transition hover:-translate-y-1 hover:shadow-emerald-500/50 md:px-10 md:py-6"
          >
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/20 ring-1 ring-white/40 backdrop-blur md:h-16 md:w-16">
              <FaWhatsapp className="h-8 w-8 md:h-9 md:w-9" />
            </span>
            <span className="flex flex-col items-start">
              <span className="text-xs font-bold uppercase tracking-wider text-white/85">
                WhatsApp · resposta em minutos
              </span>
              <span className="text-xl font-extrabold leading-tight md:text-2xl">
                Falar com técnico agora
              </span>
              <span className="mt-0.5 text-sm font-semibold text-white/90">
                {site.whatsappPrimaryDisplay}
              </span>
            </span>
          </a>
        </div>

        {/* Contact cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <ContactCard
            icon={Phone}
            title="WhatsApp 2"
            detail={site.whatsappSecondaryDisplay}
            href={`tel:+${site.whatsappSecondary}`}
          />
          <ContactCard
            icon={Mail}
            title="E-mail"
            detail={site.email}
            href={`mailto:${site.email}`}
          />
          <ContactCard
            icon={MapPin}
            title="Atendimento"
            detail={`${site.city} - ${site.state} e região`}
          />
          <ContactCard
            icon={Clock}
            title="Horário"
            detail="Seg a Sáb · 8h às 19h · Emergências 24h"
          />
        </div>
      </div>
    </section>
  );
}

function ContactCard({
  icon: Icon,
  title,
  detail,
  href,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  detail: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex h-full items-center gap-3 rounded-2xl border border-ink-900/5 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
        <Icon className="h-5 w-5" strokeWidth={2.25} />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-wider text-ink-500">
          {title}
        </p>
        <p className="mt-0.5 truncate text-sm font-bold text-ink-900">
          {detail}
        </p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener">
      {inner}
    </a>
  ) : (
    inner
  );
}
