import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#topo"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="Acha Vazamento — Foz do Iguaçu"
    >
      <span className="relative inline-block transition-transform group-hover:scale-105">
        <Image
          src="/services/Logo.png"
          alt="Acha Vazamento"
          width={220}
          height={70}
          priority
          className="h-11 w-auto md:h-12"
          style={{ width: "auto" }}
        />
      </span>
      <span className="hidden flex-col leading-tight border-l border-ink-900/10 pl-2.5 lg:flex">
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-500">
          Foz do Iguaçu
        </span>
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink-300">
          PR · +20 anos
        </span>
      </span>
    </a>
  );
}
