'use client';

import { useSyncExternalStore } from 'react';

const formatYear = new Intl.DateTimeFormat('he-IL', { year: 'numeric', timeZone: 'Asia/Jerusalem' });
const subscribe = () => () => {};
const getServerYear = () => '';
const getDisplayYear = () => formatYear.format(new Date());

export function CopyrightYear() {
  // Read the year after hydration so the cached HTML stays independent of the build date.
  return useSyncExternalStore(subscribe, getDisplayYear, getServerYear);
}
