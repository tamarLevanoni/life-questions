import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PageShell } from '@/components/common/page-shell';
import type { UiSearchFilters } from '@/lib/types';
import { SearchView } from './_components/search-view';

export const metadata: Metadata = {
  title: 'חיפוש סיפורים | שאלות מהחיים',
  description: 'מצאו סיפורים לפי מסכת ודף, שולחן ערוך וסימן, ספר או נושא — סננו את המאגר במקום לנחש מילות חיפוש.',
};

async function SearchFromUrl({ searchParams }: PageProps<'/search'>) {
  const { q, bookId, tab } = await searchParams;
  const query = Array.isArray(q) ? q[0] : q;
  const book = Array.isArray(bookId) ? bookId[0] : bookId;
  const initialFilters: UiSearchFilters = { q: query, bookIds: book ? [book] : undefined };
  const initialTab = tab === 'sources' ? 'sources' : 'book-topic';

  return <SearchView key={JSON.stringify([query, book, initialTab])} initialFilters={initialFilters} initialTab={initialTab} />;
}

export default function SearchPage(props: PageProps<'/search'>) {
  return (
    <PageShell fullWidth className="min-h-0">
      <Suspense>
        <SearchFromUrl {...props} />
      </Suspense>
    </PageShell>
  );
}
