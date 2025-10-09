import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import styles from '../page.module.css';
import LanguageSwitcher from './LanguageSwitcher';

const NAV_LINKS = [
  { href: '/', label: 'Kalkulator' },
  { href: '/jak-lepiej-spac', label: 'Jak lepiej spać' },
  { href: '/dodaj-kalkulator-na-swoja-strone', label: 'Dodaj kalkulator na swoją stronę' },
  { href: '/about', label: 'O nas' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (mobileOpen && e.key === "Escape") setMobileOpen(false);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div style={{ position: 'relative' }}>
      <header className={styles.headerWrapper}>
        <div className={styles.brandContainer}>
          <Link href="/" className={styles.logoLink} aria-label="Przejdź do strony głównej">
            <Image
              src="/logo.png"
              alt="Logo Kalkulator Snu"
              width={96}
              height={96}
              priority
              className={styles.logo}
            />
            <span className={styles.title}>Kalkulator Snu</span>
          </Link>
        </div>

        <nav className={styles.navbar} aria-label="Nawigacja główna">
          <div className={styles.navWithLang}>
            <ul className={styles.navLinks}>
              {NAV_LINKS.map(link => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`${styles.navLink} ${isActive ? styles.activeNavLink : ''}`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop only LanguageSwitcher */}
            <div
              className={styles.mobileLanguageSwitcher}
              style={{ display: 'flex', alignItems: 'center', height: '100%', marginTop: '2px' }}
            >
              <LanguageSwitcher />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', marginLeft: 'auto', marginRight: '1rem' }}>
            <button
              className={styles.mobileMenuButton}
              aria-label="Menu"
              onClick={() => setMobileOpen(o => !o)}
            >
              <span className={styles.hamburger}></span>
              <span className={styles.hamburger}></span>
              <span className={styles.hamburger}></span>
            </button>
          </div>

          {mobileOpen && (
            <ul className={styles.mobileNavLinks} role="menu">
              {NAV_LINKS.map(link => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href} role="none">
                    <Link
                      href={link.href}
                      className={`${styles.mobileNavLink} ${isActive ? styles.activeNavLink : ''}`}
                      role="menuitem"
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </nav>
      </header>
    </div>
  );
}
