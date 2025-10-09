// Import the WidgetClient component (the actual calculator widget UI)
import WidgetClient from './WidgetClient';

// Import Metadata type from Next.js for static site metadata
import type { Metadata } from 'next';

// Static metadata for SEO and search engine control (prevents indexing, sets canonical, etc.)
// NOTE: This is the **Polish** version for kalkulatorsnu.com.
// Keep comments/explanations in English, but public-facing text and domains in Polish.
export const metadata: Metadata = {
  title: 'Kalkulator Snu – Widżet',
  description: 'Osadzany kalkulator snu pomagający zaplanować cykle snu.',
  robots: {
    index: false,   // Don't index this widget page
    follow: true,   // Allow following links
    nocache: true,  // Prevent caching
    googleBot: {
      index: false,
      follow: true,
      noimageindex: true,       // Don't index images
      'max-video-preview': -1,  // No video preview
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://kalkulatorsnu.com/', // Canonical points to main Polish site
  },
};

// Page component for the embeddable widget (centers the WidgetClient on the page)
export default function WidgetPage() {
  return (
    <div
      style={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'transparent',
        padding: '2rem 1rem', // Horizontal spacing on mobile
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '390px', // Prevent overflow on small screens
        }}
      >
        <WidgetClient />
      </div>
    </div>
  );
}
