"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "Kiedy planowane jest zakończenie budowy i start sezonu?",
    a: "Wykończenie pod klucz i przekazanie lokali operatorowi planowane jest na lato 2027. Sezon startowy — 2027 rok. Harmonogram płatności rozłożony do kwietnia 2027.",
  },
  {
    q: "Jaki jest model podziału przychodów z najmu?",
    a: "80% przychodów netto z najmu trafia do właściciela lokalu. Operator BLU Apartments pobiera 20% jako wynagrodzenie za pełną obsługę (marketing, rezerwacje, obsługa gości, sprzątanie, serwis). Rozliczenie miesięczne do 20. dnia kolejnego miesiąca.",
  },
  {
    q: "Kim jest operator i jakie ma doświadczenie?",
    a: "BLU Apartments to operator z 12-letnim doświadczeniem w zarządzaniu obiektami na zachodnim wybrzeżu (rejon Mielna i Sarbinowa). Zarządza ponad 150-200 apartamentami. Obiekty utrzymują oceny 8.8–9.2/10 na Booking.com. Operator dysponuje własnym działem Revenue Management, zespołem technicznym i concierge.",
  },
  {
    q: "Czy mogę korzystać z apartamentu na własne potrzeby?",
    a: "Tak. W ramach umowy właściciel ma 30 dni pobytu rocznie, w ustalonych terminach (z wyłączeniem sezonu specjalnego 1.07–22.08). Rezerwujesz termin u operatora i przyjeżdżasz jak do siebie.",
  },
  {
    q: "Jak wygląda harmonogram płatności?",
    a: "10% przy podpisaniu umowy, następnie transze: 30% (marzec 2026), 10% (maj 2026), 20% (czerwiec 2026), 15% (listopad 2026), 15% (luty 2027). Pierwsza transza to zaledwie 10% wartości lokalu.",
  },
  {
    q: "Co obejmuje wykończenie pod klucz?",
    a: "Podłogi, malowane ściany, meble (sofa, stół, krzesła, łóżko 160/180 cm, szafy), AGD (płyta, zmywarka, lodówka, okap), łazienka (kabina prysznicowa, WC podwieszane), TV LED, oświetlenie, zasłony, meble balkonowe oraz doposażenie (pościele, sztućce, akcesoria kuchenne). Cena: 2 530 zł/m² netto.",
  },
  {
    q: "Czy inwestycja jest dostępna w kredycie hipotecznym?",
    a: "Tak, lokale kwalifikują się do finansowania kredytem hipotecznym. Chętnie wskażemy doradców finansowych. Płatność rozłożona w transzach (od 10% na start) ułatwia finansowanie.",
  },
  {
    q: "Jaka jest Premia Startowa i kogo dotyczy?",
    a: "−10% od ceny bazowej dla pierwszych 8 umów rezerwacyjnych. Warunek: rezerwacja (3 000 zł) w ciągu 10 dni od zainteresowania i przejście do umowy deweloperskiej. Promocja nie łączy się z innymi rabatami.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-100">
      <button
        className="w-full flex items-center justify-between text-left py-5 gap-4 focus-visible:outline-none focus-visible:text-brand-sea"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="font-medium text-brand-dark pr-4">{q}</span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-brand-sea"
          aria-hidden="true"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 4v12M4 10h12" strokeLinecap="round" />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-gray-500 leading-relaxed pb-5">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const els = sectionRef.current?.querySelectorAll(".gsap-reveal");
      els?.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0, duration: 0.7, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="faq" ref={sectionRef} className="py-24 px-6 bg-white" aria-labelledby="faq-title">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="gsap-reveal text-brand-sea text-xs font-medium tracking-[0.3em] uppercase mb-3">FAQ</p>
          <h2 id="faq-title" className="gsap-reveal font-display text-4xl md:text-5xl font-semibold text-brand-dark">
            Najczęstsze pytania
          </h2>
        </div>

        <div className="gsap-reveal">
          {faqs.map((item) => <FAQItem key={item.q} q={item.q} a={item.a} />)}
        </div>

        <div className="gsap-reveal mt-12 text-center p-8 bg-brand-cream rounded-2xl">
          <p className="text-gray-600 mb-4">Masz inne pytanie? Odpiszemy w ciągu 24 godzin.</p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-brand-sea text-white font-medium px-6 py-3 rounded-full hover:bg-brand-deep transition-colors"
          >
            Napisz do nas
          </a>
        </div>
      </div>
    </section>
  );
}
