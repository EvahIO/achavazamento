"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { services, site } from "@/lib/site-config";

export function QuoteForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(services[0].title);
  const [details, setDetails] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = encodeURIComponent(
      `Olá! Vim pelo site achavazamento.com.\n\n` +
        `*Nome:* ${name}\n` +
        `*Telefone:* ${phone}\n` +
        `*Serviço:* ${service}\n` +
        `*Detalhes:* ${details}`,
    );
    window.open(
      `https://wa.me/${site.whatsappPrimary}?text=${text}`,
      "_blank",
      "noopener",
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative grid gap-4 rounded-3xl border border-ink-900/5 bg-white p-7 shadow-xl shadow-brand-900/5 md:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Seu nome">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 w-full rounded-xl border border-ink-900/10 bg-white px-4 text-sm font-medium text-ink-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            placeholder="Ex: João Silva"
          />
        </Field>
        <Field label="WhatsApp">
          <input
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            className="h-12 w-full rounded-xl border border-ink-900/10 bg-white px-4 text-sm font-medium text-ink-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
            placeholder="(45) 9 0000-0000"
          />
        </Field>
      </div>
      <Field label="Tipo de serviço">
        <select
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="h-12 w-full rounded-xl border border-ink-900/10 bg-white px-4 text-sm font-medium text-ink-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
        >
          {services.map((s) => (
            <option key={s.title} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Descreva o problema">
        <textarea
          required
          rows={4}
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="w-full resize-none rounded-xl border border-ink-900/10 bg-white p-4 text-sm font-medium text-ink-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
          placeholder="Ex: A conta de água triplicou no último mês e tenho uma mancha úmida na parede do banheiro…"
        />
      </Field>
      <button
        type="submit"
        className="group inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-brand-500 to-brand-700 px-6 text-base font-bold text-white shadow-lg shadow-brand-500/30 transition hover:-translate-y-0.5"
      >
        <Send className="h-5 w-5" />
        Enviar para o WhatsApp
        <span className="ml-1 transition group-hover:translate-x-0.5">→</span>
      </button>
      <p className="text-center text-xs text-ink-500">
        Ao enviar, você é redirecionado para o WhatsApp já com a mensagem pronta. Resposta em minutos.
      </p>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-500">
        {label}
      </span>
      {children}
    </label>
  );
}
