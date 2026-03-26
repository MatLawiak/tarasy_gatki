import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0a1a1f] text-white/60 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          {/* Marka */}
          <div>
            <p className="font-display font-semibold text-xl text-white mb-1">
              Tarasy <span className="text-brand-sea">Gąski</span>
            </p>
            <p className="text-brand-sea text-xs tracking-widest uppercase mb-4">
              Twój widok na morze
            </p>
            <p className="text-sm leading-relaxed mb-4">
              26 apartamentów inwestycyjnych 150 m od plaży w Gąskach,
              woj. zachodniopomorskie. Bezobsługowy najem krótkoterminowy,
              model 80/20. Sezon 2027.
            </p>
          </div>

          {/* Nawigacja */}
          <nav aria-label="Nawigacja stopki">
            <p className="text-white text-sm font-medium uppercase tracking-wider mb-4">
              Nawigacja
            </p>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/#o-inwestycji",   label: "O inwestycji" },
                { href: "/#apartamenty",    label: "Apartamenty" },
                { href: "/#lokalizacja",    label: "Lokalizacja" },
                { href: "/#dla-inwestora",  label: "Dla inwestora" },
                { href: "/#kontakt",        label: "Kontakt" },
                { href: "/polityka-prywatnosci/", label: "Polityka prywatności" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-brand-sea transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Dane dewelopera */}
          <div>
            <p className="text-white text-sm font-medium uppercase tracking-wider mb-4">
              Deweloper
            </p>
            <address className="not-italic text-sm leading-relaxed space-y-1">
              <p className="text-white/80 font-medium">AT Inwest Gąski sp. z o.o.</p>
              <p>ul. Św. Marcin 29/8, 61-806 Poznań</p>
              <p>KRS: <span className="text-white/70">0001129137</span></p>
              <p>NIP: <span className="text-white/70">7831912871</span></p>
              <p>REGON: <span className="text-white/70">529729496</span></p>
              <p className="pt-2 text-white/60">Biuro sprzedaży:</p>
              <p>ul. Turystyczna 4, Gąski</p>
              <p className="mt-2">
                <a href="tel:+48577855511" className="hover:text-brand-sea transition-colors">
                  +48 577 855 511
                </a>
              </p>
              <p>
                <a href="mailto:info@at-inwest.pl" className="hover:text-brand-sea transition-colors">
                  info@at-inwest.pl
                </a>
              </p>
            </address>
          </div>
        </div>

        {/* Dolny pasek */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© {year} AT Inwest Gąski sp. z o.o. Wszelkie prawa zastrzeżone.</p>
          <p>
            Projekt i realizacja:{" "}
            <a
              href="https://twistedpixel.pl"
              className="text-brand-sea hover:text-white transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twisted Pixel
            </a>
          </p>
          <a href="/dane-gov/cennik_latest.csv" className="hover:text-brand-sea transition-colors" download>
            Cennik dane.gov.pl (CSV)
          </a>
        </div>
      </div>
    </footer>
  );
}
