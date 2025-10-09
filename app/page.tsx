import type { Metadata } from 'next';
import HomeClient from './HomeClient';
import { alternatesForPlPath } from './components/hreflang';

/**
 * Generates localized metadata for the homepage.
 * Uses Polish hreflang alternates mapping.
 */
export const generateMetadata = (): Metadata => ({
  alternates: alternatesForPlPath('/'),
});

/**
 * Page component for the Polish homepage.
 * Renders the main HomeClient (sleep calculator UI).
 */
export default function Page() {
  return <HomeClient />;
}
