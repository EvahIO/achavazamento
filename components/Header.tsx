"use client";

import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { Logo } from "./Logo";
import { site } from "@/lib/site-config";

const nav = [
  { href: "#servicos", label: "Serviços" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#depoimentos", label: "Depoimentos" },
  { href: "#pagamento", label: "Pagamento" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 shadow-sm backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 md:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-4 py-2 text-sm font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={`tel:+${site.whatsappPrimary}`}
            className="hidden h-11 items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 px-4 text-sm font-semibold text-ink-700 transition hover:border-brand-300 hover:text-brand-700 md:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {site.whatsappPrimaryDisplay}
          </a>
          <a
            href={site.whatsappLink}
            target="_blank"
            rel="noopener"
            className="group inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition hover:shadow-xl hover:shadow-brand-500/40 hover:brightness-105"
          >
            <FaWhatsapp className="h-4 w-4" />
            WhatsApp
          </a>
          <button
            aria-label="Abrir menu"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full border border-ink-900/10 bg-white/70 text-ink-700 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-ink-900/40 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)}>
          <div
            className="absolute right-0 top-0 flex h-full w-[82%] max-w-sm flex-col gap-1 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between">
              <Logo />
              <button
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-ink-900/5"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-ink-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {item.label}
              </a>
            ))}
            <a
              href={site.whatsappLink}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-5 font-bold text-white shadow-lg shadow-brand-500/30"
            >
              <FaWhatsapp className="h-5 w-5" />
              Falar no WhatsApp agora
            </a>
            <a
              href={`tel:+${site.whatsappPrimary}`}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl border border-ink-900/10 px-5 font-semibold text-ink-700"
            >
              <Phone className="h-5 w-5" />
              {site.whatsappPrimaryDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
