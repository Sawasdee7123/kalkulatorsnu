// Instructs Next.js to render this component on the client side (enables interactivity)
'use client';

// Import React hooks for component state and grouping elements without extra DOM nodes
import { useRef, useState, Fragment } from 'react';

// SEO: HowTo structured data (shows step-by-step guide in Google results)
const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Jak dodać Kalkulator Snu na swoją stronę",
  "description": "Instrukcja krok po kroku, jak osadzić darmowy Kalkulator Snu na dowolnej stronie lub blogu.",
  "inLanguage": "pl",
  "image": "https://kalkulatorsnu.com/og-image.png",
  "totalTime": "PT2M",
  "supply": [
    { "@type": "HowToSupply", "name": "Kod HTML widżetu" }
  ],
  "tool": [
    { "@type": "HowToTool", "name": "Edytor strony internetowej" }
  ],
  "step": [
    {
      "@type": "HowToStep",
      "name": "Skopiuj kod widżetu",
      "text": "Skopiuj kod HTML zamieszczony na tej stronie."
    },
    {
      "@type": "HowToStep",
      "name": "Wklej kod na swojej stronie",
      "text": "Wklej skopiowany kod w wybrane miejsce na stronie lub blogu."
    },
    {
      "@type": "HowToStep",
      "name": "Zapisz i sprawdź",
      "text": "Zapisz zmiany i upewnij się, że kalkulator poprawnie wyświetla się na komputerze i telefonie."
    },
    {
      "@type": "HowToStep",
      "name": "Skontaktuj się w razie potrzeby",
      "text": "Jeśli masz pytania, napisz na adres info@kalkulatorsnu.com"
    }
  ]
};

// SEO: FAQ structured data (for enhanced Google rich results)
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "inLanguage": "pl",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Czy kalkulator jest darmowy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tak, możesz bezpłatnie osadzić go na swojej stronie i udostępnić odwiedzającym."
      }
    },
    {
      "@type": "Question",
      "name": "Czy działa na telefonach?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Tak, widżet jest w pełni responsywny i działa na wszystkich rozmiarach ekranów."
      }
    },
    {
      "@type": "Question",
      "name": "Czy to bezpieczne dla użytkowników?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Kalkulator nie zbiera danych osobowych i nie wymaga logowania. To proste i bezpieczne narzędzie."
      }
    },
    {
      "@type": "Question",
      "name": "Na jakich stronach mogę umieścić kalkulator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Na każdej stronie, blogu, portalu edukacyjnym lub serwisie o zdrowiu i dobrostanie."
      }
    }
  ]
};

/**
 * CalculatorInstructions component
 * - Renders step-by-step guide and FAQ for embedding the Sleep Calculator widget
 * - Provides "copy code" button for easy widget integration
 * - Injects Schema.org HowTo and FAQ structured data for SEO
 * - Handles clipboard interaction and fallback for older browsers
 */
export default function CalculatorInstructions() {
  const codeString = `<div style="max-width:410px; width:100%; background:#0c0c0c; border-radius:28px; margin:0 auto;">
  <div style="position:relative; width:100%; padding-top:136.5%;">
    <iframe
      src="https://kalkulatorsnu.com/widget"
      title="Kalkulator Snu"
      aria-label="Kalkulator Snu"
      loading="lazy"
      style="position:absolute; top:0; left:0; width:100%; height:100%; border-radius:28px; background:#0c0c0c;"
      allowfullscreen
    ></iframe>
  </div>
</div>
<p style="text-align:center; font-size:0.98rem; margin-top:0.6em;">
  <span style="color:#454553;">Kalkulator od</span>
  <a href="https://kalkulatorsnu.com/" target="_blank" rel="noopener noreferrer"
     style="color:#3578e5; text-decoration:underline; font-weight:500;">
    kalkulatorsnu.com
  </a>
</p>`;

  // State for showing the "Copied!" popup message
  const [copied, setCopied] = useState(false);

  // Handles copying the code to clipboard, with fallback if API is not supported
  const handleCopy = async () => {
    if (navigator?.clipboard) {
      try {
        await navigator.clipboard.writeText(codeString);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      } catch (error) {
        window.prompt('Skopiuj kod ręcznie:', codeString);
      }
    } else {
      window.prompt('Skopiuj kod ręcznie:', codeString);
    }
  };

  return (
    <Fragment>

      {/* Inject HowTo Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Inject FAQ Schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <main className="main-style" aria-label="Instrukcja osadzenia Kalkulatora Snu na dowolnej stronie">

        {/* Title and Intro */}
        <h1>
          Jak dodać Kalkulator Snu na swoją stronę
        </h1>

        <p>
          Chcesz osadzić nasz Kalkulator Snu na swojej stronie, blogu albo w serwisie o zdrowiu?
          To bardzo proste — postępuj według kroków poniżej. Narzędzie jest darmowe i nie wymaga rejestracji.
        </p>

        {/* Quick Instructions Heading */}
        <h2>
          Szybka instrukcja
        </h2>

        {/* Step 1: Copy the code */}
        <ol>
          <li>
            Skopiuj poniższy kod i wklej go w miejscu, w którym chcesz wyświetlić kalkulator.
          </li>
        </ol>

        {/* --- COPY BUTTON above CODE BLOCK --- */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '-2.7rem', marginRight: '0.6rem', zIndex: 1, position: 'relative' }}>
          <button
            onClick={handleCopy}
            aria-label="Skopiuj kod HTML do osadzenia widżetu"
            style={{
              background: '#f4d35e',
              color: '#181a30',
              border: 'none',
              borderRadius: '8px',
              padding: '0.55em 1.25em',
              cursor: 'pointer',
              fontWeight: 700,
              fontSize: '1.03rem',
              boxShadow: copied ? '0 0 8px #f4d35e' : undefined,
              transition: 'background 0.18s'
            }}
          >
            {copied ? 'Skopiowano!' : 'Kopiuj kod'}
          </button>
        </div>

        {/* Code block with widget embed code */}
        <div style={{
          background: '#23243a',
          color: '#f4d35e',
          borderRadius: '18px',
          padding: '2.2rem 2.1rem 1.4rem 2.1rem',
          margin: '1.5rem 0 1.4rem 0',
          fontSize: '1rem',
          fontFamily: 'Menlo, monospace',
          boxShadow: '0 2px 18px 0 #0005',
          overflowX: 'auto',
          position: 'relative',
        }}>
          <pre
            style={{
              margin: 0,
              fontSize: '1.06rem',
              lineHeight: 1.55,
              background: 'none',
              color: '#f4d35e',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
            }}
          >
            {codeString}
          </pre>
        </div>

        {/* Steps 2-4: Paste, check, contact */}
        <ol start={2}>
          <li>
            Wklej kod na stronie, w poście, pasku bocznym lub w dowolnym miejscu.
            W WordPressie, Bloggerze itp. użyj bloku „Własny HTML”.
          </li>
          <li>
            Zapisz zmiany i sprawdź, czy kalkulator poprawnie wyświetla się na komputerze i telefonie.
          </li>
          <li>
            W razie problemów napisz do nas na adres:{' '}
            <a
              href="mailto:info@kalkulatorsnu.com"
              className="email-link"
              aria-label="Wyślij e-mail na info@kalkulatorsnu.com"
            >
              info@kalkulatorsnu.com
            </a>
          </li>
        </ol>

        {/* Preview Section */}
        <h2 style={{ marginTop: '2.4rem' }}>Podgląd</h2>
        <p>
          Tak będzie wyglądał kalkulator na Twojej stronie:
        </p>
        <div style={{
          maxWidth: '410px',
          width: '100%',
          background: '#0c0c0c',
          borderRadius: '28px',
          margin: '0 auto'
        }}>
          <div style={{
            position: 'relative',
            width: '100%',
            paddingTop: '136.5%'
          }}>
            <iframe
              src="https://kalkulatorsnu.com/widget"
              title="Kalkulator Snu"
              aria-label="Kalkulator Snu"
              loading="lazy"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                borderRadius: '28px',
                background: '#0c0c0c'
              }}
              allowFullScreen
            />
          </div>
        </div>
        <p style={{
          textAlign: 'center',
          fontSize: '0.98rem',
          marginTop: '0.6em'
        }}>
          <span style={{ color: '#454553' }}>Kalkulator od</span>{' '}
          <a
            href="https://kalkulatorsnu.com/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#3578e5',
              textDecoration: 'underline',
              fontWeight: 500
            }}
          >
            kalkulatorsnu.com
          </a>
        </p>

        {/* FAQ Section */}
        <h2>
          Najczęściej zadawane pytania (FAQ)
        </h2>

        {/* Each FAQ as a details/summary for easy mobile reading */}
        <details className="faq-details">
          <summary className="faq-summary">Czy kalkulator jest darmowy?</summary>
          <p>
            Tak, możesz bezpłatnie osadzić go na swojej stronie i udostępnić odwiedzającym.
          </p>
        </details>
        <details className="faq-details">
          <summary className="faq-summary">Czy działa na telefonach?</summary>
          <p>
            Tak, widżet jest w pełni responsywny i działa na wszystkich rozmiarach ekranów.
          </p>
        </details>
        <details className="faq-details">
          <summary className="faq-summary">Czy to bezpieczne dla użytkowników?</summary>
          <p>
            Kalkulator nie zbiera danych osobowych i nie wymaga logowania. To proste i bezpieczne narzędzie.
          </p>
        </details>
        <details className="faq-details">
          <summary className="faq-summary">Na jakich stronach mogę umieścić kalkulator?</summary>
          <p>
            Na każdej stronie, blogu, portalu edukacyjnym lub serwisie o zdrowiu i dobrostanie.
          </p>
        </details>

        {/* Final note */}
        <div className="page-note">
          Prowadzisz blog lub serwis o zdrowiu? Dodanie Kalkulatora Snu to prosty sposób,
          by dać użytkownikom realną wartość — bez rejestracji i opłat.
        </div>
      </main>
    </Fragment>
  );
}
