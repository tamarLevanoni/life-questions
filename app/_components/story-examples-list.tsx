'use client';

import Link from 'next/link';
import { BookOpen, CircleHelp, Lightbulb, ScrollText } from 'lucide-react';
import surface from '@/components/layout/brand-surface.module.css';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { HOME_CONTENT } from './home-content';
import styles from './story-examples-list.module.css';

const { examples } = HOME_CONTENT;
const stepIcons = [BookOpen, CircleHelp, Lightbulb, ScrollText];

export function StoryExamplesList() {
  const stories = useAppDataStore(state => state.featuredStories);

  return (
    <section id="featured" aria-labelledby="home-examples-title" className={`${surface.section} ${styles.section} scroll-mt-[calc(var(--site-header-height)+1rem)]`}>
      <div className={`${surface.container} ${styles.layout}`}>
        <div>
          <span className={surface.eyebrow}>{examples.eyebrow}</span>
          <div className={styles.heading}>
            <h2 id="home-examples-title">{examples.title}</h2>
            <p>{examples.description}</p>
          </div>
          <ul className={styles.steps}>
            {examples.steps.map(({ title, description }, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={title} className={styles.step}>
                  <Icon className={styles.icon} aria-hidden="true" />
                  <b>{title}</b>
                  <p>{description}</p>
                </li>
              );
            })}
          </ul>
        </div>
        {stories.length > 0 && (
          <div className={styles.scene}>
            <div className={styles.bookStage} aria-hidden="true">
              <div className={styles.bookFloat}>
                <div className={styles.book}>
                  <div className={styles.cover} />
                  <div className={styles.block} />
                  <div className={`${styles.page} ${styles.rightPage}`}><div className={styles.text}><i /><i /><i /></div></div>
                  <div className={`${styles.page} ${styles.leftPage}`}><div className={styles.text}><i /><i /><i /></div></div>
                </div>
                <div className={styles.shadow} />
              </div>
            </div>
            {stories.slice(0, 3).map(story => (
              <article key={story.id} className={styles.card}>
                <h3>{story.title}</h3>
                <p>{story.legalQuestion}</p>
                <Link href={`/story/${story.id}`} aria-label={`${examples.answerLabel} – ${story.title}`}>
                  {examples.answerLabel}
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
