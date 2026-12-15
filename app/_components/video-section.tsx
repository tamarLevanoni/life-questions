'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { getYouTubeEmbedUrl } from '@/lib/youtube';
import { HOME_CONTENT } from './home-content';
import styles from './video-section.module.css';

const { weeklyStory: content } = HOME_CONTENT;

export function VideoSection() {
  const story = useAppDataStore(state => state.weeklyStory);
  const book = useAppDataStore(state => state.books.find(item => item.id === story?.bookId));
  const [started, setStarted] = useState(false);

  return (
    <section id="story" aria-labelledby="home-weekly-story-title" className={`${surface.section} ${styles.section} scroll-mt-[calc(var(--site-header-height)+1rem)]`}>
      <div className={surface.container}>
        <div className={surface.sectionHeading}>
          <div>
            <span className={surface.eyebrow}>{content.eyebrow}</span>
            <h2 id="home-weekly-story-title">{content.title}</h2>
          </div>
          <Link href={content.allStories.href} className={surface.more}>{content.allStories.label}</Link>
        </div>
        {story ? (
          <div className={styles.spread}>
            <div className={styles.ribbon} aria-hidden="true" />
            <div className={styles.page}>
              <div className={styles.meta}>
                {book && <span>{book.name}</span>}
                <span>{story.topic.name}</span>
              </div>
              <h3 className={styles.title}>{story.title}</h3>
              <p className={styles.story}>{story.storyBody}</p>
            </div>
            <div className={styles.page}>
              {story.videoUrl && (
                <div className={styles.player}>
                  {started ? (
                    <iframe
                      src={getYouTubeEmbedUrl(story.videoUrl, true)}
                      title={story.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button type="button" className={styles.poster} onClick={() => setStarted(true)}>
                      {story.imageUrl && <Image unoptimized src={story.imageUrl} alt="" fill sizes="(max-width: 1020px) 90vw, 50vw" />}
                      <span className={styles.play}><Play aria-hidden="true" />{content.playLabel}</span>
                    </button>
                  )}
                </div>
              )}
              <p className={styles.question}>{story.legalQuestion}</p>
              <Button asChild className={surface.action}>
                <Link href={`/story/${story.id}`}>{content.answerLabel}</Link>
              </Button>
            </div>
          </div>
        ) : <p className={styles.empty}>סיפור השבוע יתפרסם כאן בקרוב.</p>}
      </div>
    </section>
  );
}
