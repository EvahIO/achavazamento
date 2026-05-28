import { FaWhatsapp } from "react-icons/fa6";
import { site } from "@/lib/site-config";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappLink}
      target="_blank"
      rel="noopener"
      aria-label="Falar no WhatsApp"
      className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 transition hover:scale-110"
    >
      <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-emerald-500" />
      <FaWhatsapp className="relative h-7 w-7" />
      <span className="absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink-900 px-3 py-1.5 text-xs font-bold text-white shadow-lg md:group-hover:inline-flex">
        Fale com a gente
      </span>
    </a>
  );
}
