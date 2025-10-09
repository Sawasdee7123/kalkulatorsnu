// app/components/LayoutShell.tsx
'use client';

import { usePathname } from 'next/navigation';
import Header from './Header';
// import Footer from './Footer'; // ← remove this
import CookieConsentBanner from './CookieConsentBanner';

export default function LayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isWidget = pathname.startsWith('/widget'); // match AppBody logic

  return (
    <>
      {!isWidget && <Header />}
      {!isWidget && <CookieConsentBanner />}
      {children}
      {/* Footer removed — AppBody is the single source of truth */}
    </>
  );
}
