// Import the main content component for the About page
import AboutContent from './AboutContent';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical URL for the About page
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/about'),
  title: 'O nas | Kalkulator Snu',
  description: 'Poznaj zespół stojący za Kalkulatorem Snu. Dowiedz się, dlaczego stworzyliśmy to darmowe narzędzie i jak może pomóc Ci poprawić jakość snu.',

  openGraph: {
    title: 'O nas | Kalkulator Snu',
    description: 'Poznaj zespół stojący za Kalkulatorem Snu. Dowiedz się, dlaczego stworzyliśmy to darmowe narzędzie i jak może pomóc Ci poprawić jakość snu.',
    url: 'https://kalkulatorsnu.com/about',
    images: [
      {
        url: 'https://kalkulatorsnu.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kalkulator Snu',
      },
    ],
    siteName: 'Kalkulator Snu',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'O nas | Kalkulator Snu',
    description: 'Poznaj zespół stojący za Kalkulatorem Snu. Dowiedz się, dlaczego stworzyliśmy to darmowe narzędzie i jak może pomóc Ci poprawić jakość snu.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

// Page component for /about, renders the AboutContent component
export default function AboutPage() {
  return <AboutContent />;
}
