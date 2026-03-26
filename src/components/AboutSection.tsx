"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const gallery = [
  { src: "/images/viz1.png", alt: "Tarasy Gąski – widok na budynek od ulicy" },
  { src: "/images/viz2.png", alt: "Elewacja frontowa z tarasami" },
  { src: "/images/viz3.png", alt: "Strefa rekreacyjna przy budynku" },
  { src: "/images/viz4.png", alt: "Widok na apartamenty z tarasem dachowym" },
  { src: "/images/viz5.png", alt: "Wnętrze apartamentu – standard wykończenia" },
  { src: "/images/viz6.png", alt: "Widok z tarasu na okolicę" },
];

const usp = [
  {
    icon: "🌊",
    title: "150 m od plaży",
    desc: "Najbliższy parametr wyszukiwania na portalach rezerwacyjnych. Bezkonkurencyjna odległość od morza.",
  },
  {
    icon: "💼",
    title: "Bezobsługowy gotowiec",
    desc: "Kup, wyposaż, oddaj operatorowi i zarabiaj. Zero zaangażowania w codzienną obsługę.",
  },
  {
    icon: "🏖️",
    title: "Tarasy i balkony",
    desc: "Każdy apartament z własną przestrzenią zewnętrzną. 4 luksusowe tarasy na dachu na II piętrze.",
  },
  {
    icon: "📊",
    title: "Model 80/20",
    desc: "80% przychodów netto z najmu trafia do właściciela. Umowa na 10 lat z BLU Apartments.",
  },
  {
    icon: "🏗️",
    title: "Deweloper AT Inwest",
    desc: "14 zrealizowanych inwestycji, ponad 15 000 m² PUM. Model Zaprojektuj i Wybuduj.",
  },
  {
    icon: "📅",
    title: "30 dni pobytu/rok",
    desc: "Apartament pracuje na Ciebie. Korzystaj z niego przez 30 dni w roku w wybranych terminach.",
  },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef   = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lgInstance = useRef<any>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = sectionRef.current?.querySelectorAll(".gsap-reveal");
      revealEls?.forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 85%", once: true },
          }
        );
      });

      const cards = cardsRef.current?.querySelectorAll(".usp-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: cardsRef.current, start: "top 80%", once: true },
          }
        );
      }
    });

    if (!lgInstance.current) {
      import("lightgallery").then((lg) => {
        const container = document.getElementById("lg-gallery");
        if (container && !lgInstance.current) {
          lgInstance.current = lg.default(container, {
            plugins: [],
            selector: "a",
            speed: 500,
            backdropDuration: 300,
          });
        }
      });
    }

    return () => {
      mm.revert();
      if (lgInstance.current) {
        lgInstance.current.destroy?.();
        lgInstance.current = null;
      }
    };
  }, []);

  return (
    <section
      id="o-inwestycji"
      ref={sectionRef}
      className="py-24 px-6 bg-brand-light"
      aria-labelledby="o-inwestycji-title"
    >
      <div className="max-w-7xl mx-auto">
        {/* Nagłówek */}
        <div className="max-w-2xl mb-16">
          <p className="gsap-reveal text-brand-sea text-xs font-medium tracking-[0.3em] uppercase mb-3">
            O inwestycji
          </p>
          <h2
            id="o-inwestycji-title"
            className="gsap-reveal font-display text-4xl md:text-5xl font-semibold text-brand-dark leading-tight mb-6"
          >
            Nowoczesna architektura
            <br />
            <span className="text-brand-sea">zaprojektowana pod zysk</span>
          </h2>
          <p className="gsap-reveal text-gray-600 text-lg leading-relaxed">
            Tarasy Gąski to przemyślany koncept biznesowy nad Bałtykiem —
            2 nowoczesne budynki apartamentowe w Gąskach, 150 metrów od szerokiej plaży.
            26 apartamentów (29–52 m²) na 3 kondygnacjach, z prywatnymi tarasami,
            balkonami i ogródkami. Architektura nawiązuje do modernistycznych domów
            nadmorskich: drewno, szkło, tynk strukturalny, naturalne kolory.
            Zaprojektowane przez Kacpra Bromirskiego i Tomasza Sobiśkiego.
          </p>
        </div>

        {/* Galeria */}
        <div
          id="lg-gallery"
          className="gsap-reveal grid grid-cols-2 md:grid-cols-3 gap-3 mb-20"
          aria-label="Galeria wizualizacji"
        >
          {gallery.map((img, i) => (
            <a
              key={img.src}
              href={img.src}
              className={`block relative overflow-hidden rounded-xl group cursor-pointer ${
                i === 0 ? "col-span-2 h-56 md:h-80" : "h-44 md:h-56"
              }`}
              aria-label={`Powiększ: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={i === 0 ? "66vw" : "(max-width: 768px) 50vw, 33vw"}
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
            </a>
          ))}
        </div>

        {/* USP grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {usp.map((item) => (
            <div
              key={item.title}
              className="usp-card bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-3xl mb-4 block" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="font-semibold text-brand-dark text-lg mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
