'use client';

import styles from './page.module.css';
import SleepCalculator from './components/SleepCalculator';

/**
 * HomeClient component
 * - Renders the main homepage content for the Sleep Calculator
 * - Displays title, description, and embeds the calculator
 * - Polish version for kalkulatorsnu.com (comments remain in English)
 */
export default function HomeClient() {
  return (
    <main
      className="main-style"
      aria-label="Strona główna Kalkulatora Snu"
      style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      {/* Page title */}
      <h1 className={styles.title}>Oblicz swoje cykle snu i obudź się wypoczęty</h1>

      {/* Page description */}
      <p className={styles.description}>
        Dowiedz się, o której godzinie najlepiej zasnąć lub się obudzić, aby zakończyć zdrowe cykle snu.
        Nasz kalkulator snu pomoże Ci poprawić jakość odpoczynku i samopoczucie.
      </p>

      {/* Main calculator component */}
      <SleepCalculator />
    </main>
  );
}
