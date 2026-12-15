'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import surface from '@/components/layout/brand-surface.module.css';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { HOME_CONTENT } from './home-content';
import { MotionScene } from './motion-scene';
import styles from './story-examples-list.module.css';

const { examples } = HOME_CONTENT;

function BookPage({ className }: { className: string }) {
  return (
    <div className={`${styles.page} ${className}`}>
      <div className={styles.text}><i /><i /><i /></div>
    </div>
  );
}

function FloatingBook() {
  const [pageTurn, setPageTurn] = useState(0);

  return (
    <div className={styles.bookStage} aria-hidden="true">
      <div className={styles.bookFloat}>
        <div
          className={styles.book}
          onPointerEnter={event => {
            if (event.pointerType !== 'touch' && event.buttons === 0) setPageTurn(turn => turn + 1);
          }}
        >
          <div className={styles.cover} />
          <div className={styles.block} />
          <BookPage className={styles.rightPage} />
          <BookPage className={styles.leftPage} />
          {pageTurn > 0 && <BookPage key={pageTurn} className={styles.turningPage} />}
        </div>
        <div className={styles.shadow} />
      </div>
    </div>
  );
}

export function StoryExamplesList() {
  const stories = useAppDataStore(state => state.featuredStories);
  const [highlightedStep, setHighlightedStep] = useState(0);

  return (
    <section id="featured" aria-labelledby="home-examples-title" className={`${surface.section} scroll-mt-[calc(var(--site-header-height)+1rem)]`}>
      <div className={`${surface.container} ${styles.layout}`}>
        <div>
          <span className={surface.eyebrow}>{examples.eyebrow}</span>
          <div className={styles.heading}>
            <h2 id="home-examples-title">{examples.title}</h2>
            <p>{examples.description}</p>
          </div>
          <ol className={styles.steps}>
            {examples.steps.map(({ title, description }, index) => (
              <li key={title}>
                <button
                  type="button"
                  className={styles.step}
                  aria-pressed={highlightedStep === index}
                  onClick={() => setHighlightedStep(index)}
                >
                  <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                  <span>
                    <strong>{title}</strong>
                    <small>{description}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
        {stories.length > 0 && (
          <MotionScene>
            <div className={styles.scene}>
              <FloatingBook />
              {stories.slice(0, 3).map((story, index) => {
                const titleId = `home-example-title-${index}`;
                const topicId = `home-example-topic-${index}`;
                return (
                  <article key={story.id} className={styles.card}>
                    <Link href={`/story/${story.id}`} className={styles.cardLink} aria-labelledby={titleId} aria-describedby={topicId}>
                      <ArrowLeft className={styles.cardArrow} aria-hidden="true" />
                      <div className={styles.cardCopy}>
                        <span className={styles.cardTopic} id={topicId}>{story.topic.name}</span>
                        <h3 id={titleId}>{story.title}</h3>
                        <p>{story.legalQuestion}</p>
                      </div>
                      {story.imageUrl && (
                        <span className={styles.thumbnail}>
                          <Image
                            src={story.imageUrl}
                            alt=""
                            fill
                            sizes="(max-width: 720px) 64px, 84px"
                            unoptimized={!story.imageUrl.startsWith('https://res.cloudinary.com/')}
                          />
                        </span>
                      )}
                    </Link>
                  </article>
                );
              })}
            </div>
          </MotionScene>
        )}
      </div>
    </section>
  );
}
