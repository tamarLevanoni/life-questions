import { BrandLink } from './brand-link';
import styles from './brand-shell.module.css';
import surface from './brand-surface.module.css';

export function AppHeaderSkeleton() {
  return (
    <header className={`${surface.surface} ${styles.header}`}>
      <div className={`${surface.container} ${styles.headerRow}`}>
        <BrandLink />
        <span className={styles.authSkeleton} aria-hidden="true" />
      </div>
    </header>
  );
}
