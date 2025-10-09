// Import the main content component for the Terms & Conditions page
import TermsContent from './TermsContent';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical URL for the Terms page
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/regulamin'),
  title: 'Regulamin | Kalkulator Snu',
  description:
    'Przeczytaj regulamin korzystania z Kalkulatora Snu. Poznaj zasady, prawa i obowiązki użytkownika podczas korzystania z naszego darmowego narzędzia.',

  openGraph: {
    title: 'Regulamin | Kalkulator Snu',
    description:
      'Przeczytaj regulamin korzystania z Kalkulatora Snu. Poznaj zasady, prawa i obowiązki użytkownika podczas korzystania z naszego darmowego narzędzia.',
    url: 'https://kalkulatorsnu.com/regulamin',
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
    title: 'Regulamin | Kalkulator Snu',
    description:
      'Przeczytaj regulamin korzystania z Kalkulatora Snu. Poznaj zasady, prawa i obowiązki użytkownika podczas korzystania z naszego darmowego narzędzia.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

export default function TermsPage() {
  return <TermsContent />;
}
