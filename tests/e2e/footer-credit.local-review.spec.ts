import { expect, test } from './fixtures';

for (const theme of ['light', 'dark']) {
  test(`${theme} footer credit layout and keyboard navigation`, async ({ page }, info) => {
    const mobile = info.project.name === 'mobile-chromium';
    if (mobile) await page.setViewportSize({ width: 360, height: 800 });
    await page.addInitScript(value => localStorage.setItem('theme', value), theme);
    await page.goto('/');
    await expect(page.locator('html')).toHaveClass(new RegExp(theme));
    const footer = page.getByRole('contentinfo');
    const credit = footer.getByText('אפיון ועיצוב: דורון מאיר', { exact: true });
    const link = credit.getByRole('link', { name: 'דורון מאיר', exact: true });
    await expect(link).toHaveAttribute('href', 'https://dmeyer.co/');
    await expect(link).toHaveCSS('text-decoration-line', 'underline');

    const owner = await footer.getByText(/שאלות מהחיים ©/).boundingBox();
    const rights = await footer.getByText('כל הזכויות שמורות').boundingBox();
    const creditBox = await credit.boundingBox();
    if (!owner || !rights || !creditBox) throw new Error('Footer text has no layout');
    if (mobile) {
      expect(creditBox.y).toBeGreaterThan(Math.max(owner.y + owner.height, rights.y + rights.height));
      expect(Math.abs(creditBox.x + creditBox.width - (owner.x + owner.width))).toBeLessThan(2);
    } else {
      const creditCenter = creditBox.y + creditBox.height / 2;
      expect(Math.abs(creditCenter - (owner.y + owner.height / 2))).toBeLessThan(2);
      expect(creditBox.x).toBeLessThan(rights.x);
    }

    await footer.getByRole('link', { name: 'הצהרת נגישות' }).focus();
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    await footer.screenshot({ path: info.outputPath('footer.png'), scale: 'css' });

    const opened = page.waitForEvent('popup');
    await page.keyboard.press('Enter');
    const popup = await opened;
    await expect(popup).toHaveURL('https://dmeyer.co/');
    await popup.close();
    await page.goto('/story/story-2');
    await expect(credit).toBeVisible();
  });
}
