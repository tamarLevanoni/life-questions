'use client';

import { createElement, useState } from 'react';
import Image from 'next/image';
import { getBookIcon } from '@/lib/config/category-colors';
import type { Book } from '@/lib/schemas';
import cover1 from '@/public/images/home/book-covers/1.webp';
import cover2 from '@/public/images/home/book-covers/2.webp';
import cover3 from '@/public/images/home/book-covers/3.webp';
import cover4 from '@/public/images/home/book-covers/4.webp';
import cover5 from '@/public/images/home/book-covers/5.webp';
import cover6 from '@/public/images/home/book-covers/6.webp';
import cover7 from '@/public/images/home/book-covers/7.webp';
import cover8 from '@/public/images/home/book-covers/8.webp';
import coverBrachot from '@/public/images/home/book-covers/brachot.webp';
import coverShabbat from '@/public/images/home/book-covers/shabbat.webp';
import coverTfila from '@/public/images/home/book-covers/tfila.webp';
import styles from './book-cover.module.css';

// Static imports give each cover a new cache key when its artwork changes.
const transparentCovers = new Map([
  ['1', cover1], ['2', cover2], ['3', cover3], ['4', cover4],
  ['5', cover5], ['6', cover6], ['7', cover7], ['8', cover8],
  ['brachot', coverBrachot], ['shabbat', coverShabbat], ['tfila', coverTfila],
]);

function transparentCoverUrl(source: string | null) {
  const name = source?.match(/^https:\/\/res\.cloudinary\.com\/dasrirtzp\/image\/upload\/(?:v\d+\/)?stories-app\/books-images\/([a-z0-9]+)_cover\.png(?:[?#].*)?$/)?.[1];
  return name ? transparentCovers.get(name)?.src ?? null : null;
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
