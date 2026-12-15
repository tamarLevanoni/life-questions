'use client';

import type { CSSProperties } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { getBookIcon } from '@/lib/config/category-colors';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { HOME_CONTENT } from './home-content';
import styles from './books-shop-section.module.css';

const { shop } = HOME_CONTENT;

export function BooksShopSection() {
  const books = useAppDataStore(state => state.books);
  const sortedBooks = [...books].sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <section aria-labelledby="home-shop-title" className={`${surface.section} ${styles.section}`}>
      <div className={`${surface.container} ${styles.layout}`}>
        <div>
          <span className={`${surface.eyebrow} ${styles.eyebrow}`}>{shop.eyebrow}</span>
          <h2 id="home-shop-title" className={styles.title}>{shop.titleLines[0]}<br />{shop.titleLines[1]}</h2>
          <p className={styles.lead}>{shop.description}</p>
          <dl className={styles.facts}>
            {[
              ...(books.length ? [{ value: books.length, label: shop.booksLabel }] : []),
              shop.stories,
              shop.topics,
            ].map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd><b dir="ltr">{value}</b></dd>
              </div>
            ))}
          </dl>
          <Button asChild className={surface.action}>
            <a href={shop.cta.href} target="_blank" rel="noopener noreferrer">{shop.cta.label}</a>
          </Button>
        </div>
        {sortedBooks.length > 0 && (
          <div className={styles.ringStage} aria-hidden="true">
            <div className={styles.floor} />
            <div className={styles.ring} style={{ '--book-step': `${360 / sortedBooks.length}deg` } as CSSProperties}>
              {sortedBooks.map((book, index) => {
                const Icon = getBookIcon(book.name);
                return (
                  <div key={book.id} className={styles.ringItem} style={{ '--book-index': index } as CSSProperties}>
                    {book.coverUrl
                      ? <Image src={book.coverUrl} alt="" width={120} height={180} />
                      : <div className={styles.coverFallback}><Icon /></div>}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
