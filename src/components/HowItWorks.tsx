"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    nr: "01",
    title: "Wybierasz apartament",
    desc: "Rezerwacja 3 000 zł. Umowa deweloperska w ciągu 10 dni. Płatność w transzach od 10%. Harmonogram powiązany z postępem budowy.",
  },
  {
    nr: "02",
    title: "Wykończenie pod klucz",
    desc: "Gotowy lokal od dnia odbioru. Standard operatorski: trwałe materiały, spójna stylistyka, kompletne wyposażenie. Możliwość odbioru zdalnego.",
  },
  {
    nr: "03",
    title: "Operator przejmuje najem",
    desc: "BLU Apartments uruchamia sprzedaż na 20+ platformach rezerwacyjnych. Obsługa gości, sprzątanie, serwis, dynamiczne ceny. Umowa na 10 lat.",
  },
  {
    nr: "04",
    title: "Regularne wypłaty na konto",
    desc: "80% przychodów netto co miesiąc. Panel właściciela z bieżącymi rezerwacjami i prognozowanym zyskiem. Rozliczenie do 20. dnia miesiąca.",
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const items = sectionRef.current?.querySelectorAll(".step-item");
      if (items) {
        gsap.fromTo(
          items,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            stagger: 0.2,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 px-6 bg-brand-cream"
      aria-labelledby="jak-to-dziala-title"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-brand-sea text-xs font-medium tracking-[0.3em] uppercase mb-3">
            Proces inwestycji
          </p>
          <h2
            id="jak-to-dziala-title"
            className="font-display text-4xl md:text-5xl font-semibold text-brand-dark"
          >
            Od podpisania umowy
            <br />
            do pierwszego przelewu
          </h2>
        </div>

        <div className="relative">
          <div
            className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-0.5 bg-brand-sea/20 md:-translate-x-px"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <div
                key={step.nr}
                className={`step-item relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                <div className="relative z-10 flex-shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full bg-brand-sea flex items-center justify-center shadow-md">
                  <span className="text-white font-display font-bold text-sm">
                    {step.nr}
                  </span>
                </div>
                <div
                  className={`flex-1 md:w-5/12 ${
                    i % 2 === 0
                      ? "md:pr-16 md:text-right ml-4 md:ml-0"
                      : "md:pl-16 md:ml-auto ml-4 md:ml-0"
                  }`}
                >
                  <h3 className="font-semibold text-brand-dark text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Premia startowa */}
        <div className="mt-16 bg-brand-sea/10 border border-brand-sea/30 rounded-2xl p-8 text-center">
          <p className="text-brand-sea font-semibold text-sm uppercase tracking-wider mb-2">
            Premia Startowa
          </p>
          <p className="font-display text-3xl font-semibold text-brand-dark mb-3">
            −10% rabatu dla pierwszych 8 umów
          </p>
          <p className="text-gray-500 text-sm mb-6">
            Warunek: rezerwacja 3 000 zł + umowa deweloperska w ciągu 10 dni.
          </p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-brand-sea text-white font-medium px-8 py-4 rounded-full hover:bg-brand-deep transition-colors"
          >
            Skorzystaj z premii
          </a>
        </div>
      </div>
    </section>
  );
}
