import Image from "next/image";

const clients = [
  { src: "/services/sebrae.png.png", name: "Sebrae", w: 140 },
  { src: "/services/btr.png.png", name: "BTR", w: 120 },
  { src: "/services/sicoob.png.png", name: "Sicoob", w: 140 },
  { src: "/services/unidas.png.png", name: "Unidas", w: 130 },
];

export function Clients() {
  return (
    <section className="relative px-5 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/60 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700">
            Confiam em nós
          </span>
          <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-ink-900 md:text-3xl lg:text-4xl">
            Entre nossos clientes estão
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-500 md:text-base">
            Empresas e instituições que já contaram com o Acha Vazamento.
          </p>
        </div>

        <ul className="mt-12 flex flex-wrap items-center justify-center gap-x-12 gap-y-10 sm:gap-x-16 md:gap-x-20">
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex items-center justify-center"
              title={c.name}
            >
              <Image
                src={c.src}
                alt={`Logo ${c.name}`}
                width={c.w}
                height={56}
                unoptimized
                className="h-12 w-auto opacity-95 transition duration-300 hover:scale-110 hover:opacity-100 md:h-14"
                style={{ width: "auto" }}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
