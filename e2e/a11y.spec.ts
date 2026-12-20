import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.use({ reducedMotion: 'reduce' });

const pages = [
  { path: '/', name: 'home' },
  { path: '/collection', name: 'collection' },
  { path: '/collection/emi-dining-table', name: 'product' },
  { path: '/design', name: 'design studio' },
  { path: '/spaces', name: 'spaces' },
  { path: '/spaces/ikoyi-courtyard-residence', name: 'project' },
  { path: '/atelier', name: 'atelier' },
  { path: '/journal', name: 'journal' },
  { path: '/journal/the-joint-you-cant-see', name: 'article' },
  { path: '/commission', name: 'commission' },
  { path: '/contact', name: 'contact' },
  { path: '/missing-page', name: '404' },
];

test.describe('accessibility', () => {
  for (const { path, name } of pages) {
    test(`${name} has no serious or critical axe violations`, async ({ page }) => {
      test.skip((page.viewportSize()?.width ?? 1280) < 1024, 'Axe scans run on the desktop project');
      await page.goto(path);
      await page.waitForLoadState('networkidle');

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();

      const blocking = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      const summary = blocking.map(
        (v) => `${v.id} (${v.impact}): ${v.help} — ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`,
      );
      expect(summary, summary.join('\n')).toEqual([]);
    });
  }

  test('brief drawer, search overlay and lightbox have no serious or critical axe violations', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 1280) < 1024, 'Overlay axe scan runs on the desktop project');
    const blockingFor = async () => {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      return results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.help} — ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
    };

    await page.goto('/collection/emi-dining-table');
    await page.waitForLoadState('networkidle');
    await page.getByTestId('add-to-brief').click();
    await page.getByRole('button', { name: /Open image gallery for/i }).click();
    await expect(page.getByRole('dialog', { name: /Image viewer:/ })).toBeVisible();
    expect(await blockingFor()).toEqual([]);
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /This piece is in your brief/i }).click();
    await expect(page.getByRole('dialog', { name: 'Your brief' })).toBeVisible();
    expect(await blockingFor()).toEqual([]);
    await page.getByRole('button', { name: 'Close brief' }).click();

    await page.keyboard.press('Control+k');
    const search = page.getByRole('dialog', { name: 'Search Iroko Woodworks' });
    await search.getByRole('combobox').fill('Emi');
    await expect(search.getByRole('option').first()).toBeVisible();
    expect(await blockingFor()).toEqual([]);
  });

  test('mobile home and menu have no serious or critical axe violations', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 1280) >= 1024, 'Mobile-only scan');
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    let results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    let blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(blocking.map((v) => `${v.id}: ${v.help}`)).toEqual([]);

    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Site menu' })).toBeVisible();
    results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(blocking.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test('hidden admin gate and overview have no serious or critical axe violations', async ({ page }) => {
    test.skip((page.viewportSize()?.width ?? 1280) < 1024, 'Admin axe scan runs on the desktop project');
    test.setTimeout(180_000);
    const blockingFor = async () => {
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      return results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.help} — ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);
    };

    await page.goto('/admin');
    await page.waitForLoadState('networkidle');
    expect(await blockingFor()).toEqual([]);

    await page.getByTestId('admin-passcode').fill('iroko-admin-2026');
    await page.getByTestId('admin-unlock').click();
    await expect(page.getByTestId('admin-tab-overview')).toBeVisible();
    expect(await blockingFor()).toEqual([]);

    for (const tab of ['site', 'products', 'spaces', 'journal', 'extras', 'woods', 'media', 'data']) {
      await page.getByTestId(`admin-tab-${tab}`).click();
      await page.waitForTimeout(150);
      expect(await blockingFor(), `admin tab: ${tab}`).toEqual([]);
    }

    await page.getByTestId('admin-tab-products').click();
    await page.getByTestId('add-product').click();
    await expect(page.getByTestId('product-name')).toBeVisible();
    expect(await blockingFor(), 'product editor').toEqual([]);
    await page.getByTestId('back-to-products').click();

    await page.getByTestId('admin-tab-journal').click();
    await page.getByTestId('add-article').click();
    await expect(page.getByTestId('article-title')).toBeVisible();
    expect(await blockingFor(), 'journal editor').toEqual([]);
  });
});
