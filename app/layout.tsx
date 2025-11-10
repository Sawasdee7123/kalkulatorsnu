// Import global CSS (applies to the whole app)
import './styles/globals.css';
// Import Google Fonts utilities from Next.js (for consistent typography)
import { Inter, Playfair_Display } from 'next/font/google';
// Import TypeScript type for page metadata (for type checking)
import type { Metadata } from 'next';
// Import Next.js Script component (to inject JSON-LD and any custom scripts)
import Script from 'next/script';
// Main app-level layout wrappers
import AppBody from './AppBody';
import LayoutShell from './components/LayoutShell';

import LanguagePrompt from './components/LanguagePrompt';

// Configure Inter font and include latin-ext for Polish diacritics
const inter = Inter({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
});

// Configure Playfair Display (headings) with latin-ext
const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-playfair',
  weight: ['700'],
});

// Static metadata for SEO and browser tab (Polish site)
export const metadata: Metadata = {
  metadataBase: new URL('https://kalkulatorsnu.com'), // <-- Polish domain
  title: 'Kalkulator Snu | Wyznacz idealną porę snu i pobudki',
  description:
    'Użyj Kalkulatora Snu, aby odkryć najlepsze godziny zasypiania i pobudki. Popraw jakość snu i samopoczucie dzięki właściwemu planowaniu cykli.',

  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/favicon.ico',
  },

  openGraph: {
    // Open Graph data for social link previews (Polish)
    title: 'Kalkulator Snu | Wyznacz idealną porę snu i pobudki',
    description:
      'Użyj Kalkulatora Snu, aby odkryć najlepsze godziny zasypiania i pobudki. Popraw jakość snu i samopoczucie dzięki właściwemu planowaniu cykli.',
    url: 'https://kalkulatorsnu.com',
    locale: 'pl_PL',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kalkulator Snu',
      },
    ],
    siteName: 'Kalkulator Snu',
    type: 'website',
  },

  twitter: {
    // Twitter Card meta (Polish)
    card: 'summary_large_image',
    title: 'Kalkulator Snu | Wyznacz idealną porę snu i pobudki',
    description:
      'Użyj Kalkulatora Snu, aby odkryć najlepsze godziny zasypiania i pobudki. Popraw jakość snu i samopoczucie dzięki właściwemu planowaniu cykli.',
    images: ['/og-image.png'],
  },

  // NOTE: no "alternates" here; pages will set their own hreflang
};

/**
 * RootLayout component
 * - Global layout for the Polish site
 * - Sets up global HTML/head, fonts, schema.org data, background, and main layout structure
 * - Wraps all content in AppBody and LayoutShell for consistent layout and UI
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        {/* Favicon link */}
        <link rel="icon" href="/favicon.ico" />

        {/* Google AdSense verification (static script tag for crawler) */}
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9308769554508651"
          crossOrigin="anonymous"
        ></script>

        {/* Schema.org structured data for SEO (Polish) */}
        <Script id="jsonld-webpage" type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Kalkulator Snu',
            alternateName: 'Sleep Calculator',
            url: 'https://kalkulatorsnu.com',
            description:
              'Użyj Kalkulatora Snu, aby odkryć najlepsze godziny zasypiania i pobudki.',
            image: 'https://kalkulatorsnu.com/og-image.png',
            inLanguage: 'pl',
          })}
        </Script>

        <Script id="jsonld-organization" type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'Kalkulator Snu',
            url: 'https://kalkulatorsnu.com',
            logo: 'https://kalkulatorsnu.com/logo.png',
            alternateName: 'Sleep Calculator',
            sameAs: [
              'https://kalkulatorsnu.com',
              'https://mysleepcalculator.net',
              'https://calculadoraciclosdesueno.com',
            ],
          })}
        </Script>
      </head>

      <body
        className={`${inter.variable} ${playfair.variable}`}
        style={{
          backgroundColor: '#0a1128',
          minHeight: '100vh',
          margin: 0,
          position: 'relative',
          zIndex: 0,
        }}
      >
        <LanguagePrompt />

        {/* AppBody adds analytics, background, and footer */}
        <AppBody>
          {/* LayoutShell adds header and main navigation */}
          <LayoutShell>{children}</LayoutShell>
        </AppBody>
      </body>
    </html>
  );
}
