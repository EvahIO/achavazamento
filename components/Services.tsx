import Image from "next/image";
import {
  Container,
  Droplets,
  Flame,
  Hammer,
  type LucideIcon,
  Search,
  Settings,
  Shield,
  Sparkles,
  Wrench,
} from "lucide-react";
import { services, site, type ServiceIcon } from "@/lib/site-config";

const iconMap: Record<ServiceIcon, LucideIcon> = {
  search: Search,
  wrench: Wrench,
  settings: Settings,
  droplets: Droplets,
  flame: Flame,
  container: Container,
  shield: Shield,
  hammer: Hammer,
};

export function Services() {
  return (
    <section id="servicos" className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="O que fazemos"
          title={
            <>
              Soluções completas, do diagnóstico à{" "}
              <span className="text-brand-600">entrega do reparo</span>.
            </>
          }
          subtitle="Tudo o que envolve hidráulica residencial e comercial, com equipamento profissional e mão de obra qualificada."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <article
                key={service.title}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-900/15 ${
                  service.highlight
                    ? "border-brand-200 shadow-lg shadow-brand-500/10 ring-1 ring-brand-200"
                    : "border-ink-900/5 shadow-md"
                }`}
              >
                {/* Image hero */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
                    quality={90}
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 via-ink-900/10 to-transparent" />

                  {service.highlight && (
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg shadow-brand-500/40 ring-1 ring-white/30">
                      <Sparkles className="h-3 w-3" />
                      Carro-chefe
                    </span>
                  )}

                  <div
                    className={`absolute -bottom-6 left-6 grid h-14 w-14 place-items-center rounded-2xl shadow-xl ring-4 ring-white ${
                      service.highlight
                        ? "bg-gradient-to-br from-brand-500 to-brand-700 text-white"
                        : "bg-white text-brand-600"
                    }`}
                  >
                    <Icon className="h-6 w-6" strokeWidth={2.25} />
                  </div>
                </div>

                {/* Card body */}
                <div className="relative flex flex-1 flex-col p-7 pt-10">
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-gradient-to-t from-brand-500/10 via-brand-300/10 to-transparent transition-all duration-500 group-hover:h-full"
                  />
                  <h3 className="relative text-lg font-bold text-ink-900">
                    {service.title}
                  </h3>
                  <p className="relative mt-2 flex-1 text-sm leading-relaxed text-ink-500">
                    {service.description}
                  </p>
                  <a
                    href={site.whatsappLink}
                    target="_blank"
                    rel="noopener"
                    className="relative mt-5 inline-flex items-center gap-1 text-sm font-bold text-brand-600 transition group-hover:gap-2 group-hover:text-brand-700"
                  >
                    Pedir orçamento <span>→</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-900 md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-ink-500 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
