'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import surface from '@/components/layout/brand-surface.module.css';
import { getBookIcon, getCategoryColor } from '@/lib/config/category-colors';
import { useAppDataStore } from '@/lib/stores/app-data-store';
import { HOME_CONTENT } from './home-content';
import styles from './books-gallery-section.module.css';

const { books: content } = HOME_CONTENT;
const subjectLabels: Record<string, string> = {
  'ברכות מהחיים': 'ברכות',
  'חיים של תפילה': 'תפילה',
  'פותחים שולחן שבת': 'שבת',
};

function bookDisplay(name: string) {
  const numbered = name.match(/^שאלות מהחיים\s+([1-8])\s*[-–—־]\s*(.+)$/);
  if (!numbered) return { description: name, label: subjectLabels[name] };
  return {
    description: numbered[2].replace(/(^|[\s,])(ו?)(?:הלכות|דיני)\s+/g, '$1$2'),
    label: `${content.numberedBookPrefix} ${numbered[1]}`,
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
                const { description, label } = bookDisplay(book.name);
                const Icon = getBookIcon(book.name);
                return (
                  <li key={book.id}>
                    <Link
                      href={{ pathname: '/search', query: { bookId: book.id } }}
                      aria-label={book.name}
                      className={`${styles.book} ${getCategoryColor(index).bg}`}
                    >
                      {book.coverUrl
                        ? <Image src={book.coverUrl} alt="" width={72} height={108} className={styles.cover} />
                        : <span className={styles.fallback}><Icon aria-hidden="true" /></span>}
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
