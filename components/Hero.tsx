import Image from "next/image";
import { CheckCircle2, Phone, ShieldCheck, Star, Timer } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/lib/site-config";
import { Bubbles } from "./Bubbles";

export function Hero() {
  return (
    <section id="topo" className="relative isolate overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 -z-20 grid-pattern" aria-hidden />
      <div className="absolute -top-32 right-[-10%] -z-20 h-[28rem] w-[28rem] rounded-full bg-brand-300/40 blur-3xl" aria-hidden />
      <div className="absolute top-40 left-[-8%] -z-20 h-[24rem] w-[24rem] rounded-full bg-brand-200/40 blur-3xl" aria-hidden />
      <Bubbles className="-z-10" />

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-14 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-20">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Atendendo agora em {site.city}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight text-ink-900 md:text-5xl lg:text-6xl">
            Achamos o vazamento{" "}
            <span className="shimmer-text">sem quebrar</span> sua casa inteira.
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-500 md:text-xl">
            Há mais de <strong className="text-ink-900">{site.yearsExperience} anos</strong> localizando vazamentos com precisão em Foz do Iguaçu — geofone, gás traçador e tecnologia que evita quebradeira na sua parede e no seu bolso.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener"
              className="animate-glow-pulse group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-7 text-base font-bold text-white transition hover:-translate-y-0.5"
            >
              <FaWhatsapp className="h-5 w-5" />
              Falar com técnico agora
              <span className="ml-1 transition group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href={`tel:+${site.whatsappPrimary}`}
              className="inline-flex h-14 items-center justify-center gap-2 rounded-2xl border-2 border-ink-900/10 bg-white/70 px-7 text-base font-bold text-ink-900 backdrop-blur transition hover:border-brand-300 hover:text-brand-700"
            >
              <Phone className="h-5 w-5" />
              {site.whatsappPrimaryDisplay}
            </a>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 text-sm font-medium text-ink-700 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Garantia em todo serviço" },
              { icon: Timer, label: "Atendimento rápido" },
              { icon: CheckCircle2, label: "Sem quebradeira" },
            ].map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-emerald-500" strokeWidth={2.5} />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
      {/* Decorative gradient frame */}
      <div className="absolute -inset-2 rounded-[3rem] bg-gradient-to-br from-brand-400/40 via-brand-200/40 to-brand-600/40 blur-2xl" aria-hidden />

      {/* Photo */}
      <div className="relative h-full w-full overflow-hidden rounded-[2.5rem] shadow-2xl shadow-brand-900/30 ring-1 ring-white/40">
        <Image
          src="https://images.unsplash.com/photo-1676210134190-3f2c0d5cf58d?auto=format&fit=crop&w=1600&q=90"
          alt="Encanador profissional realizando reparo hidráulico"
          fill
          priority
          quality={92}
          sizes="(min-width: 1280px) 620px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/45 via-transparent to-transparent" />
      </div>

      {/* Review card (static, real person) */}
      <div className="absolute -right-3 bottom-[8%] w-[70%] rounded-3xl bg-white/95 p-4 shadow-2xl shadow-brand-900/20 ring-1 ring-ink-900/5 backdrop-blur md:p-5">
        <div className="flex items-center gap-3">
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-white shadow-md">
            <Image
              src="/reviews/Thiago-Henrique.png"
              alt="Thiago Henrique"
              fill
              sizes="44px"
              className="object-cover"
              unoptimized
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-ink-900">
              Thiago Henrique
            </p>
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5"
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
              <span className="ml-1 text-[10px] font-bold text-ink-900">5,0</span>
            </div>
          </div>
        </div>
        <p className="mt-3 text-sm font-medium leading-snug text-ink-700">
          “Acharam o vazamento fazendo pouco estrago. Serviço muito bom, recomendo!”
        </p>
      </div>

      {/* Years badge */}
      <div className="absolute -left-3 bottom-[34%] flex items-center gap-3 rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-xl ring-1 ring-white/10">
        <span className="text-3xl font-black leading-none text-brand-300 [filter:drop-shadow(0_0_12px_rgba(126,199,249,0.6))]">
          +{site.yearsExperience}
        </span>
        <span className="text-xs font-semibold leading-tight">
          ANOS DE
          <br /> EXPERIÊNCIA
        </span>
      </div>
    </div>
  );
}
