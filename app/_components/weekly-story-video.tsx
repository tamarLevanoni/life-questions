'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { getYouTubePlayerUrl, getYouTubeThumbnail } from '@/lib/youtube';
import { HOME_CONTENT } from './home-content';
import { MotionScene } from './motion-scene';
import styles from './weekly-story-video.module.css';

const { playLabel } = HOME_CONTENT.weeklyStory;

export function WeeklyStoryVideo({ url, title, posterUrl }: { url: string; title: string; posterUrl: string | null }) {
  const [started, setStarted] = useState(false);
  const [failedPosters, setFailedPosters] = useState<string[]>([]);
  const focusOnStart = useRef(false);

  // Next.js can keep the home page mounted after the reader leaves it.
  useLayoutEffect(() => () => setStarted(false), []);

  const embedUrl = getYouTubePlayerUrl(url, { autoplay: true });
  if (!embedUrl) return null;

  const poster = [getYouTubeThumbnail(url), posterUrl].find(src => src && !failedPosters.includes(src));

  return (
    <MotionScene>
      <div className={styles.player}>
        {started ? (
          <iframe
            ref={frame => {
              if (frame && focusOnStart.current) {
                focusOnStart.current = false;
                frame.focus({ preventScroll: true });
              }
            }}
            src={embedUrl}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className={styles.poster}
            onClick={() => {
              focusOnStart.current = true;
              setStarted(true);
            }}
          >
            {poster && (
              <Image
                key={poster}
                unoptimized
                src={poster}
                alt=""
                fill
                sizes="(max-width: 1020px) calc(100vw - 90px), 43vw"
                onError={() => setFailedPosters(urls => [...urls, poster])}
              />
            )}
            <span className={styles.play}><Play aria-hidden="true" />{playLabel}</span>
          </button>
        )}
      </div>
    </MotionScene>
  );
}
