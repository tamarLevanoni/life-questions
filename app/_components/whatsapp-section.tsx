import { ArrowLeft, CircleCheckBig, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HOME_CONTENT } from './home-content';
import cards from './weekly-community.module.css';
import { WhatsAppPhone } from './whatsapp-phone';
import styles from './whatsapp-section.module.css';

const { whatsapp } = HOME_CONTENT;

export function WhatsAppSection({ className }: { className?: string }) {
  return (
    <section id="whatsapp" aria-labelledby="home-whatsapp-title" className={cn(cards.card, styles.section, 'scroll-mt-[calc(var(--site-header-height)+1rem)]', className)}>
      <div className={styles.layout}>
        <div>
          <span className={styles.eyebrow}>
            <MessageCircle aria-hidden="true" />
            {whatsapp.eyebrow}
          </span>
          <h2 id="home-whatsapp-title" className={styles.title}>
            {whatsapp.titleLines[0]}<br /><em>{whatsapp.titleLines[1]}</em>
          </h2>
          <p className={styles.lead}>{whatsapp.description}</p>
          <ul className={styles.perks}>
            {whatsapp.points.map(point => (
              <li key={point}>
                <CircleCheckBig className={styles.perkCheck} aria-hidden="true" />
                <strong>{point}</strong>
              </li>
            ))}
          </ul>
          <div className={styles.actions}>
            {whatsapp.ctas.map(({ label, href }, index) => (
              <Button key={href} asChild className={cn(cards.link, index === 0 && styles.joinPrimary)}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {label}
                  <ArrowLeft aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        </div>
        <WhatsAppPhone />
      </div>
    </section>
  );
}
