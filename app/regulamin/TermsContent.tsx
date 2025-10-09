'use client';

import { Fragment } from 'react';
import ReturnButton from '@/app/components/ReturnButton';

// Structured data (Schema.org) for SEO
const termsPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Regulamin",
  "url": "https://kalkulatorsnu.com/regulamin",
  "description": "Przeczytaj regulamin korzystania z Kalkulatora Snu. Poznaj zasady, prawa i obowiązki użytkownika podczas korzystania z naszego darmowego narzędzia.",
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

export default function TermsContent() {
  return (
    <Fragment>
      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(termsPageSchema) }}
      />

      <main className="main-style" aria-label="Regulamin Kalkulatora Snu">
        <h1>
          Regulamin
        </h1>

        <p>
          Witamy w serwisie <strong>Kalkulator Snu</strong>. Korzystając z tej strony internetowej, akceptujesz poniższe warunki korzystania.
          Jeśli nie zgadzasz się z którąkolwiek częścią niniejszego regulaminu, prosimy o niekorzystanie z naszej witryny.
        </p>

        <h2>1. Korzystanie z witryny</h2>
        <p>
          Treści dostępne na tej stronie mają charakter wyłącznie informacyjny. Narzędzie służy do szacowania optymalnych godzin snu,
          ale nie zastępuje profesjonalnej porady medycznej.
        </p>

        <h2>2. Własność intelektualna</h2>
        <p>
          Wszelkie prawa własności intelektualnej do treści, tekstów, grafik, logotypów i oprogramowania przysługują serwisowi Kalkulator Snu
          lub jego licencjodawcom. Zabrania się reprodukcji, dystrybucji lub modyfikacji materiałów bez wyraźnej zgody.
        </p>

        <h2>3. Ograniczenie odpowiedzialności</h2>
        <p>
          Kalkulator Snu nie ponosi odpowiedzialności za decyzje podjęte przez użytkowników na podstawie informacji zamieszczonych na stronie.
          Korzystanie z narzędzia i przedstawionych informacji odbywa się wyłącznie na własne ryzyko użytkownika.
        </p>

        <h2>4. Reklamy i linki zewnętrzne</h2>
        <p>
          Na stronie mogą być wyświetlane reklamy podmiotów trzecich (np. Google AdSense) oraz umieszczone linki do serwisów zewnętrznych.
          Kalkulator Snu nie sprawuje kontroli nad treściami ani praktykami prywatności tych serwisów i nie ponosi za nie odpowiedzialności.
        </p>

        <h2>5. Zmiany w regulaminie</h2>
        <p>
          Zastrzegamy sobie prawo do modyfikacji niniejszego regulaminu w dowolnym momencie. Wszelkie zmiany będą publikowane na tej stronie
          i uznawane za zaakceptowane poprzez dalsze korzystanie z witryny.
        </p>

        <h2>6. Prawo właściwe</h2>
        <p>
          Regulamin podlega prawu Singapuru. Wszelkie spory związane z witryną będą rozstrzygane przez właściwe sądy w Singapurze.
        </p>

        <h2>7. Kontakt</h2>
        <p>
          W przypadku pytań dotyczących niniejszego regulaminu skontaktuj się z nami:{" "}
          <a
            href="mailto:info@kalkulatorsnu.com"
            className="email-link"
            aria-label="Wyślij e-mail na adres info@kalkulatorsnu.com"
          >
            info@kalkulatorsnu.com
          </a>
        </p>

        <ReturnButton />
      </main>
    </Fragment>
  );
}
