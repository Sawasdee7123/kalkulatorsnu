// Import the main content component for the Learn page
import LearnContent from './LearnContent';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical URL for the Learn page
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/naucz-sie-lepiej-spac'),
  title: 'Naucz się lepiej spać: wskazówki, cykle i kompletny przewodnik | Kalkulator Snu',
  description:
    'Popraw jakość odpoczynku dzięki kompletnemu przewodnikowi: higiena snu, cykle snu, zapotrzebowanie na sen według wieku oraz praktyczne wskazówki na głębszy sen.',

  openGraph: {
    title:
      'Naucz się lepiej spać: wskazówki, cykle i kompletny przewodnik | Kalkulator Snu',
    description:
      'Popraw jakość odpoczynku dzięki kompletnemu przewodnikowi: higiena snu, cykle snu, zapotrzebowanie na sen według wieku oraz praktyczne wskazówki na głębszy sen.',
    url: 'https://kalkulatorsnu.com/naucz-sie-lepiej-spac',
    images: [
      {
        url: 'https://kalkulatorsnu.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kalkulator Snu',
      },
    ],
    siteName: 'Kalkulator Snu',
    type: 'article', // You can also use 'website' but 'article' is often more accurate for guides
  },

  twitter: {
    card: 'summary_large_image',
    title:
      'Naucz się lepiej spać: wskazówki, cykle i kompletny przewodnik | Kalkulator Snu',
    description:
      'Popraw jakość odpoczynku dzięki kompletnemu przewodnikowi: higiena snu, cykle snu, zapotrzebowanie na sen według wieku oraz praktyczne wskazówki na głębszy sen.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

// Page component for /naucz-sie-lepiej-spac, renders the LearnContent component
export default function LearnPage() {
  return <LearnContent />;
}
