// Next.js Link for navigation back to the homepage
import Link from 'next/link';
// Type definition for static page metadata
import { Metadata } from 'next';

// Static metadata for SEO and browser tab (Polish)
export const metadata: Metadata = {
  title: 'Strona nie znaleziona - Kalkulator Snu',
  description:
    'Strona, której szukasz, nie istnieje. Wróć do strony głównej Kalkulatora Snu.',
};

/**
 * NotFoundPage component
 * - Custom 404 page for missing routes
 * - Shows friendly message and "return home" button
 * - Injects JSON-LD structured data for SEO
 */
export default function NotFoundPage() {
  return (
    <main
      aria-label="Strona nie znaleziona"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#0a1128',
        color: '#fff',
        textAlign: 'center',
        padding: '2rem',
      }}
    >
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Strona nie znaleziona',
            description: 'Strona 404 serwisu Kalkulator Snu',
            url: 'https://kalkulatorsnu.com/404',
            inLanguage: 'pl',
          }),
        }}
      />

      {/* Big 404 headline */}
      <h1>404</h1>

      {/* User-friendly message */}
      <p>Ups... Nie mogliśmy znaleźć strony, której szukasz.</p>

      {/* Button to go back to homepage */}
      <Link
        href="/"
        aria-label="Powrót na stronę główną"
        style={{
          padding: '1rem 2rem',
          borderRadius: '12px',
          background: 'linear-gradient(90deg, #f4d35e 90%, #fff3b8 100%)',
          color: '#181a30',
          fontWeight: '700',
          fontSize: '1.1rem',
          textDecoration: 'none',
          boxShadow: '0 4px 18px 0 #f4d35e33',
        }}
      >
        ← Powrót na stronę główną
      </Link>
    </main>
  );
}
