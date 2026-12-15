'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SHOP_URL } from '@/lib/config/shop';
import { BrandLink } from './brand-link';
import { HeaderAuthMobile } from './header-auth-mobile';
import styles from './brand-shell.module.css';
import surface from './brand-surface.module.css';

// The session can resolve before this header hydrates. Keep the auth control out of server HTML.
const HeaderAuthDesktop = dynamic(
  () => import('./header-auth-desktop').then((module) => module.HeaderAuthDesktop),
  { ssr: false, loading: () => <span className={styles.authSkeleton} aria-hidden="true" /> },
);

const navLinks = [
  { href: '/search', label: 'חיפוש סיפורים' },
  { href: '/about', label: 'אודות' },
  { href: '/contact', label: 'צור קשר' },
];

function NavigationLinks({ pathname, onNavigate }: { pathname: string; onNavigate?: () => void }) {
  return navLinks.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? 'page' : undefined}
      onNavigate={onNavigate}
    >
      {label}
    </Link>
  ));
}

function ShopLink({ onClick }: { onClick?: () => void }) {
  return (
    <Button asChild className={styles.shopButton}>
      <a href={SHOP_URL} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        <ShoppingBag aria-hidden="true" />
        לחנות הספרים
      </a>
    </Button>
  );
}

function MobileNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  function closeAndRestoreFocus() {
    trigger.current?.focus({ preventScroll: true });
    setOpen(false);
  }

  return (
    <div
      className={styles.mobile}
      onKeyDown={(event) => {
        if (open && event.key === 'Escape') {
          event.preventDefault();
          closeAndRestoreFocus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <Button
        ref={trigger}
        type="button"
        variant="ghost"
        size="icon"
        className={styles.menuButton}
        aria-label="תפריט"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(!open)}
      >
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </Button>

      <div id={menuId} hidden={!open} className={styles.mobileMenu}>
        {open && (
          <div className={surface.container}>
            <nav aria-label="ניווט ראשי" className={styles.mobileNav}>
              <NavigationLinks pathname={pathname} onNavigate={closeAndRestoreFocus} />
            </nav>
            <div className={styles.mobileActions}>
              <ShopLink onClick={closeAndRestoreFocus} />
              <HeaderAuthMobile onClose={closeAndRestoreFocus} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className={`${surface.surface} ${styles.header}`}>
      <div className={`${surface.container} ${styles.headerRow}`}>
        <BrandLink onNavigate={() => {
          if (pathname === '/') {
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
          }
        }} />
        <nav aria-label="ניווט ראשי" className={styles.nav}>
          <NavigationLinks pathname={pathname} />
        </nav>
        <div className={styles.actions}>
          <ShopLink />
          <HeaderAuthDesktop />
        </div>
        <MobileNavigation key={pathname} pathname={pathname} />
      </div>
    </header>
  );
}
