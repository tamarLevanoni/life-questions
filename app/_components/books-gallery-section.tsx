'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { getCategoryColor } from '@/lib/config/category-colors';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { BookCover } from './book-cover';
import { HOME_CONTENT } from './home-content';
import styles from './books-gallery-section.module.css';

const { books: content } = HOME_CONTENT;
const subjectVolumes: Record<string, { label: string; volume: string }> = {
  'ברכות מהחיים': { label: 'ברכות', volume: 'brachot' },
  'חיים של תפילה': { label: 'תפילה', volume: 'tfila' },
  'פותחים שולחן שבת': { label: 'שבת', volume: 'shabbat' },
};

function bookDisplay(name: string) {
  const numbered = name.match(/^שאלות מהחיים\s+([1-8])\s*[-–—־]\s*(.+)$/);
  if (!numbered) return {
    description: name,
    label: subjectVolumes[name]?.label,
    volume: subjectVolumes[name]?.volume,
  };
  return {
    description: numbered[2].replace(/(^|[\s,])(ו?)(?:הלכות|דיני)\s+/g, '$1$2'),
    label: `${content.numberedBookPrefix} ${numbered[1]}`,
    volume: numbered[1],
  };
}

export function BooksGallerySection() {
  const books = useAppDataStore(state => state.books);
  const sortedBooks = [...books].sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <section aria-labelledby="home-books-title" className={surface.section}>
      <div className={surface.container}>
        <div className={surface.sectionHeading}>
          <div>
            <span className={surface.eyebrow}>{content.eyebrow}</span>
            <h2 id="home-books-title">{content.title}</h2>
            <p>{content.description}</p>
          </div>
        </div>
        {sortedBooks.length > 0 && (
          <>
            <ul className={styles.shelf}>
              {sortedBooks.map((book, index) => {
                const { description, label, volume } = bookDisplay(book.name);
                return (
                  <li key={book.id}>
                    <Link
                      href={{ pathname: '/search', query: { bookId: book.id } }}
                      aria-label={book.name}
                      className={volume ? styles.book : `${styles.book} ${getCategoryColor(index).bg}`}
                      data-volume={volume}
                    >
                      <BookCover book={book} sizes="(max-width: 1020px) 62px, 72px" className={styles.cover} />
                      <span className={styles.description}>{description}</span>
                      {label && <span className={styles.label}>{label}</span>}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className={styles.plank} aria-hidden="true" />
          </>
        )}
        <div className={styles.sourceSearch}>
          <div>
            <h3>{content.sourceTitle}</h3>
            <p>{content.sourceDescription}</p>
          </div>
          <Button asChild className={`${surface.action} ${surface.outlineAction}`}>
            <Link href={content.sourceCta.href}>{content.sourceCta.label}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
