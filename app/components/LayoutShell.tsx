// app/components/LayoutShell.tsx
'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
// import Footer from './Footer'; // ← remove this
// import CookieConsentBanner from './CookieConsentBanner';  // Cookies Consent Form Commented out, using Google AdSense one

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWidget = pathname.startsWith('/widget'); // match AppBody logic

  return (
    <>
      {!isWidget && <Header />}

      {/* CookieConsentBanner disabled (handled by Google CMP) */}
      {/* {!isWidget && <CookieConsentBanner />} */}

      {children}
      {/* Footer removed — AppBody is the single source of truth */}
    </>
  );
}
