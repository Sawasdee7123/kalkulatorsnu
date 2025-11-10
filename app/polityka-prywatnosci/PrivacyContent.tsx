'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import ReturnButton from '@/app/components/ReturnButton';

// Structured data (Schema.org) for SEO
const privacyPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": "Polityka prywatności",
  "url": "https://kalkulatorsnu.com/polityka-prywatnosci",
  "description": "Przeczytaj politykę prywatności Kalkulatora Snu, aby dowiedzieć się, jak chronimy Twoje dane osobowe podczas korzystania z naszego darmowego narzędzia.",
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

export default function PrivacyContent() {
  return (
    <Fragment>
      {/* Inject Schema.org JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyPageSchema) }}
      />

      <main className="main-style" aria-label="Polityka prywatności Kalkulatora Snu">
        <h1>
          Polityka prywatności
        </h1>

        <p>
          W <strong>Kalkulatorze Snu</strong> szanujemy Twoją prywatność i dbamy o ochronę Twoich danych osobowych.
          Niniejszy dokument wyjaśnia, w jaki sposób zbieramy, wykorzystujemy i chronimy informacje podczas korzystania z naszego darmowego narzędzia.
        </p>

        <h2>1. Jakie informacje zbieramy</h2>
        <p>
          Nie prosimy o podawanie danych osobowych umożliwiających identyfikację użytkownika. Jak większość serwisów, możemy jednak gromadzić anonimowe dane, takie jak adres IP, typ przeglądarki, język oraz odwiedzane podstrony — wyłącznie w celach statystycznych i w celu ulepszania usługi.
        </p>

        <p>
          <strong>Rozszerzenie Chrome:</strong> Podczas korzystania z oficjalnego rozszerzenia Kalkulatora Snu
          nie są zbierane, przechowywane ani przesyłane żadne dane osobowe ani identyfikujące użytkownika.
          Rozszerzenie jedynie wczytuje interfejs kalkulatora z naszych oficjalnych stron internetowych
          i może lokalnie w przeglądarce zapisać nieosobiste ustawienie języka w celu wygody użytkownika.
          Dane te nigdy nie opuszczają Twojego urządzenia.
        </p>

        <h2>2. Pliki cookie i podobne technologie</h2>
        <p>
          Używamy własnych plików cookie oraz plików stron trzecich (np. Google Analytics, Google AdSense) do analizy ruchu, wyświetlania spersonalizowanych reklam i poprawy komfortu korzystania z serwisu.
          Pliki cookie to niewielkie pliki zapisywane na Twoim urządzeniu, które pozwalają rozpoznać Cię przy kolejnych wizytach. Możesz w każdej chwili kontrolować lub usuwać pliki cookie w ustawieniach przeglądarki.
        </p>

        <h2>3. Reklamy stron trzecich (Google AdSense i inne)</h2>
        <p>
          Na stronie mogą być wyświetlane reklamy dostarczane przez Google AdSense lub inne sieci reklamowe.
          Dostawcy ci mogą używać plików cookie i podobnych technologii, aby wyświetlać reklamy dopasowane do Twoich zainteresowań na podstawie wizyt w tym i innych serwisach.
          <br /><br />
          Google wykorzystuje plik cookie DART do wyświetlania reklam na podstawie Twojej wizyty w naszej witrynie i innych w Internecie.
          Więcej o tym, jak Google wykorzystuje dane, przeczytasz tutaj:{' '}
          <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="cta-link" aria-label="Polityka prywatności Google (otwiera się w nowej karcie)">
            Polityka prywatności Google
          </a>.
          <br /><br />
          Jeśli wolisz wyłączyć spersonalizowane reklamy Google, możesz to zrobić tutaj:{' '}
          <a href="https://adssettings.google.com/authenticated" target="_blank" rel="noopener noreferrer" className="cta-link" aria-label="Ustawienia reklam Google (otwiera się w nowej karcie)">
            Ustawienia reklam
          </a>.
        </p>

        <h2>4. Prawa użytkownika (RODO / Europa)</h2>
        <p>
          Jeżeli mieszkasz na terenie Unii Europejskiej, przysługują Ci prawa dostępu do danych, ich sprostowania, usunięcia lub sprzeciwu wobec przetwarzania.
          Aby skorzystać z tych praw, napisz do nas na adres e-mail:{' '}
          <a href="mailto:info@kalkulatorsnu.com" className="email-link" aria-label="Wyślij e-mail na adres info@kalkulatorsnu.com">
            info@kalkulatorsnu.com
          </a>.
        </p>

        <h2>5. Okres przechowywania danych</h2>
        <p>
          Dane anonimowe (np. do analiz statystycznych) przechowujemy wyłącznie tak długo, jak jest to konieczne do realizacji wskazanych celów i nie wykorzystujemy ich do identyfikacji użytkowników.
        </p>

        <h2>6. Linki do stron zewnętrznych</h2>
        <p>
          W naszym serwisie mogą znajdować się linki do innych stron. Nie ponosimy odpowiedzialności za praktyki dotyczące prywatności ani zawartość tych serwisów.
          Zalecamy zapoznanie się z polityką prywatności każdej odwiedzanej witryny.
        </p>

        <h2>7. Zabezpieczenia</h2>
        <p>
          Stosujemy rozsądne środki techniczne i organizacyjne, aby chronić informacje użytkowników i zapobiegać nieuprawnionemu dostępowi.
        </p>

        <h2>8. Prywatność dzieci</h2>
        <p>
          Serwis nie jest przeznaczony dla dzieci poniżej 16. roku życia i nie zbieramy świadomie danych osobowych od osób niepełnoletnich.
          Jeżeli uważasz, że osoba małoletnia przekazała nam dane, skontaktuj się z nami — niezwłocznie je usuniemy.
        </p>

        <h2>9. Zmiany w tej polityce</h2>
        <p>
          Zastrzegamy sobie prawo do aktualizacji niniejszej polityki w dowolnym momencie. Informacje o zmianach będą publikowane na tej stronie wraz z datą aktualizacji. Ostatnia aktualizacja: lipiec 2025.
        </p>

        <h2>10. Kontakt</h2>
        <p>
          Jeśli masz pytania dotyczące tej polityki prywatności, skontaktuj się z nami poprzez e-mail:{' '}
          <a href="mailto:info@kalkulatorsnu.com" className="email-link" aria-label="Wyślij e-mail na adres info@kalkulatorsnu.com">
            info@kalkulatorsnu.com
          </a>
        </p>

        <ReturnButton />
      </main>
    </Fragment>
  );
}
