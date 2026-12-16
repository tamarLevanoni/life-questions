import { test, expect, login, backendRequests } from './fixtures';

test('empty home search opens the search setup', async ({ page, context, request }) => {
  await login(context);
  await page.goto('/');
  await page.getByRole('button', { name: 'מצאו לי סיפור' }).click();

  await expect(page).toHaveURL(url => url.pathname === '/search' && !url.searchParams.get('q'));
  await expect(page.getByRole('tab', { name: 'ספר ונושא' })).toHaveAttribute('aria-selected', 'true');
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search')).toHaveLength(0);
});

test('home audience and book links initialize the right search without submitting sources', async ({ page, context, request }) => {
  await login(context);
  await page.goto('/search?tab=unknown');
  await expect(page.getByRole('tab', { name: 'ספר ונושא' })).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('banner').getByRole('link', { name: 'שאלות מהחיים' }).click();

  const teachers = page.getByRole('tab', { name: 'מורים ומחנכים' });
  await teachers.focus();
  await page.keyboard.press('ArrowLeft');
  const parents = page.getByRole('tab', { name: 'הורים ומשפחות' });
  await expect(parents).toBeFocused();
  await expect(parents).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tabpanel').getByRole('link', { name: 'לסיפור השבוע' }).click();
  await expect(page).toHaveURL('/#story');
  await page.getByRole('tab', { name: 'רבנים ולומדים' }).click();
  await page.getByRole('tabpanel').getByRole('link', { name: 'חיפוש לפי מקור' }).click();
  await expect(page).toHaveURL('/search?tab=sources');
  const sources = page.getByRole('tab', { name: 'מקורות (שו״ע וש״ס)' });
  await expect(sources).toHaveAttribute('aria-selected', 'true');
  await page.reload();
  await expect(sources).toHaveAttribute('aria-selected', 'true');
  await page.getByRole('tab', { name: 'ספר ונושא' }).click();
  await page.getByRole('banner').getByRole('link', { name: 'שאלות מהחיים' }).click();
  await page.getByRole('region', { name: 'חפשו סיפורים לפי ספר' }).getByRole('link', { name: 'חיפוש לפי מקור' }).click();
  await expect(sources).toHaveAttribute('aria-selected', 'true');
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search')).toHaveLength(0);

  await page.getByRole('banner').getByRole('link', { name: 'שאלות מהחיים' }).click();
  const book = page.getByRole('link', { name: 'שאלות מהחיים 2 - דיני שאלה ודיני שכירות פועלים' });
  await expect(book).toContainText('שאלה ושכירות פועלים');
  await expect(book).toContainText('ספר 2');
  await book.click();
  await expect(page).toHaveURL('/search?bookId=book-3');
  await expect(page.getByText('מציג 10 מתוך 12 תוצאות')).toBeVisible();
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search').map(entry => entry.body)).toEqual([{ bookIds: ['book-3'] }]);
});

test('home search sends a query through the search page and the weekly player waits for a click', async ({ page, context, request }) => {
  await login(context);
  const thumbnailUrl = 'https://img.youtube.com/vi/test-video1/hqdefault.jpg';
  await page.route(thumbnailUrl, route => route.fulfill({ path: 'public/images/brand/logo-mark.webp' }));
  await page.route('https://www.youtube-nocookie.com/**', route => route.abort());
  await page.goto('/');
  const faq = page.getByRole('region', { name: 'שאלות שחוזרות אלינו' });
  await faq.getByText('אפשר לשאול שאלה משלי?', { exact: true }).click();
  await expect(faq.getByRole('link', { name: 'לכתוב לנו ישירות' })).toHaveAttribute('href', '/contact');
  const weekly = page.getByRole('region', { name: 'צופים, חושבים ומגלים' });
  await expect(weekly.getByRole('heading', { name: 'סיפור בדיקה 4' })).toBeVisible();
  await expect(weekly.getByText('ספר בדיקה', { exact: true })).toBeVisible();
  await expect(weekly.getByText('נושא בדיקה', { exact: true })).toBeVisible();
  await expect(weekly.getByText('זו תשובה קצרה לבדיקה.')).toHaveCount(0);
  await expect(weekly.getByText(/מקור בדיקה|ברכות/)).toHaveCount(0);
  await expect(weekly.locator('iframe')).toHaveCount(0);
  const play = weekly.getByRole('button', { name: 'לצפייה בסרטון' });
  const thumbnail = play.locator('img');
  await play.scrollIntoViewIfNeeded();
  await expect(thumbnail).toHaveAttribute('src', thumbnailUrl);
  await expect.poll(() => thumbnail.evaluate((image: HTMLImageElement) => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect(weekly.getByRole('link', { name: 'פתיחת הסרטון המקורי' })).toHaveCount(0);
  const deniedPlayer = page.waitForEvent('requestfailed', failed => failed.url().startsWith('https://www.youtube-nocookie.com/embed/'));
  await play.press('Enter');
  const iframe = weekly.locator('iframe');
  await expect(iframe).toHaveAttribute('src', /youtube-nocookie\.com\/embed\/test-video1\?controls=1/);
  await deniedPlayer;

  await weekly.getByRole('link', { name: 'לתשובה', exact: true }).click();
  await expect(page).toHaveURL('/story/story-4');
  await page.goBack();
  await expect(play).toBeVisible();
  await expect(iframe).toHaveCount(0);

  await page.getByRole('searchbox', { name: 'חיפוש סיפור' }).fill('מצאתי ארנק');
  await page.getByRole('button', { name: 'מצאו לי סיפור' }).click();
  await expect(page.getByText('מציג 10 מתוך 12 תוצאות')).toBeVisible();
  expect(new URL(page.url()).searchParams.get('q')).toBe('מצאתי ארנק');
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search').map(entry => entry.body)).toEqual([{ q: 'מצאתי ארנק' }]);
});
