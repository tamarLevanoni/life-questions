import Link from 'next/link';
import type { ComponentProps } from 'react';
import styles from './brand-shell.module.css';

export function BrandLink({ onNavigate }: Pick<ComponentProps<typeof Link>, 'onNavigate'>) {
  return (
    <Link href="/" className={styles.brand} onNavigate={onNavigate}>
      <span className={styles.logo} aria-hidden="true" />
      <span className={styles.brandName}>שאלות מהחיים</span>
    </Link>
  );
}
