import Image from "next/image";
import { Percent, ReceiptText, ShieldCheck, Wallet } from "lucide-react";
import { SectionHeader } from "./Services";

const brands = [
  { src: "/brands/pix.svg", name: "Pix", w: 96 },
  { src: "/brands/visa.svg", name: "Visa", w: 84 },
  { src: "/brands/mastercard.svg", name: "Mastercard", w: 68 },
  { src: "/brands/amex.svg", name: "American Express", w: 64 },
  { src: "/brands/elo.svg", name: "Elo", w: 70 },
  { src: "/brands/hipercard.svg", name: "Hipercard", w: 96 },
  { src: "/brands/diners.svg", name: "Diners Club", w: 72 },
  { src: "/brands/maestro.svg", name: "Maestro", w: 70 },
];

const perks = [
  { icon: Percent, text: "5% de desconto no Pix ou dinheiro" },
  { icon: Wallet, text: "Crédito em até 6x sem juros" },
  { icon: ReceiptText, text: "Recibo digital pelo WhatsApp" },
  { icon: ShieldCheck, text: "Só paga depois do serviço pronto" },
];

export function Payment() {
  return (
    <section
      id="pagamento"
      className="relative overflow-hidden px-5 py-16 md:px-8 md:py-20"
    >
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand-50/60 to-transparent"
        aria-hidden
      />
      <div
        className="absolute -top-32 left-1/2 -z-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
        aria-hidden
      />

      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Formas de pagamento"
          title={
            <>
              Pague do jeito que for{" "}
              <span className="text-brand-600">mais cômodo</span> pra você.
            </>
          }
          subtitle="Pix com desconto, todas as bandeiras de cartão, dinheiro e parcelamento sem juros. Sem complicação, sem custos escondidos."
        />

        {/* Hero photo */}
        <div className="relative mx-auto mt-14 max-w-sm md:max-w-md">
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-brand-300/40 via-brand-200/40 to-brand-500/30 blur-2xl" />
          <div
            className="relative aspect-[4/3] overflow-hidden shadow-2xl shadow-brand-900/20 ring-1 ring-white/60"
            style={{
              borderRadius: "62% 38% 53% 47% / 55% 50% 50% 45%",
            }}
          >
            <Image
              src="/services/pagamento.jpg.png"
              alt="Cliente pagando com cartão na maquininha"
              fill
              quality={92}
              sizes="(min-width: 768px) 28rem, 22rem"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-900/20 via-transparent to-transparent" />
          </div>
        </div>

        {/* Brands floating grid */}
        <div className="mx-auto mt-16 flex max-w-3xl flex-wrap items-center justify-center gap-x-10 gap-y-8 sm:gap-x-14">
          {brands.map((b) => (
            <Image
              key={b.name}
              src={b.src}
              alt={b.name}
              title={b.name}
              width={b.w}
              height={36}
              unoptimized
              className="h-9 w-auto opacity-90 transition hover:scale-110 hover:opacity-100 md:h-10"
              style={{ width: "auto" }}
            />
          ))}
        </div>

        {/* Perks inline, no boxes */}
        <ul className="mx-auto mt-14 flex max-w-4xl flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-semibold text-ink-700 md:text-base">
          {perks.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon className="h-5 w-5 text-brand-600" strokeWidth={2.25} />
              {text}
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
