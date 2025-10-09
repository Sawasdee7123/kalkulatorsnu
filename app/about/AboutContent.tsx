// Instructs Next.js to render this component on the client side.
'use client';

// Import Next.js Link for navigation and Fragment for grouping multiple elements.
import Link from 'next/link';
import { Fragment } from 'react';

// Import the ReturnButton
import ReturnButton from '@/app/components/ReturnButton';

// Structured data (Schema.org) for SEO
const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "O nas",
  "url": "https://kalkulatorsnu.com/about",
  "description": "Poznaj zespół stojący za Kalkulatorem Snu. Dowiedz się, dlaczego stworzyliśmy to darmowe narzędzie i jak może ono pomóc Ci poprawić jakość snu.",
  "inLanguage": "pl",
  "mainEntity": {
    "@type": "WebSite",
    "name": "Kalkulator Snu",
    "url": "https://kalkulatorsnu.com/",
    "inLanguage": "pl",
    "creator": {
      "@type": "Person",
      "name": "Zespół Kalkulatora Snu"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kalkulator Snu",
      "logo": {
        "@type": "ImageObject",
        "url": "https://kalkulatorsnu.com/logo.png"
      }
    }
  }
};

/**
 * Main content for the About page.
 * - Explains the origin and purpose of the Sleep Calculator tool.
 * - Highlights its benefits and creator's motivation.
 * - Injects structured data using Schema.org AboutPage + Person.
 * - Matches layout and style with other content pages.
 * - Includes a ReturnButton linking back to the home calculator.
 */
export default function AboutContent() {
  return (
    <Fragment>

      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema) }}
      />

      <main className="main-style" aria-label="About Us Content">
        <h1>
          O nas
        </h1>

        <p>
          <strong>Kalkulator Snu</strong> został stworzony z prostym celem:
          pomóc Ci budzić się wypoczętym. Często nie chodzi o to, by spać dłużej,
          lecz o to, by obudzić się w odpowiednim momencie cyklu snu.
        </p>

        <p>
          To narzędzie jest przeznaczone dla każdego, kto chce poprawić swój odpoczynek —
          studentów, profesjonalistów, rodziców czy po prostu osób, które chcą w szybki i darmowy sposób
          zoptymalizować swoją rutynę snu.
        </p>

        <p>
          Projekt został opracowany przez niezależnego przedsiębiorcę z pasją do technologii i dobrego samopoczucia.
          Naszą misją jest oferowanie praktycznych, bezpłatnych narzędzi, które mogą realnie poprawić codzienne życie.
        </p>

        <p>
          Kalkulator opiera się na danych dotyczących przeciętnego ludzkiego cyklu snu (~90 minut na cykl).
          Choć każdy z nas jest inny, to narzędzie stanowi doskonałą bazę do planowania swojego harmonogramu snu.
        </p>

        <p>
          Wypróbuj go i zacznij poprawiać jakość swojego odpoczynku już dziś.{' '}
        </p>

        <ReturnButton />

      </main>
    </Fragment>
  );
}
