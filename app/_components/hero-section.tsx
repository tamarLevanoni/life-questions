import { BookOpen, Gift, Scale, Search, Video } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import surface from '@/components/layout/brand-surface.module.css';
import { MAX_SEARCH_QUERY_LENGTH } from '@/lib/schemas/search';
import { HeroArt } from './hero-art';
import { HOME_CONTENT } from './home-content';
import styles from './hero-section.module.css';

const { hero } = HOME_CONTENT;
const offerIcons = [BookOpen, Video, Scale, Gift];

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="home-title">
      <div className={`${surface.container} ${styles.layout}`}>
        <div className={styles.copy}>
          <h1 id="home-title" className={styles.title}>
            <span className={styles.firstLine}>{hero.titleLines[0]}</span>
            {' '}
            <span className={styles.secondLine}>
              {hero.titleLines[1]}
              <svg className={styles.underline} viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M398 14 C330 30 290 2 230 14 S120 28 70 12 S12 8 2 20" />
              </svg>
            </span>
          </h1>
          <p className={styles.description}>{hero.descriptionLead}<strong>{hero.descriptionHighlight}</strong>{hero.descriptionRest}</p>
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
        <HeroArt />
      </div>
    </section>
  );
}
