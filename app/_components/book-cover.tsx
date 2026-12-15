'use client';

import { createElement, useState } from 'react';
import Image from 'next/image';
import { getBookIcon } from '@/lib/config/category-colors';
import type { Book } from '@/lib/schemas';
import styles from './book-cover.module.css';

function transparentCoverUrl(source: string | null) {
  const match = source?.match(/^https:\/\/res\.cloudinary\.com\/dasrirtzp\/image\/upload\/(?:v\d+\/)?stories-app\/books-images\/([1-8]|brachot|tfila|shabbat)_cover\.png(?:[?#].*)?$/);
  return match ? `/images/home/book-covers/${match[1]}.webp` : null;
}

export function BookCover({ book, sizes, className }: { book: Book; sizes: string; className: string }) {
  const [failedUrls, setFailedUrls] = useState<string[]>([]);
  const coverUrl = [transparentCoverUrl(book.coverUrl), book.coverUrl]
    .find(url => url && !failedUrls.includes(url));

  return (
    <span aria-hidden="true" className={`${styles.cover} ${className}`}>
      {coverUrl ? (
        <Image key={coverUrl} src={coverUrl} alt="" fill sizes={sizes} onError={() => setFailedUrls(urls => [...urls, coverUrl])} />
      ) : (
        <span className={styles.fallback}>{createElement(getBookIcon(book.name))}</span>
      )}
    </span>
  );
}
