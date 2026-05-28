import Image from "next/image";
import {
  BadgeCheck,
  HeartHandshake,
  Layers,
  Lock,
  type LucideIcon,
  Sparkles,
  Wallet,
} from "lucide-react";
import { SectionHeader } from "./Services";

type Reason = {
  icon: LucideIcon;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  position?: string;
};

const reasons: Reason[] = [
  {
    icon: BadgeCheck,
    title: "Diagnóstico de verdade",
    text: "Trabalhamos com geofone, gás traçador e termografia. Nada de chute, nada de quebradeira por achismo.",
    image: "https://images.unsplash.com/photo-1676210134188-4c05dd172f89?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Profissional inspecionando tubulação embutida",
  },
  {
    icon: Wallet,
    title: "Orçamento honesto",
    text: "Você só paga depois de aprovar. Sem custos escondidos, sem cobrar a mais por urgência ou final de semana.",
    image: "https://images.unsplash.com/photo-1638262052640-82e94d64664a?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Aperto de mão fechando acordo sobre a mesa",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento humano",
    text: "Conversamos como gente, explicamos o problema, mostramos as opções e respeitamos o seu tempo.",
    image: "https://images.unsplash.com/photo-1672380135241-c024f7fbfa13?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Profissionais cumprimentando cliente",
  },
  {
    icon: Lock,
    title: "Garantia escrita",
    text: "Todo serviço sai com prazo de garantia combinado. Se voltar, voltamos sem cobrar de novo.",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Pessoa assinando contrato de garantia",
  },
  {
    icon: Layers,
    title: "20+ anos de experiência",
    text: "Mais de duas décadas resolvendo o que outros não conseguem. Casos difíceis são a nossa especialidade.",
    image: "https://images.unsplash.com/photo-1731694411560-050e5b91e943?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Coleção de ferramentas de encanador",
  },
  {
    icon: Sparkles,
    title: "Sua casa intacta",
    text: "Saímos sem deixar bagunça, e na maioria dos casos sem que você precise quebrar piso ou parede.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Banheiro moderno limpo e intacto",
  },
];

export function WhyUs() {
  return (
    <section className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Por que escolher"
          title={
            <>
              Tem encanador no Google.{" "}
              <span className="text-brand-600">Tem profissional que resolve.</span>
            </>
          }
          subtitle="Olha por que tantas famílias e empresas em Foz preferem o Acha Vazamento."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title, text, image, imageAlt }) => (
            <article
              key={title}
              className="group relative isolate h-72 overflow-hidden rounded-3xl shadow-xl shadow-brand-900/20 ring-1 ring-white/10 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-900/30 md:h-80"
            >
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                className="-z-10 object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900 via-ink-900/85 to-brand-900/40" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-900/30 via-transparent to-brand-400/15 mix-blend-overlay" />

              <div className="flex h-full flex-col justify-between p-7 text-white">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-brand-200 ring-1 ring-white/20 backdrop-blur">
                  <Icon className="h-6 w-6" strokeWidth={2.25} />
                </div>
                <div>
                  <h3 className="text-xl font-bold leading-tight text-white">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
