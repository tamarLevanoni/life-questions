import { test, expect, login, backendRequests } from './fixtures';
import { apiSecret, backendOrigin } from '../support/environment';

test('guest profile redirects while ordinary stories stay public @smoke', async ({ page }) => {
  const profile = await page.goto('/profile'); expect(new URL(profile!.url()).searchParams.get('alert')).toBe('auth-profile');
  await page.goto('/story/story-1');
  await expect(page).toHaveURL('/story/story-1');
  await expect(page.getByRole('heading', { name: 'סיפור בדיקה 1' })).toBeVisible();
});

test('registered user edits, cancels, saves and refreshes their profile', async ({ page, context, request }) => {
  await login(context); await page.goto('/profile');
  await expect(page.getByRole('heading', { name: 'ישראל ישראלי', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'עריכת פרטים' }).click();
  await page.getByPlaceholder('שם פרטי', { exact: true }).fill('לא לשמור');
  await page.getByRole('button', { name: 'ביטול', exact: true }).click();
  expect((await backendRequests(request)).filter(r => r.method === 'PATCH')).toHaveLength(0);
  await page.getByRole('button', { name: 'עריכת פרטים' }).click();
  await expect(page.getByPlaceholder('שם פרטי', { exact: true })).toHaveValue('ישראל');
  await page.getByPlaceholder('שם פרטי', { exact: true }).fill('דוד');
  await page.getByRole('button', { name: 'שמירה', exact: true }).click();
  await expect(page.getByRole('button', { name: 'עריכת פרטים' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { name: 'דוד ישראלי', exact: true })).toBeVisible();
});

test('profile rejects invalid edits without calling the backend', async ({ page, context, request }) => {
  await login(context); await page.goto('/profile');
  await page.getByRole('button', { name: 'עריכת פרטים' }).click();
  await page.getByPlaceholder('שם פרטי', { exact: true }).fill('א');
  await page.getByRole('button', { name: 'שמירה', exact: true }).click();
  await expect(page.getByText('שם פרטי חייב להכיל לפחות 2 תווים')).toBeVisible();
  expect((await backendRequests(request)).filter(r => r.method === 'PATCH')).toHaveLength(0);
});

test('marketing changes require explicit save and cancellation survives profile edits', async ({ page, context, request }, info) => {
  await login(context); await page.goto('/profile');
  const marketing = page.getByRole('checkbox', { name: 'דיוור שיווקי במייל וב־SMS', exact: true });
  const save = page.getByRole('button', { name: 'שמירת העדפות', exact: true });
  const preferenceRequests = async () => (await backendRequests(request)).filter(r => r.path.startsWith('/api/users/preferences/'));
  await expect(save).toBeDisabled();
  await expect(marketing).toBeChecked();
  await marketing.focus(); await page.keyboard.press('Space');
  await expect(marketing).not.toBeChecked();
  await expect(save).toBeEnabled();
  expect(await preferenceRequests()).toHaveLength(0);
  expect((await (await context.request.get('/api/auth/session')).json()).user.marketingConsent).toBe(true);
  await page.getByRole('button', { name: 'ביטול שינויים', exact: true }).click();
  await expect(marketing).toBeChecked(); await expect(save).toBeDisabled();
  expect(await preferenceRequests()).toHaveLength(0);
  await marketing.click();
  await save.focus(); await page.keyboard.press('Enter');
  await expect(page.getByText('העדפות הדיוור נשמרו')).toBeVisible();
  await expect(save).toBeDisabled();
  expect(await preferenceRequests()).toHaveLength(1);
  const cancelled = (await (await context.request.get('/api/auth/session')).json()).user;
  expect(cancelled).toMatchObject({ marketingConsent: false });
  await page.getByRole('button', { name: 'עריכת פרטים' }).click();
  await page.getByPlaceholder('ישיבה, בית ספר, קהילה...').fill('');
  await page.getByRole('button', { name: 'שמירה', exact: true }).click();
  await expect(page.getByRole('button', { name: 'עריכת פרטים' })).toBeVisible();
  const profile = (await backendRequests(request)).find(r => r.path.startsWith('/api/users/profile/') && r.method === 'PATCH');
  expect(profile?.body).toMatchObject({ institutionName: null });
  expect(profile?.body).not.toHaveProperty('marketingConsent');
  await page.reload(); await expect(marketing).not.toBeChecked();
  await marketing.click(); await expect(save).toBeEnabled();
  expect((await (await context.request.get('/api/auth/session')).json()).user.marketingConsent).toBe(false);
  await save.click();
  await expect(save).toBeDisabled();
  expect((await (await context.request.get('/api/auth/session')).json()).user.marketingConsent).toBe(true);
  const screenshot = info.outputPath('saved-marketing-preferences.png');
  await page.screenshot({ path: screenshot, fullPage: true });
  await info.attach('Saved marketing preferences', { path: screenshot, contentType: 'image/png' });
});

test('new Google user registers through the explicit marketing button without a checkbox', async ({ page, context, request }, info) => {
  await login(context, false); await page.goto('/');
  const dialog = page.getByRole('dialog', { name: 'השלמת הרשמה' });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel('שם פרטי', { exact: true }).fill('משתמש');
  await dialog.getByLabel('שם משפחה', { exact: true }).fill('חדש');
  await dialog.getByLabel('טלפון', { exact: true }).fill('0501234567');
  await dialog.getByRole('button', { name: 'לומד', exact: true }).click();
  await expect(dialog.getByRole('checkbox')).toHaveCount(0);
  await expect(dialog.getByRole('link', { name: 'מדיניות הפרטיות' }).first()).toHaveAttribute('href', '/privacy');
  await expect(dialog.getByRole('link', { name: 'תנאי השימוש' }).first()).toHaveAttribute('href', '/terms');
  expect((await context.request.get('/privacy')).ok()).toBe(true);
  expect((await context.request.get('/terms')).ok()).toBe(true);
  await dialog.getByRole('button', { name: 'הרשמה וקבלת עדכונים' }).scrollIntoViewIfNeeded();
  const screenshot = info.outputPath('registration-notice.png');
  await page.screenshot({ path: screenshot });
  await info.attach('Registration notice', { path: screenshot, contentType: 'image/png' });
  await dialog.getByRole('button', { name: 'הרשמה וקבלת עדכונים' }).click();
  await expect(dialog).toBeHidden();
  const response = await context.request.get('/api/auth/session');
  expect((await response.json()).user).toMatchObject({ id: 'user-new', googleId: 'google-new', isRegistrationComplete: true, marketingConsent: true });
  expect((await backendRequests(request)).find(r => r.path === '/api/users' && r.method === 'POST')?.body).toMatchObject({ marketingConsent: true });
});

test('authenticated story navigation and missing-story handling @smoke', async ({ page, context }) => {
  await login(context); await page.goto('/story/story-1');
  await expect(page.getByRole('heading', { name: 'סיפור בדיקה 1', exact: true })).toBeVisible();
  await page.getByRole('button', { name: /הרחבה/ }).click();
  await expect(page.getByText('זו הרחבה למשתמשים מחוברים בלבד.')).toBeVisible();
  await page.getByRole('link', { name: 'הסיפור הבא' }).click();
  await expect(page.getByRole('heading', { name: 'סיפור בדיקה 2', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'הסיפור הקודם' }).click();
  await expect(page.getByRole('heading', { name: 'סיפור בדיקה 1', exact: true })).toBeVisible();
  await page.goto('/story/story-999');
  await expect(page.getByText(/לא נמצא/).first()).toBeVisible();
});


test('failed profile save preserves the draft and allows cancel', async ({ page, context, request }) => {
  await login(context); await page.goto('/profile');
  await request.post(`${backendOrigin}/__test/user-failure`, { headers: { 'x-api-secret': apiSecret } });
  await page.getByRole('button', { name: 'עריכת פרטים' }).click();
  await page.getByLabel('שם פרטי', { exact: true }).fill('דוד');
  await page.getByRole('button', { name: 'שמירה', exact: true }).click();
  await expect(page.getByRole('status')).toBeVisible();
  await expect(page.getByLabel('שם פרטי', { exact: true })).toHaveValue('דוד');
  await page.getByRole('button', { name: 'ביטול', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'ישראל ישראלי', exact: true })).toBeVisible();
});

test('failed onboarding preserves details without marking registration complete', async ({ page, context, request }) => {
  await login(context, false); await page.goto('/');
  await request.post(`${backendOrigin}/__test/user-failure`, { headers: { 'x-api-secret': apiSecret } });
  const dialog = page.getByRole('dialog', { name: 'השלמת הרשמה' });
  await dialog.getByLabel('שם פרטי', { exact: true }).fill('משתמש');
  await dialog.getByLabel('שם משפחה', { exact: true }).fill('חדש');
  await dialog.getByLabel('טלפון', { exact: true }).fill('0501234567');
  await dialog.getByRole('button', { name: 'לומד', exact: true }).click();
  await dialog.getByRole('button', { name: 'הרשמה וקבלת עדכונים' }).click();
  await expect(page.getByRole('status')).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'הרשמה וקבלת עדכונים' })).toBeEnabled();
  await expect(dialog.getByLabel('שם פרטי', { exact: true })).toHaveValue('משתמש');
  expect((await (await context.request.get('/api/auth/session')).json()).user.isRegistrationComplete).toBe(false);
});

test('deletion requires confirmation, returns focus on cancel, and revokes an old session', async ({ page, context, request }) => {
  await login(context); await page.goto('/profile');
  const oldCookies = await context.cookies();
  const trigger = page.getByRole('button', { name: 'מחיקת החשבון', exact: true });
  await trigger.focus(); await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog', { name: 'מחיקת החשבון' });
  await expect(dialog.getByRole('button', { name: 'ביטול', exact: true })).toBeFocused();
  await expect(dialog.getByRole('button', { name: 'מחיקה סופית' })).toBeDisabled();
  await page.keyboard.press('Escape'); await expect(trigger).toBeFocused();
  expect((await backendRequests(request)).filter(r => r.method === 'DELETE')).toHaveLength(0);
  await trigger.click();
  await dialog.getByRole('checkbox', { name: 'אני מאשר/ת את מחיקת החשבון' }).check();
  await dialog.getByRole('button', { name: 'מחיקה סופית' }).click();
  await expect(page).toHaveURL('/');
  await context.addCookies(oldCookies);
  expect(await (await context.request.get('/api/auth/session')).json()).toEqual({});
});

test('failed preference or deletion leaves the account available with an explicit error', async ({ page, context, request }) => {
  await login(context); await page.goto('/profile');
  await request.post(`${backendOrigin}/__test/user-failure`, { headers: { 'x-api-secret': apiSecret } });
  const marketing = page.getByRole('checkbox', { name: 'דיוור שיווקי במייל וב־SMS', exact: true });
  const save = page.getByRole('button', { name: 'שמירת העדפות', exact: true });
  await marketing.click();
  await expect(page.getByRole('main').getByRole('alert')).toHaveCount(0);
  await save.click();
  await expect(page.getByRole('main').getByRole('alert')).toContainText('לא הצלחנו לשמור');
  await expect(marketing).not.toBeChecked();
  await expect(save).toBeEnabled();
  expect((await (await context.request.get('/api/auth/session')).json()).user.marketingConsent).toBe(true);
  await page.getByRole('button', { name: 'ביטול שינויים', exact: true }).click();
  await expect(marketing).toBeChecked();
  await expect(save).toBeDisabled();
  await page.getByRole('button', { name: 'מחיקת החשבון', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'מחיקת החשבון' });
  await dialog.getByRole('checkbox', { name: 'אני מאשר/ת את מחיקת החשבון' }).check();
  await dialog.getByRole('button', { name: 'מחיקה סופית' }).click();
  await expect(dialog.getByRole('alert')).toContainText('לא ניתן לאשר');
  await expect(dialog.getByRole('button', { name: 'מחיקה סופית' })).toBeEnabled();
  expect((await (await context.request.get('/api/auth/session')).json()).user.isRegistrationComplete).toBe(true);
});
