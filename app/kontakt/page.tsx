// Import the main content component for the Contact page
import ContactContent from './ContactContent';

import { alternatesForPlPath } from '../components/hreflang';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO, Open Graph, Twitter Card, and canonical URL for the Contact page (Polish version)
export const metadata: Metadata = {
  alternates: alternatesForPlPath('/kontakt'),
  title: 'Kontakt | Kalkulator Snu',
  description: 'Masz pytania lub sugestie? Skontaktuj się z zespołem Kalkulatora Snu.',

  openGraph: {
    title: 'Kontakt | Kalkulator Snu',
    description: 'Masz pytania lub sugestie? Skontaktuj się z zespołem Kalkulatora Snu.',
    url: 'https://kalkulatorsnu.com/kontakt',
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
    title: 'Kontakt | Kalkulator Snu',
    description: 'Masz pytania lub sugestie? Skontaktuj się z zespołem Kalkulatora Snu.',
    images: ['https://kalkulatorsnu.com/og-image.png'],
  },
};

// Page component for /kontakt, renders the ContactContent component
export default function ContactPage() {
  return <ContactContent />;
}
