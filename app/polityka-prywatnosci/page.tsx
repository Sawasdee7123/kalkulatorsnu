// Import the main content component for the Privacy Policy page
import PrivacyContent from './PrivacyContent';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical URL for the Privacy Policy page
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/polityka-prywatnosci'),
  title: 'Polityka prywatności | Kalkulator Snu',
  description:
    'Przeczytaj politykę prywatności Kalkulatora Snu i dowiedz się, jak chronimy Twoje dane osobowe oraz informacje podczas korzystania z naszego darmowego narzędzia.',

  openGraph: {
    title: 'Polityka prywatności | Kalkulator Snu',
    description:
      'Przeczytaj politykę prywatności Kalkulatora Snu i dowiedz się, jak chronimy Twoje dane osobowe oraz informacje podczas korzystania z naszego darmowego narzędzia.',
    url: 'https://kalkulatorsnu.com/polityka-prywatnosci',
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
    title: 'Polityka prywatności | Kalkulator Snu',
    description:
      'Przeczytaj politykę prywatności Kalkulatora Snu i dowiedz się, jak chronimy Twoje dane osobowe oraz informacje podczas korzystania z naszego darmowego narzędzia.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

// Page component for /polityka-prywatnosci, renders the PrivacyContent component
export default function PrivacyPolicyPage() {
  return <PrivacyContent />;
}
