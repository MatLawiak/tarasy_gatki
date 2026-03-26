import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";
import CookieConsent from "@/components/CookieConsent";

export const metadata: Metadata = {
  title: "Tarasy Gąski – Apartamenty inwestycyjne 150 m od morza",
  description:
    "26 apartamentów inwestycyjnych w Gąskach, 150 m od plaży. Bezobsługowy najem krótkoterminowy, model 80/20, operator BLU Apartments. Sezon 2027.",
  keywords:
    "Tarasy Gąski, apartamenty inwestycyjne morze, najem krótkoterminowy Gąski, AT Inwest, BLU Apartments, nieruchomości wakacyjne Bałtyk",
  openGraph: {
    title: "Tarasy Gąski – Apartamenty 150 m od morza",
    description:
      "26 apartamentów inwestycyjnych w Gąskach. Bezobsługowy najem, 80% zysku dla właściciela, operator z 12-letnim doświadczeniem.",
    images: ["/images/hero.png"],
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateListing",
              name: "Tarasy Gąski",
              description:
                "26 apartamentów inwestycyjnych 150 m od morza w Gąskach, woj. zachodniopomorskie",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ul. Turystyczna 4",
                addressLocality: "Gąski",
                addressRegion: "zachodniopomorskie",
                addressCountry: "PL",
              },
              seller: {
                "@type": "Organization",
                name: "AT Inwest Gąski sp. z o.o.",
                telephone: "+48577855511",
                email: "info@at-inwest.pl",
              },
            }),
          }}
        />
      </head>
      <body>
        <a href="#main" className="skip-nav">
          Przejdź do treści
        </a>
        <LenisProvider>
          <main id="main">{children}</main>
        </LenisProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
