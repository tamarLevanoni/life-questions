import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { HOME_CONTENT } from './home-content';
import styles from './whatsapp-section.module.css';

const { whatsapp } = HOME_CONTENT;

export function WhatsAppSection() {
  return (
    <section id="whatsapp" aria-labelledby="home-whatsapp-title" className={`${surface.section} ${styles.section} scroll-mt-[calc(var(--site-header-height)+1rem)]`}>
      <div className={`${surface.container} ${styles.layout}`}>
        <div>
          <span className={`${surface.eyebrow} ${styles.eyebrow}`}>{whatsapp.eyebrow}</span>
          <h2 id="home-whatsapp-title" className={styles.title}>
            {whatsapp.titleLines[0]}<br /><em>{whatsapp.titleLines[1]}</em>
          </h2>
          <p className={styles.lead}>{whatsapp.description}</p>
          <ul className={styles.perks}>{whatsapp.points.map(point => <li key={point}>{point}</li>)}</ul>
          <div className={styles.actions}>
            {whatsapp.ctas.map(({ label, href }, index) => (
              <Button key={href} asChild className={`${surface.action} ${index === 0 ? styles.primary : `${surface.outlineAction} ${styles.secondary}`}`}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </Button>
            ))}
          </div>
        </div>
        <figure className={styles.phone}>
          <div className={styles.screen}>
            <div className={styles.chatHeader}>
              <div className={styles.avatar} aria-hidden="true" />
              <div>
                <b>{whatsapp.chat.name}</b>
                <small>{whatsapp.chat.description}</small>
              </div>
            </div>
            <ul className={styles.chat}>
              {whatsapp.chat.messages.map(({ author, text }) => (
                <li key={text} className={`${styles.message} ${author === 'teacher' ? styles.teacher : ''}`}>{text}</li>
              ))}
            </ul>
          </div>
          <figcaption className={styles.caption}>המחשה של שיחה בקבוצת המורים</figcaption>
        </figure>
      </div>
    </section>
  );
}
