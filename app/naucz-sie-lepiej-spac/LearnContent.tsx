// Instructs Next.js to render this component on the client side.
'use client';

// Import Next.js Link for navigation and Fragment for grouping multiple elements.
import Link from 'next/link';
import { Fragment } from 'react';

// Import the Returnbutton
import ReturnButton from '@/app/components/ReturnButton';

// Structured data for SEO: Article schema (Schema.org) describing the page content.
const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Naucz się lepiej spać i budzić się wypoczętym",
  "description": "Poznaj wskazówki, korzyści i naukowe podstawy lepszego snu. Dowiedz się, jak działają cykle snu, ile godzin potrzebujesz w zależności od wieku oraz jak korzystać z Kalkulatora Snu.",
  "inLanguage": "pl",
  "author": {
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
  },
  "datePublished": "2025-07-08",
  "image": "https://kalkulatorsnu.com/og-image.png",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://kalkulatorsnu.com/naucz-sie-lepiej-spac"
  }
};

// Structured data for SEO: FAQPage schema (Schema.org) containing common sleep questions and answers.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "pl",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "O której najlepiej kłaść się spać?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Między 22:00 a 23:30. Pozwala to zsynchronizować głęboki sen z najciemniejszą porą nocy i naturalnym rytmem dobowym."
      }
    },
    {
      "@type": "Question",
      "name": "Co się dzieje, gdy obudzę się w trakcie cyklu?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Możesz czuć się otępiały, rozdrażniony lub zdezorientowany, ponieważ przerwano głęboką fazę snu (NREM lub REM)."
      }
    },
    {
      "@type": "Question",
      "name": "Czy więcej snu zawsze jest lepsze?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Niekoniecznie. Spanie dłużej niż 9 godzin może nie przynieść korzyści, jeśli jakość snu jest słaba. Kluczowa jest też regularność."
      }
    },
    {
      "@type": "Question",
      "name": "Ile czasu zajmuje zaśnięcie?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Średnio 10–20 minut. Jeśli trwa to znacznie dłużej lub zasypiasz natychmiast, może to świadczyć o niedoborze snu."
      }
    },
    {
      "@type": "Question",
      "name": "Skąd mam wiedzieć, ile godzin snu potrzebuję?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sprawdź to podczas urlopu: kładź się o tej samej porze i budź naturalnie. Średnia długość snu pokaże twoje naturalne zapotrzebowanie."
      }
    }
  ]
};

/**
 * Main content for the Learn page.
 * - Injects Article and FAQ structured data for SEO.
 * - Displays educational content about sleep, cycles, and tips.
 * - Uses reusable ReturnButton for navigation.
 */
export default function LearnContent() {
  return (
    <Fragment>

      {/* Inject Article schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Inject FAQ schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="main-style" aria-label="Edukacyjne treści o śnie">
        <h1>
          Naucz się lepiej spać i budzić się wypoczętym
        </h1>

        <p>
          Budzisz się niewyspany mimo wielu godzin snu? Kluczem nie zawsze jest długość snu, lecz moment pobudki.
          Nasz <strong>Kalkulator Snu</strong> pomaga znaleźć idealną porę na położenie się spać lub pobudkę, aby sen był głębszy i bardziej regenerujący.
        </p>

        <ReturnButton />

        <h2>Jak działa Kalkulator Snu?</h2>
        <p>
          Możesz korzystać z kalkulatora na dwa sposoby:
        </p>
        <ul>
          <li><strong>Wiesz, o której chcesz wstać?</strong> Pokażemy, o której położyć się spać, aby zrealizować 5–6 pełnych cykli.</li>
          <li><strong>Kładziesz się teraz?</strong> Podpowiemy najlepsze godziny pobudki, aby nie przerywać cyklu snu.</li>
        </ul>
        <p>
          Pamiętaj: większość osób zasypia w około 15 minut. Weź to pod uwagę!
        </p>

        <h2>Korzyści z dobrej jakości snu</h2>
        <ul>
          <li>Lepsza koncentracja, pamięć i produktywność.</li>
          <li>Niższe ryzyko chorób serca i udaru.</li>
          <li>Wzmocnienie układu odpornościowego.</li>
          <li>Regulacja hormonów apetytu i wsparcie zdrowej masy ciała.</li>
          <li>Mniej lęku, stresu i objawów depresyjnych.</li>
          <li>Lepsza wydolność fizyczna i regeneracja mięśni.</li>
          <li>Niższe ryzyko m.in. cukrzycy typu 2 i nadciśnienia.</li>
        </ul>

        <ReturnButton />

        <h2>Czym są cykle snu?</h2>
        <p>
          Podczas snu organizm przechodzi ~90-minutowe cykle, powtarzane 4–6 razy w nocy. Każdy cykl obejmuje fazy:
        </p>
        <ul>
          <li><strong>Etap 1 (NREM):</strong> Lekkie przejście z czuwania do snu.</li>
          <li><strong>Etap 2 (NREM):</strong> Sen lekki; spowalnia tętno i obniża się temperatura ciała.</li>
          <li><strong>Etap 3 (NREM):</strong> Sen głęboki i regeneracyjny. Uwalniany jest hormon wzrostu.</li>
          <li><strong>Sen REM:</strong> Większa aktywność mózgu, żywe sny, konsolidacja pamięci.</li>
        </ul>

        <h2>Ile cykli warto przesypiać?</h2>
        <p>
          Celuj w 5–6 pełnych cykli każdej nocy, czyli ok. 7,5–9 godzin snu.
          Mniej snu lub pobudka w środku cyklu może nasilać poranne zmęczenie.
        </p>

        <h2>Ile godzin snu potrzebuję w zależności od wieku?</h2>
        <ul>
          <li><strong>0–3 miesiące:</strong> 14–17 godzin</li>
          <li><strong>4–11 miesięcy:</strong> 12–15 godzin</li>
          <li><strong>1–2 lata:</strong> 11–14 godzin</li>
          <li><strong>3–5 lat:</strong> 10–13 godzin</li>
          <li><strong>6–13 lat:</strong> 9–11 godzin</li>
          <li><strong>14–17 lat:</strong> 8–10 godzin</li>
          <li><strong>18–64 lata:</strong> 7–9 godzin</li>
          <li><strong>65+ lat:</strong> 7–8 godzin</li>
        </ul>

        <h2>Wskazówki dotyczące higieny snu</h2>
        <ul>
          <li>Trzymaj stałe godziny snu – także w weekendy.</li>
          <li>Wprowadź wieczorny rytuał: czytanie, medytację lub ciepłą kąpiel.</li>
          <li>Unikaj ekranów 30–60 minut przed snem.</li>
          <li>Zapewnij ciemność, ciszę i chłód w sypialni (najlepiej 18–21°C).</li>
          <li>Zainwestuj w dobry materac i odpowiednie poduszki.</li>
          <li>Ogranicz kofeinę, alkohol i ciężkie posiłki wieczorem.</li>
          <li>Ćwicz regularnie, ale unikaj intensywnych treningów późnym wieczorem.</li>
          <li>
            Korzystaj z narzędzi takich jak{' '}
            <Link href="/" className="cta-link">
              Kalkulator Snu
            </Link>{' '}
            aby lepiej planować odpoczynek.
          </li>
        </ul>

        <h2>Najczęściej zadawane pytania (FAQ)</h2>

        <details className="faq-details">
          <summary className="faq-summary">O której najlepiej kłaść się spać?</summary>
          <p>
            Między 22:00 a 23:30. Pozwala to lepiej dopasować głęboki sen do najciemniejszych godzin nocy i twojego zegara biologicznego.
          </p>
        </details>

        <details className="faq-details">
          <summary className="faq-summary">Co się stanie, jeśli obudzę się w trakcie cyklu?</summary>
          <p>
            Możesz czuć się senny, drażliwy lub zdezorientowany – to efekt przerwania głębokiej fazy snu (NREM/REM).
          </p>
        </details>

        <details className="faq-details">
          <summary className="faq-summary">Czy więcej snu zawsze jest lepsze?</summary>
          <p>
            Nie zawsze. Ponad 9 godzin może nie pomagać, jeśli jakość snu jest niska. Ważna jest regularność.
          </p>
        </details>

        <details className="faq-details">
          <summary className="faq-summary">Ile czasu zajmuje zaśnięcie?</summary>
          <p>
            Zwykle 10–20 minut. Znacznie dłuższe zasypianie lub natychmiastowe zaśnięcie może świadczyć o niedoborze snu.
          </p>
        </details>

        <details className="faq-details">
          <summary className="faq-summary">Skąd mam wiedzieć, ile godzin potrzebuję?</summary>
          <p>
            Sprawdź to na urlopie: kładź się o tej samej porze i budź naturalnie. Średnia długość snu pokaże twoją realną potrzebę.
          </p>
        </details>

        <ReturnButton />
      </main>
    </Fragment>
  );
}
