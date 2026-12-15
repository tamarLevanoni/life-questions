import Image from 'next/image';
import { HOME_CONTENT } from './home-content';
import { MotionScene } from './motion-scene';
import styles from './hero-art.module.css';

const { illustration, stamp } = HOME_CONTENT.hero;
const sparks = [0, 1, 2, 3, 4, 5, 6];

export function HeroArt() {
  return (
    <MotionScene className={styles.art}>
      <div className={styles.illustration}>
        <div className={styles.halo} aria-hidden="true" />
        <Image
          src="/images/home/hero-boy-book.webp"
          alt="נער לומד מספר פתוח"
          width={1000}
          height={1094}
          sizes="(max-width: 500px) calc(100vw - 40px), (max-width: 1020px) 460px, (max-width: 1100px) 43vw, 490px"
          preload
        />
        <div className={styles.sparks} aria-hidden="true">
          {sparks.map(index => <i key={index} />)}
        </div>
        <div className={styles.annotations} aria-hidden="true">
          <div className={`${styles.note} ${styles.storyNote}`}>
            {illustration.story}
          </div>
          <svg className={`${styles.arrow} ${styles.storyArrow}`} viewBox="0 0 100 50" aria-hidden="true">
            <path strokeDasharray="4 6" d="M4 34C29 3 68 4 94 29" />
            <path d="m84 29 12 1-3-11" />
          </svg>
          <div className={`${styles.note} ${styles.lawNote}`}>
            <small>{illustration.law.lead}</small>{' '}
            <strong>{illustration.law.emphasis}</strong>
          </div>
          <svg className={`${styles.arrow} ${styles.lawArrow}`} viewBox="0 0 100 50" aria-hidden="true">
            <path strokeDasharray="4 6" d="M96 45C57 44 31 31 10 7" />
            <path d="m8 19 1-13 13 3" />
          </svg>
        </div>
        <div className={styles.stamp}>
          <svg viewBox="0 0 140 140" aria-hidden="true">
            <path id="home-stamp-ring" d="M70 126a56 56 0 1 1 0-112 56 56 0 1 1 0 112" fill="none" />
            <text textAnchor="middle"><textPath href="#home-stamp-ring" startOffset="50%">{stamp.ring}</textPath></text>
          </svg>
          <b><small>{stamp.small}</small>{stamp.label}</b>
          <span className="sr-only">{stamp.ring}</span>
        </div>
      </div>
    </MotionScene>
  );
}
