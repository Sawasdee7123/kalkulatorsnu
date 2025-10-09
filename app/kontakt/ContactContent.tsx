// Instructs Next.js to render this component on the client side.
'use client';

// Import Next.js Link for navigation and Fragment for grouping multiple elements.
import Link from 'next/link';
import { Fragment } from 'react';

// Structured data for SEO: ContactPage schema (Schema.org)
const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Kontakt",
  "url": "https://kalkulatorsnu.com/kontakt",
  "about": "Strona kontaktowa projektu Kalkulator Snu",
  "inLanguage": "pl",
  "mainEntity": {
    "@type": "Organization",
    "name": "Kalkulator Snu",
    "url": "https://kalkulatorsnu.com/",
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "info@kalkulatorsnu.com",
      "contactType": "Customer Support",
      "availableLanguage": ["pl", "en", "es"]
    }
  }
};

/**
 * Main content for the Contact page (Polish).
 * - Provides a way for users to reach out via email.
 * - Displays contact instructions and reassurance.
 * - Injects Schema.org ContactPage structured data.
 * - Matches visual style and layout of all static pages.
 */
export default function ContactContent() {
  return (
    <Fragment>

      {/* Inject Article schema for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <main className="main-style" aria-label="Strona kontaktowa Kalkulator Snu">
        <h1>Skontaktuj się z nami</h1>

        <p>
          Masz pytania, opinie lub sugestie? Chętnie je poznamy.
        </p>

        <p>
          Napisz do nas bezpośrednio na adres:{' '}
          <a
            href="mailto:info@kalkulatorsnu.com"
            className="email-link"
            aria-label="Wyślij e-mail na info@kalkulatorsnu.com"
          >
            info@kalkulatorsnu.com
          </a>
        </p>

        <p>
          Zwykle odpowiadamy w ciągu 48 godzin.
        </p>
      </main>

    </Fragment>
  );
}
