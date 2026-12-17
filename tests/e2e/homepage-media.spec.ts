import AxeBuilder from '@axe-core/playwright';
import type { Locator } from '@playwright/test';
import { test, expect } from './fixtures';

const playStates = (scope: Locator) => scope.evaluate(element =>
  element.getAnimations({ subtree: true }).filter(animation => animation instanceof CSSAnimation).map(animation => animation.playState),
);

test('home media preloads the hero and plays animations automatically', async ({ page }, info) => {
  if (info.project.name === 'mobile-chromium') await page.setViewportSize({ width: 360, height: 800 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('button', { name: /השהי/ })).toHaveCount(0);
  const preloads = page.locator('link[rel="preload"][as="image"]');
  await expect(preloads).toHaveCount(1);
  await expect(preloads).toHaveAttribute('imagesrcset', /hero-boy-book\.webp/);

  const hero = page.getByRole('region', { name: 'מחברים את השולחן ערוך לחיי המעשה' });
  const illustration = hero.getByRole('img', { name: 'נער לומד מספר פתוח' });
  await illustration.scrollIntoViewIfNeeded();
  await expect(illustration).toBeVisible();
  await expect(hero.getByText('סיפור מהחיים', { exact: true })).toBeVisible();
  await expect(hero.getByText('וזה מה שאומרת ההלכה', { exact: true })).toBeVisible();
  await expect.poll(async () => (await playStates(hero)).filter(state => state === 'running').length).toBeGreaterThan(1);
  const heroScreenshot = info.outputPath('hero-art.png');
  await hero.screenshot({ path: heroScreenshot, scale: 'css' });
  await info.attach('Hero art', { path: heroScreenshot, contentType: 'image/png' });

  const examples = page.getByRole('region', { name: 'איך בנוי כל סיפור?' });
  await examples.scrollIntoViewIfNeeded();
  await expect.poll(() => playStates(examples)).toContain('running');
  const question = examples.getByRole('button', { name: /התמודדות עם השאלה/ });
  if (info.project.name === 'mobile-chromium') {
    await question.tap();
  } else {
    await question.focus();
    await expect(question).toBeFocused();
    await question.press('Enter');
  }
  await expect(question).toHaveAttribute('aria-pressed', 'true');
  await expect(examples.getByRole('article')).toHaveCount(3);
  await expect(examples.getByRole('link', { name: 'סיפור בדיקה 1' })).toHaveAccessibleDescription('נושא בדיקה');
  const examplesScreenshot = info.outputPath('story-examples.png');
  await examples.screenshot({ path: examplesScreenshot, scale: 'css' });
  await info.attach('Story examples', { path: examplesScreenshot, contentType: 'image/png' });

  const phone = page.getByRole('region', { name: /סיפור חדש כל שבוע/ }).locator('[data-motion-visible]');
  await expect.poll(() => playStates(phone)).not.toContain('running');
  await phone.scrollIntoViewIfNeeded();
  await expect.poll(() => playStates(phone)).toContain('running');
  await expect(phone.getByText('סיפור בדיקה 4', { exact: true })).toBeVisible();

  const shelf = page.getByRole('region', { name: 'חפשו סיפורים לפי ספר' });
  await expect(shelf.getByRole('link', { name: /^שאלות מהחיים 1 / })).toHaveCSS('background-color', 'rgb(94, 63, 143)');
  await expect(shelf.getByRole('link', { name: /^שאלות מהחיים 2 / })).toHaveCSS('background-color', 'rgb(217, 169, 30)');
  await expect(shelf.getByRole('link', { name: /^שאלות מהחיים 3 / })).toHaveCSS('background-color', 'rgb(58, 125, 107)');
  const cover = shelf.getByRole('link', { name: /^שאלות מהחיים 1 / }).locator('img');
  const shop = page.getByRole('region', { name: /הסדרה המודפסת/ });
  const ring = shop.locator('[data-motion-visible]');
  const ringCover = ring.locator('img');
  await cover.scrollIntoViewIfNeeded();
  await expect.poll(() => cover.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);
  await ring.scrollIntoViewIfNeeded();
  for (const image of [cover, ringCover]) {
    await expect(image).toHaveAttribute('src', /_next%2Fstatic%2Fmedia%2F1\.[^%&]+\.webp/);
  }
  await expect.poll(() => ringCover.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0)).toBe(true);

  await expect.poll(() => playStates(ring)).toEqual(['running']);
  const shopLink = shop.getByRole('link', { name: 'לחנות הספרים' });
  if (await page.evaluate(() => matchMedia('(hover: hover)').matches)) {
    await ring.hover();
    await expect.poll(() => playStates(ring)).toEqual(['running']);
    await shopLink.focus();
    await expect.poll(() => playStates(ring)).toEqual(['running']);
  }
  const ringScreenshot = info.outputPath('rotating-covers.png');
  await ring.screenshot({ path: ringScreenshot, scale: 'css' });
  await info.attach('Rotating covers', { path: ringScreenshot, contentType: 'image/png' });

  const accessibility = await new AxeBuilder({ page }).include('main').withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(accessibility.violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) }))).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(page.viewportSize()!.width);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const scope of [hero, examples, phone, ring]) {
    await expect.poll(() => playStates(scope)).toEqual([]);
  }
  await expect(examples.getByRole('article')).toHaveCount(3);
});
