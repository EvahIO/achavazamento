"use client";

import { useState } from "react";
import Image from "next/image";
import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { FcGoogle } from "react-icons/fc";
import { SectionHeader } from "./Services";
import {
  googleReviewLink,
  testimonials,
  type Testimonial,
} from "@/lib/site-config";

export function Testimonials() {
  const [active, setActive] = useState(0);
  const count = testimonials.length;

  const prev = () => setActive((i) => (i === 0 ? count - 1 : i - 1));
  const next = () => setActive((i) => (i === count - 1 ? 0 : i + 1));

  return (
    <section id="depoimentos" className="relative px-5 py-16 md:px-8 md:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="O que falam de nós"
          title={
            <>
              Avaliações reais{" "}
              <span className="text-brand-600">do Google</span>.
            </>
          }
          subtitle="Histórias de quem já chamou o Acha Vazamento em Foz do Iguaçu e região."
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-4 md:grid-cols-[auto_1fr_auto]">
          <button
            type="button"
            onClick={prev}
            aria-label="Avaliação anterior"
            className="row-start-2 hidden h-12 w-12 place-items-center rounded-full border border-ink-900/10 bg-white text-ink-700 shadow-md transition hover:-translate-x-0.5 hover:border-brand-300 hover:text-brand-700 md:row-start-auto md:grid"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.5} />
          </button>

          <div className="relative">
            <ReviewCard testimonial={testimonials[active]} />
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Próxima avaliação"
            className="row-start-2 hidden h-12 w-12 place-items-center rounded-full border border-ink-900/10 bg-white text-ink-700 shadow-md transition hover:translate-x-0.5 hover:border-brand-300 hover:text-brand-700 md:row-start-auto md:grid"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={2.5} />
          </button>
        </div>

        {/* Mobile arrows + dots */}
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Anterior"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-900/10 bg-white text-ink-700 shadow-sm md:hidden"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={2.5} />
          </button>
          <div className="flex items-center gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Ir para avaliação ${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  i === active
                    ? "w-8 bg-brand-600"
                    : "w-2.5 bg-ink-900/15 hover:bg-ink-900/30"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink-900/10 bg-white text-ink-700 shadow-sm md:hidden"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>

        <div className="mt-10 flex flex-col items-center gap-3">
          <div className="flex items-center gap-3 rounded-2xl border border-ink-900/5 bg-white px-5 py-3 shadow-sm">
            <FcGoogle className="h-7 w-7" />
            <div className="leading-tight">
              <p className="text-xs font-bold uppercase tracking-wider text-ink-500">
                Avaliação Google
              </p>
              <div className="flex items-center gap-1.5">
                <span className="text-lg font-extrabold text-ink-900">5,0</span>
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5" fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <a
            href={googleReviewLink}
            target="_blank"
            rel="noopener"
            className="text-sm font-bold text-brand-600 underline-offset-4 hover:underline"
          >
            Ver todas as avaliações no Google →
          </a>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="relative mx-auto max-w-2xl">
      {/* Avatar with Google badge floating */}
      <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="relative">
          {testimonial.avatar ? (
            <div className="relative h-20 w-20 overflow-hidden rounded-full shadow-xl ring-4 ring-white">
              <Image
                src={testimonial.avatar}
                alt={`Foto de ${testimonial.name}`}
                fill
                sizes="80px"
                className="object-cover"
                unoptimized
              />
            </div>
          ) : (
            <div className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-2xl font-extrabold text-white shadow-xl ring-4 ring-white">
              {testimonial.name.charAt(0)}
            </div>
          )}
          <span className="absolute -bottom-1 -right-1 grid h-9 w-9 place-items-center rounded-full bg-white shadow-md ring-2 ring-white">
            <FcGoogle className="h-6 w-6" />
          </span>
        </div>
      </div>

      <article className="rounded-3xl border border-ink-900/5 bg-white px-7 pb-8 pt-16 shadow-2xl shadow-brand-900/10 md:px-10 md:pb-10 md:pt-20">
        <div className="text-center">
          <p className="text-base font-extrabold uppercase tracking-wider text-ink-900 md:text-lg">
            {testimonial.name}
          </p>
          <p className="mt-1 text-xs font-medium text-ink-500 md:text-sm">
            {testimonial.date}
            {testimonial.location ? ` · ${testimonial.location}` : ""}
          </p>
          <div className="mt-3 flex items-center justify-center gap-1.5">
            <div className="flex items-center gap-0.5 text-amber-400">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5"
                  fill="currentColor"
                  strokeWidth={0}
                />
              ))}
            </div>
            <BadgeCheck
              className="h-5 w-5 text-brand-500"
              fill="currentColor"
              stroke="white"
              strokeWidth={2.5}
            />
          </div>
        </div>

        <blockquote className="mt-6 text-center text-base leading-relaxed text-ink-700 md:text-lg">
          “{testimonial.text}”
        </blockquote>
      </article>
    </div>
  );
}
