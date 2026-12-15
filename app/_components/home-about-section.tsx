import Link from 'next/link';
import surface from '@/components/layout/brand-surface.module.css';
import { HOME_CONTENT } from './home-content';
import styles from './home-about-section.module.css';

const { about, faq } = HOME_CONTENT;

export function HomeAboutSection() {
  return (
    <div className={surface.section}>
      <div className={`${surface.container} ${styles.layout}`}>
        <section aria-labelledby="home-about-title">
          <h2 id="home-about-title" className={surface.eyebrow}>{about.eyebrow}</h2>
          <figure>
            <blockquote className={styles.quote}>{about.quote}</blockquote>
            <figcaption className={styles.signature}><b>{about.author}</b> {about.role}</figcaption>
          </figure>
          <p className={styles.note}>
            {about.description}{' '}
            <Link href={about.cta.href} className={surface.more}>{about.cta.label}</Link>
          </p>
          <p className={styles.approbations}>
            {about.approbationsPrefix}{' '}
            {about.approbations.map((name, index) => (
              <span key={name}>
                {index === 0 ? '' : index === about.approbations.length - 1 ? ' ו' : ', '}<b>{name}</b>
              </span>
            ))}
          </p>
        </section>
        <section aria-labelledby="home-faq-title" className={styles.faq}>
          <h2 id="home-faq-title">{faq.title}</h2>
          {faq.items.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer.map(part => {
                if (typeof part === 'string') return part;
                if (part.href.startsWith('https:')) {
                  return <a key={part.href} href={part.href} className={surface.more} target="_blank" rel="noopener noreferrer">{part.label}</a>;
                }
                return <Link key={part.href} href={part.href} className={surface.more}>{part.label}</Link>;
              })}</p>
            </details>
          ))}
        </section>
      </div>
    </div>
  );
}
