import Link from 'next/link';
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_WHATSAPP_URL } from '@/lib/config/contact';
import { SHOP_URL } from '@/lib/config/shop';
import { TEACHERS_GROUP_URL, WHATSAPP_GROUP_URL } from '@/lib/config/whatsapp';
import { BrandLink } from './brand-link';
import { CopyrightYear } from './copyright-year';
import styles from './brand-shell.module.css';
import surface from './brand-surface.module.css';

const siteLinks = [
  { href: '/', label: 'דף הבית' },
  { href: '/search', label: 'חיפוש סיפורים' },
  { href: '/weekly-question', label: 'השאלה השבועית' },
  { href: '/about', label: 'אודות' },
  { href: '/profile', label: 'אזור אישי' },
];

const externalLinks = [
  { href: SHOP_URL, label: 'חנות הספרים' },
  { href: WHATSAPP_GROUP_URL, label: 'הקבוצה הכללית בוואטסאפ' },
  { href: TEACHERS_GROUP_URL, label: 'קבוצת המורים בוואטסאפ' },
];

const legalLinks = [
  { href: '/privacy', label: 'מדיניות פרטיות' },
  { href: '/terms', label: 'תנאי שימוש' },
  { href: '/accessibility', label: 'הצהרת נגישות' },
];

export function Footer() {
  return (
    <footer className={`${surface.surface} ${styles.footer}`}>
      <div className={surface.container}>
        <div className={styles.columns}>
          <div>
            <BrandLink />
            <p className={styles.about}>
              לומדים הלכה מתוך החיים. סיפורים, שאלות ומקורות מתוך ספרי הרב איתן שנרב. בחינם, לכולם.
            </p>
          </div>
          <nav aria-labelledby="footer-site-heading">
            <h2 id="footer-site-heading">באתר</h2>
            <ul>
              {siteLinks.map(({ href, label }) => (
                <li key={href}>
                  {href === '/profile' ? <a href={href}>{label}</a> : <Link href={href}>{label}</Link>}
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-more-heading">
            <h2 id="footer-more-heading">עוד</h2>
            <ul>
              {externalLinks.map(({ href, label }) => (
                <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-contact-heading">
            <h2 id="footer-contact-heading">יצירת קשר</h2>
            <ul>
              <li><Link href="/contact">צור קשר</Link></li>
              <li><a href={CONTACT_WHATSAPP_URL} dir="ltr" target="_blank" rel="noopener noreferrer">{CONTACT_PHONE}</a></li>
              <li><a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a></li>
            </ul>
          </nav>
        </div>

        <nav aria-label="מסמכים משפטיים ונגישות" className={styles.legal}>
          {legalLinks.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className={styles.copyright}>
          <span>שאלות מהחיים © <CopyrightYear /> הרב איתן שנרב</span>
          <span>כל הזכויות שמורות</span>
          <span className={styles.credit}>
            אפיון ועיצוב:{' '}
            <a href="https://dmeyer.co/" target="_blank" rel="noopener noreferrer">דורון מאיר</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
