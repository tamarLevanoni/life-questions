import Image from 'next/image';
import { BookOpen, CircleHelp, Search, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import surface from '@/components/layout/brand-surface.module.css';
import { MAX_SEARCH_QUERY_LENGTH } from '@/lib/schemas/search';
import { HOME_CONTENT } from './home-content';
import styles from './hero-section.module.css';

const { hero } = HOME_CONTENT;
const offerIcons = [BookOpen, Video, Search, CircleHelp];

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`${surface.container} ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 id="home-title" className={styles.title}>
            <span className={styles.firstLine}>{hero.titleLines[0]}</span>
            {' '}
            <span className={styles.secondLine}>{hero.titleLines[1]}</span>
          </h1>
          <p className={styles.description}>{hero.description}</p>
          <form action="/search" method="get" role="search" className={styles.search}>
            <label htmlFor="home-search-query" className="sr-only">{hero.search.label}</label>
            <Search aria-hidden="true" />
            <Input
              id="home-search-query"
              className={`${surface.field} ${styles.input}`}
              type="search"
              name="q"
              placeholder={hero.search.placeholder}
              maxLength={MAX_SEARCH_QUERY_LENGTH}
              required
            />
            <Button type="submit" className={surface.action}>{hero.search.button}</Button>
          </form>
          <ul className={styles.offers}>
            {hero.offers.map(({ lead, text }, index) => {
              const Icon = offerIcons[index];
              return <li key={lead}><Icon aria-hidden="true" /><span><b dir={index === 0 ? 'ltr' : undefined}>{lead}</b> {text}</span></li>;
            })}
          </ul>
        </div>
        <div className={styles.art}>
          <div className={styles.halo} aria-hidden="true" />
          <Image
            src="/images/home/hero-boy-book.webp"
            alt="נער לומד מספר פתוח"
            width={1000}
            height={1094}
            sizes="(max-width: 540px) 90vw, 490px"
          />
          <div className={styles.stamp}>
            <svg viewBox="0 0 140 140" aria-hidden="true">
              <path id="home-stamp-ring" d="M 70,126 a 56,56 0 1,1 0,-112 a 56,56 0 1,1 0,112" fill="none" />
              <text textAnchor="middle"><textPath href="#home-stamp-ring" startOffset="50%">{hero.stamp.ring}</textPath></text>
            </svg>
            <b><small>{hero.stamp.small}</small>{hero.stamp.label}</b>
            <span className="sr-only">{hero.stamp.ring}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
