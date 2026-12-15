import AxeBuilder from '@axe-core/playwright';
import { test, expect, login, backendRequests } from './fixtures';

test('shared shell navigation and focus work from a story to a home section', async ({ page }, info) => {
  const mobile = info.project.name === 'mobile-chromium';
  await page.setViewportSize(mobile ? { width: 360, height: 800 } : { width: 1280, height: 600 });
  await page.goto('/story/story-2');
  const header = page.getByRole('banner');
  const footer = page.getByRole('contentinfo');
  await expect(header).toHaveCount(1);
  await expect(footer).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'סיפור בדיקה 2' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');

  if (mobile) {
    const menu = header.getByRole('button', { name: 'תפריט', exact: true });
    await menu.focus();
    await menu.press('Enter');
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Tab');
    await expect(header.getByRole('link', { name: 'חיפוש סיפורים' })).toBeFocused();
    const results = await new AxeBuilder({ page }).include('header').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
    expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
    const screenshot = info.outputPath('open-mobile-menu.png');
    await page.screenshot({ path: screenshot, scale: 'css' });
    await info.attach('Open mobile menu', { path: screenshot, contentType: 'image/png' });
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeFocused();

    const site = await footer.getByRole('navigation', { name: 'באתר', exact: true }).boundingBox();
    const more = await footer.getByRole('navigation', { name: 'עוד', exact: true }).boundingBox();
    const contact = await footer.getByRole('navigation', { name: 'יצירת קשר', exact: true }).boundingBox();
    expect(site!.x).toBeGreaterThan(more!.x);
    expect(Math.abs(site!.y - more!.y)).toBeLessThan(2);
    expect(contact!.width).toBeGreaterThan(site!.width);
  } else {
    const search = header.getByRole('link', { name: 'חיפוש סיפורים' });
    await search.focus();
    await search.press('Enter');
    await expect(page).toHaveURL('/search');
    await expect(header).toHaveCount(1);
    await expect(footer).toHaveCount(1);
  }

  await footer.getByRole('link', { name: 'דף הבית', exact: true }).click();
  await expect(page).toHaveURL('/');
  await page.getByRole('tab', { name: 'הורים ומשפחות' }).click();
  await page.getByRole('tabpanel').getByRole('link', { name: 'לסיפור השבוע' }).click();
  await expect(page).toHaveURL('/#story');
  const weekly = page.getByRole('region', { name: 'צופים, חושבים ומגלים' });
  await expect(weekly.getByRole('heading', { name: 'צופים, חושבים ומגלים' })).toBeInViewport();
  await expect.poll(async () => (await header.boundingBox())?.y ?? -1).toBe(0);

  if (!mobile) {
    // Halve the logical viewport to exercise reflow at the equivalent of 200% browser zoom.
    await page.setViewportSize({ width: 640, height: 300 });
    await expect(page.getByRole('button', { name: 'תפריט', exact: true })).toBeInViewport();
    const legal = footer.getByRole('link', { name: 'מדיניות פרטיות' });
    await legal.focus();
    await expect(legal).toBeInViewport();
    const screenshot = info.outputPath('reflow-640x300.png');
    await page.screenshot({ path: screenshot, scale: 'css', fullPage: true });
    await info.attach('200% reflow viewport', { path: screenshot, contentType: 'image/png' });
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('search parameters survive onboarding and the shared header supports accounts', async ({ page, context, request }, info) => {
  const mobile = info.project.name === 'mobile-chromium';
  if (mobile) await page.setViewportSize({ width: 360, height: 800 });
  const query = 'שאלת בדיקה';
  await page.goto(`/search?q=${encodeURIComponent(query)}&bookId=book-1`);
  const loginDialog = page.getByRole('dialog', { name: 'שאלות מהחיים', exact: true });
  await expect(loginDialog).toBeVisible();
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search')).toHaveLength(0);

  await login(context, false);
  await context.route('**/auth/signin?*', route => route.fulfill({ status: 302, headers: { location: '/auth/callback' } }));
  const popupOpened = page.waitForEvent('popup');
  await loginDialog.getByRole('button', { name: 'התחברות עם Google' }).click();
  const popup = await popupOpened;
  await expect.poll(() => popup.isClosed()).toBe(true);

  const onboarding = page.getByRole('dialog', { name: 'השלמת הרשמה' });
  await expect(onboarding).toBeVisible();
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search')).toHaveLength(0);
  const firstName = 'אביגיל'.repeat(12);
  await onboarding.getByLabel('שם פרטי', { exact: true }).fill(firstName);
  await onboarding.getByLabel('שם משפחה', { exact: true }).fill('משתמשת');
  await onboarding.getByLabel('טלפון', { exact: true }).fill('0501234567');
  await onboarding.getByRole('button', { name: 'לומד', exact: true }).click();
  await onboarding.getByRole('button', { name: 'הרשמה וקבלת עדכונים' }).click();
  await expect(onboarding).toBeHidden();
  await page.getByRole('button', { name: 'אולי מאוחר יותר', exact: true }).click();
  await expect(loginDialog).toBeHidden();
  await expect(page.getByText('מציג 10 מתוך 12 תוצאות')).toBeVisible();
  expect(Object.fromEntries(new URL(page.url()).searchParams)).toEqual({ q: query, bookId: 'book-1' });
  expect((await backendRequests(request)).filter(entry => entry.path === '/api/stories/search').map(entry => entry.body))
    .toEqual([{ q: query, bookIds: ['book-1'] }]);

  const header = page.getByRole('banner');
  const trigger = header.getByRole('button', { name: mobile ? 'תפריט' : 'תפריט משתמש', exact: true });
  const accountMenu = mobile ? header : page.getByRole('menu');
  await trigger.click();
  await expect(accountMenu.getByText(`${firstName} משתמשת`, { exact: true })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await accountMenu.getByRole(mobile ? 'link' : 'menuitem', { name: 'אזור אישי' }).click();
  await expect(page).toHaveURL('/profile');
  await expect(page.getByRole('heading', { name: `${firstName} משתמשת`, exact: true })).toBeVisible();
  await expect(header).toHaveCount(1);
  await expect(page.getByRole('contentinfo')).toHaveCount(1);
  await trigger.click();
  await accountMenu.getByRole(mobile ? 'button' : 'menuitem', { name: 'התנתקות' }).click();
  await expect(page).toHaveURL('/');
  if (mobile) await trigger.click();
  await expect(header.getByRole('button', { name: 'התחברות', exact: true })).toBeVisible();
  await page.getByRole('contentinfo').getByRole('link', { name: 'אזור אישי', exact: true }).click();
  await expect(page.getByRole('status')).toContainText('יש להתחבר כדי לגשת לאיזור האישי');
});
