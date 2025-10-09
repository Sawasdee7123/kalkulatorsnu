// Import the CalculatorInstructions component, which renders the embed instructions and FAQ
import CalculatorInstructions from './CalculatorInstructions';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical link
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/dodaj-kalkulator-snu'),
  title: 'Jak dodać Kalkulator Snu na swoją stronę',
  description: 'Prosta instrukcja krok po kroku, jak osadzić darmowy Kalkulator Snu na swojej stronie lub blogu za pomocą prostego kodu HTML.',

  openGraph: {
    title: 'Jak dodać Kalkulator Snu na swoją stronę',
    description: 'Prosta instrukcja krok po kroku, jak osadzić darmowy Kalkulator Snu na swojej stronie lub blogu za pomocą prostego kodu HTML.',
    url: 'https://kalkulatorsnu.com/dodaj-kalkulator-snu',
    images: [
      {
        url: 'https://kalkulatorsnu.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kalkulator Snu',
      },
    ],
    siteName: 'Kalkulator Snu',
    type: 'article',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Jak dodać Kalkulator Snu na swoją stronę',
    description: 'Prosta instrukcja krok po kroku, jak osadzić darmowy Kalkulator Snu na swojej stronie lub blogu za pomocą prostego kodu HTML.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

// Page component for /dodaj-kalkulator-snu, renders the instructions and FAQ
export default function AddCalculatorPage() {
  return <CalculatorInstructions />;
}
