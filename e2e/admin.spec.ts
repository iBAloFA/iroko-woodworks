import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, test, type Page } from '@playwright/test';

const PASSCODE = 'iroko-admin-2026';

async function unlock(page: Page) {
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'Content Studio' })).toBeVisible();
  await page.getByTestId('admin-passcode').fill(PASSCODE);
  await page.getByTestId('admin-unlock').click();
  await expect(page.getByTestId('admin-tab-overview')).toBeVisible();
}

type StoredDraft = {
  site?: { email?: string };
  home?: { heroTitleAccent?: string };
  products?: { slug?: string }[];
  media?: unknown[];
};

async function readStoredDraft(page: Page): Promise<StoredDraft | null> {
  const value = await page.evaluate(
    () =>
      new Promise<unknown>((resolve) => {
        const fallback = () => {
          try {
            resolve(JSON.parse(window.localStorage.getItem('iroko.content.draft.v1') ?? 'null'));
          } catch {
            resolve(null);
          }
        };
        const request = indexedDB.open('iroko-admin', 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
        };
        request.onerror = () => fallback();
        request.onsuccess = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains('kv')) {
            db.close();
            fallback();
            return;
          }
          const get = db.transaction('kv', 'readonly').objectStore('kv').get('content.draft.v1');
          get.onerror = () => {
            db.close();
            fallback();
          };
          get.onsuccess = () => {
            const stored = get.result;
            db.close();
            resolve(stored ?? null);
          };
        };
      }),
  );
  return (value ?? null) as StoredDraft | null;
}

const waitForDraft = async (page: Page, check: (draft: StoredDraft) => boolean) => {
  await expect.poll(async () => {
    const draft = await readStoredDraft(page);
    return draft ? check(draft) : false;
  }).toBe(true);
};

test.describe('admin content studio', () => {
  test('is hidden from the public site and protected by the passcode gate', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('a[href*="/admin"]')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Content Studio|Admin/i })).toHaveCount(0);

    await page.goto('/admin');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,nofollow');
    await expect(page.getByTestId('admin-tab-overview')).toHaveCount(0);

    await page.getByTestId('admin-passcode').fill('definitely-wrong');
    await page.getByTestId('admin-unlock').click();
    await expect(page.getByRole('alert')).toContainText('not correct');
    await expect(page.getByTestId('admin-tab-overview')).toHaveCount(0);

    await page.getByTestId('admin-passcode').fill(PASSCODE);
    await page.getByTestId('admin-unlock').click();
    await expect(page.getByTestId('admin-tab-overview')).toBeVisible();
    await expect(page.getByTestId('admin-save-status')).toHaveText('No local changes');

    await page.reload();
    await expect(page.getByTestId('admin-tab-overview')).toBeVisible();

    await page.getByTestId('admin-lock').click();
    await expect(page.getByRole('heading', { name: 'Content Studio' })).toBeVisible();
    await expect(page.getByTestId('admin-passcode')).toBeVisible();
  });

  test('site edits and a new collection piece appear on the public pages and survive a reload', async ({ page }) => {
    await unlock(page);

    await page.getByTestId('admin-tab-site').click();
    await page.getByTestId('site-email').fill('studio@example.ng');
    await page.getByTestId('home-hero-accent').fill('tested.');
    await waitForDraft(
      page,
      (draft) => draft.site?.email === 'studio@example.ng' && draft.home?.heroTitleAccent === 'tested.',
    );

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('tested.');
    await expect(page.locator('a[href="mailto:studio@example.ng"]').first()).toBeVisible();

    await page.goto('/admin?tab=products');
    await expect(page.getByTestId('add-product')).toBeVisible();
    await page.getByTestId('add-product').click();
    await page.getByTestId('product-name').fill('Test Studio Bench');
    await page.getByTestId('product-slug').fill('test-studio-bench');
    await page.getByTestId('product-price').fill('425000');
    await waitForDraft(
      page,
      (draft) =>
        draft.products?.some((product) => product.slug === 'test-studio-bench' && draft.site?.email === 'studio@example.ng') ??
        false,
    );

    await page.goto('/collection');
    await expect(page.getByTestId('product-card-test-studio-bench')).toBeVisible();
    await expect(page.getByTestId('product-card-test-studio-bench')).toContainText('Test Studio Bench');
    await expect(page.getByTestId('collection-count')).toContainText('Showing 13');

    await page.reload();
    await expect(page.getByTestId('product-card-test-studio-bench')).toBeVisible();
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(13);

    page.once('dialog', (dialog) => void dialog.accept());
    await page.goto('/admin?tab=data');
    await page.getByTestId('reset-draft').click();
    await expect(page.getByText('Local draft cleared')).toBeVisible();

    await page.goto('/collection');
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(12);
    await expect(page.getByTestId('product-card-test-studio-bench')).toHaveCount(0);
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('roots.');
  });

  test('media uploads, export, import and invalid imports behave as expected', async ({ page }) => {
    await unlock(page);
    await page.getByTestId('admin-tab-media').click();
    const uploadPath = resolve(process.cwd(), 'public/images/products/ilu-bench.webp');
    await page.getByTestId('media-file-input').setInputFiles(uploadPath);
    const item = page.locator('[data-testid^="media-item-"]').first();
    await expect(item).toBeVisible();
    await expect(item.locator('img')).toHaveAttribute('src', /^data:image\//);
    await expect(page.getByText(/1 uploaded image/)).toBeVisible();
    await waitForDraft(page, (draft) => draft.media?.length === 1);

    await page.getByTestId('admin-tab-data').click();
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByTestId('export-content').click(),
    ]);
    const downloadPath = await download.path();
    expect(download.suggestedFilename()).toBe('content.json');
    const exported = JSON.parse(await readFile(downloadPath, 'utf8')) as {
      exportedAt?: string;
      site: { email: string };
      media: { src: string }[];
    };
    expect(typeof exported.exportedAt).toBe('string');
    expect(exported.media).toHaveLength(1);
    expect(exported.media[0].src.startsWith('data:image/')).toBe(true);

    exported.site.email = 'imported@example.ng';
    await page.getByTestId('import-file-input').setInputFiles({
      name: 'content.json',
      mimeType: 'application/json',
      buffer: Buffer.from(JSON.stringify(exported), 'utf8'),
    });
    await expect(page.getByText(/Imported “content\.json”/)).toBeVisible();
    await waitForDraft(page, (draft) => draft.site?.email === 'imported@example.ng');

    await page.goto('/');
    await expect(page.locator('a[href="mailto:imported@example.ng"]').first()).toBeVisible();

    await page.goto('/admin?tab=data');
    await page.getByTestId('import-file-input').setInputFiles({
      name: 'broken.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{ not valid json', 'utf8'),
    });
    await expect(page.getByText('That file is not valid JSON.')).toBeVisible();

    page.once('dialog', (dialog) => void dialog.accept());
    await page.getByTestId('reset-draft').click();
    await expect(page.getByText('Local draft cleared')).toBeVisible();
  });
});
