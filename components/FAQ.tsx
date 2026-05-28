"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SectionHeader } from "./Services";
import { faqs } from "@/lib/site-config";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow="Dúvidas frequentes"
          title={
            <>
              Tudo o que você quer saber{" "}
              <span className="text-brand-600">antes de chamar</span>.
            </>
          }
        />
        <div className="mt-12 space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen
                    ? "border-brand-300 shadow-lg shadow-brand-500/10"
                    : "border-ink-900/5 shadow-sm"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-6"
                >
                  <span className="text-base font-bold text-ink-900 md:text-lg">
                    {item.q}
                  </span>
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                      isOpen
                        ? "bg-brand-600 text-white"
                        : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" strokeWidth={2.5} />
                    ) : (
                      <Plus className="h-4 w-4" strokeWidth={2.5} />
                    )}
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-500 md:px-6 md:text-base">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
