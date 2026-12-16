'use client';

import Image from 'next/image';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { HOME_CONTENT } from './home-content';
import { MotionScene } from './motion-scene';
import styles from './whatsapp-section.module.css';

const { chat } = HOME_CONTENT.whatsapp;

export function WhatsAppPhone() {
  const story = useAppDataStore(state => state.weeklyStory);

  return (
    <MotionScene>
      <figure className={styles.phone} aria-label="המחשה של שיחה בקבוצת המורים">
        <div className={styles.screen}>
          <div className={styles.chatHeader}>
            <div className={styles.avatar} aria-hidden="true" />
            <div>
              <b>{chat.name}</b>
              <small>{chat.description}</small>
            </div>
          </div>
          <ul className={styles.chat}>
            {chat.messages.map(({ author, text }, index) => (
              <li key={text} className={`${styles.message} ${author === 'teacher' ? styles.teacher : ''}`}>
                {text}
                {index === 0 && story && (
                  <div className={styles.preview}>
                    {story.imageUrl && (
                      <span className={styles.previewImage}>
                        <Image
                          src={story.imageUrl}
                          alt=""
                          fill
                          sizes="26px"
                          unoptimized={!story.imageUrl.startsWith('https://res.cloudinary.com/')}
                        />
                      </span>
                    )}
                    <strong>{story.title}</strong>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </figure>
    </MotionScene>
  );
}
