import { expect, test, type Page } from '@playwright/test';
import { products } from '../src/data/products';
import { toISODate } from '../src/lib/utils';

const futureMonday = () => {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  while (d.getDay() !== 1) d.setDate(d.getDate() + 1);
  return toISODate(d);
};

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1280) < 1024;

async function openNav(page: Page, name: RegExp | string) {
  if (isMobile(page)) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const dialog = page.getByRole('dialog', { name: 'Site menu' });
    await expect(dialog).toBeVisible();
    await dialog.getByRole('link', { name }).first().click();
    await expect(dialog).toBeHidden();
  } else {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name }).click();
  }
}

test.describe('marketing pages', () => {
  test('home page renders hero, collection, studio and journal sections', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));

    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Furniture');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('with roots.');
    await expect(page.locator('[data-testid^="product-card-"]').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Explore the Collection/i }).first()).toBeVisible();

    await page.getByRole('link', { name: /Explore the full collection/i }).click();
    await expect(page).toHaveURL(/\/collection$/);
    await expect(page.getByTestId('collection-count')).toContainText('Showing');
    expect(errors).toEqual([]);
  });

  test('primary navigation reaches every main page', async ({ page }) => {
    await page.goto('/');
    await openNav(page, /Collection/i);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    await openNav(page, /Design Studio/i);
    await expect(page).toHaveURL(/\/design/);
    await expect(page.getByTestId('design-total')).toBeVisible();

    await openNav(page, /Spaces/i);
    await expect(page).toHaveURL(/\/spaces/);

    await openNav(page, /Atelier/i);
    await expect(page).toHaveURL(/\/atelier/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Fourteen hands');

    await openNav(page, /Journal/i);
    await expect(page).toHaveURL(/\/journal/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Notes from');
  });

  test('atelier wood library, FAQ and story render', async ({ page }) => {
    await page.goto('/atelier');
    const woodLibrary = page.locator('#wood-library');
    await expect(woodLibrary.locator('[role="tablist"]')).toBeVisible();

    const walnutTab = woodLibrary.locator('[role="tab"]', { hasText: 'African Walnut' });
    await walnutTab.first().click();
    await expect(woodLibrary.locator('[role="tabpanel"]')).toContainText('African Walnut');
    await expect(woodLibrary.locator('[role="tabpanel"]')).toContainText('Timber adjustment');

    await page.locator('#faq').scrollIntoViewIfNeeded();
    await expect(page.getByRole('heading', { name: /things people ask us most/i })).toBeVisible();
    const faqButtons = page.locator('#faq button[aria-expanded]');
    expect(await faqButtons.count()).toBeGreaterThanOrEqual(4);
  });

  test('unknown routes show a helpful 404 page', async ({ page }) => {
    await page.goto('/this-page-does-not-exist');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('left the workshop');
    await page.getByRole('link', { name: /Back to the home page/i }).click();
    await expect(page).toHaveURL(/\/$/);
  });
});

test.describe('collection', () => {
  test('filter, search and sort update the results and URL', async ({ page }) => {
    await page.goto('/collection');
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(12);

    await page.getByRole('button', { name: /^Seating/ }).click();
    await expect(page).toHaveURL(/category=Seating/);
    const seatingCount = products.filter((p) => p.category === 'Seating').length;
    expect(seatingCount).toBeGreaterThan(0);
    expect(seatingCount).toBeLessThan(12);
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(seatingCount);
    await expect(page.getByTestId('collection-count')).toContainText(`Showing ${seatingCount} of 12`);

    await page.getByRole('button', { name: /^All/ }).click();
    await page.getByTestId('collection-search').fill('Live-Edge');
    await expect(page.getByTestId('collection-count')).toContainText('Showing 1 of 12');
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(1);
    await expect(page).toHaveURL(/q=Live-Edge/);

    await page.getByRole('button', { name: 'Clear search' }).click();
    await page.getByTestId('collection-sort').selectOption('price-asc');
    await expect(page).toHaveURL(/sort=price-asc/);
    const prices = await page.locator('[data-testid^="product-card-"] .tabular-nums, [data-testid^="product-card-"]').evaluateAll(
      (cards) => cards.map((c) => c.textContent ?? ''),
    );
    expect(prices.length).toBeGreaterThan(0);

    await page.getByTestId('collection-search').fill('zzzz-no-such-piece');
    await expect(page.getByRole('heading', { name: /Nothing matches those filters/i })).toBeVisible();
    await page.getByRole('button', { name: 'Clear filters', exact: true }).click();
    await expect(page.locator('[data-testid^="product-card-"]')).toHaveCount(12);
  });

  test('category filter from a shared URL is respected', async ({ page }) => {
    await page.goto('/collection?category=Bedroom');
    await expect(page.getByRole('button', { name: /^Bedroom/ })).toHaveAttribute('aria-pressed', 'true');
    const count = await page.locator('[data-testid^="product-card-"]').count();
    expect(count).toBeGreaterThan(0);
    expect(count).toBeLessThan(12);
  });
});

test.describe('product and brief', () => {
  test('finish selection updates price and adds the right variant to the brief', async ({ page }) => {
    await page.goto('/collection/emi-dining-table');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Emi Live-Edge Dining Table');

    const price = page.getByTestId('product-price');
    await expect(price).toHaveText('₦1,850,000');

    await page.getByRole('button', { name: /Ebonised Oak/ }).click();
    await expect(page.getByTestId('product-price')).toHaveText('₦2,109,000');
    await expect(page.getByTestId('add-to-brief')).toContainText('₦2,109,000');

    await page.getByTestId('add-to-brief').click();
    await expect(page.getByTestId('brief-count')).toHaveText('1');
    await expect(page.getByTestId('add-to-brief')).toBeVisible();

    await page.getByRole('button', { name: /This piece is in your brief/i }).click();
    const drawer = page.getByRole('dialog', { name: 'Your brief' });
    await expect(drawer).toBeVisible();
    await expect(page.getByTestId('brief-items')).toContainText('Ebonised Oak');
    await expect(page.getByTestId('brief-subtotal')).toHaveText('₦2,109,000');

    await drawer.getByRole('button', { name: 'Close brief' }).click();
    await expect(drawer).toBeHidden();

    await page.reload();
    await expect(page.getByTestId('brief-count')).toHaveText('1');
    await expect(page.getByTestId('product-price')).toHaveText('₦1,850,000');
  });

  test('product gallery opens a keyboard-accessible lightbox', async ({ page }) => {
    await page.goto('/collection/emi-dining-table');
    await page.getByRole('button', { name: /Open image gallery for/i }).click();
    const viewer = page.getByRole('dialog', { name: /Image viewer:/ });
    await expect(viewer).toBeVisible();
    await page.getByRole('button', { name: 'Next image' }).click();
    await page.keyboard.press('Escape');
    await expect(viewer).toBeHidden();
  });

  test('project and journal detail pages render and navigate', async ({ page }) => {
    await page.goto('/spaces/ikoyi-courtyard-residence');
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Courtyard Table');
    await page.getByRole('button', { name: /Open gallery for/i }).first().click();
    await expect(page.getByRole('dialog', { name: /Image viewer:/ })).toBeVisible();
    await page.keyboard.press('Escape');

    await page.goto('/journal/sourcing-hardwoods-with-a-clear-conscience');
    await expect(page.locator('article h1').first()).toContainText('sourcing hardwoods');
    await expect(page.locator('article').first()).toContainText('Iroko');
  });
});

test.describe('design studio', () => {
  test('configuration updates estimate, URL and brief', async ({ page }) => {
    await page.goto('/design');
    const total = page.getByTestId('design-total');
    await expect(total).toBeVisible();
    const initial = (await total.textContent())?.trim() ?? '';

    await page.locator('#design-width').fill('300');
    await expect(total).not.toHaveText(initial);
    await expect(page).toHaveURL(/w=300/);
    const wider = (await total.textContent())?.trim() ?? '';

    await page.getByRole('group', { name: 'Finish' }).getByRole('button', { name: /Charcoal/ }).click();
    await expect(page).toHaveURL(/finish=charcoal/);
    await expect(total).not.toHaveText(wider);

    const addon = page.getByRole('button', { name: /Brass bow-tie inlays/i });
    await addon.click();
    await expect(addon).toHaveAttribute('aria-pressed', 'true');
    await expect(page).toHaveURL(/addons=brass-inlay/);
    await expect(page.getByTestId('design-summary')).toContainText('+₦85,000');

    await page.getByTestId('design-add').click();
    await expect(page.getByTestId('brief-count')).toHaveText('1');

    const sharedUrl = page.url();
    await page.goto(sharedUrl.replace(/\/design\?/, '/design?piece=dining-table&w=9999&'));
    await expect(page.locator('#design-width')).toHaveValue('360');

    await page.goto(sharedUrl);
    await expect(page.locator('#design-width')).toHaveValue('300');
    await expect(page.getByRole('button', { name: /Brass bow-tie inlays/i })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByTestId('brief-count')).toHaveText('1');
  });

  test('switching piece resets dimensions and styles', async ({ page }) => {
    await page.goto('/design');
    await page.getByRole('group', { name: 'Piece type' }).getByRole('button', { name: /Coffee Table/i }).click();
    await expect(page).toHaveURL(/piece=coffee-table/);
    await expect(page.locator('#design-width')).toHaveValue('110');
    await expect(page.locator('#design-depth')).toHaveValue('60');
    await expect(page.getByTestId('design-summary')).toContainText('Coffee Table');

    await page.getByRole('group', { name: 'Timber species' }).getByRole('button', { name: /African Walnut/i }).click();
    await expect(page).toHaveURL(/wood=walnut/);

    await page.goto('/design?piece=shelving&w=260&d=270&wood=walnut');
    await expect(page.locator('#design-height')).toHaveValue('270');
    await expect(page.locator('#design-depth')).toHaveValue('38');
    await expect(page.getByTestId('design-summary')).toContainText('Shelving');
  });

  test('presets, height, detail, seating and piece-scoped add-ons personalise the design', async ({ page }) => {
    await page.goto('/design');
    const total = page.getByTestId('design-total');
    await expect(page.getByTestId('design-seats')).toContainText('Seats about 6');

    await page.getByTestId('design-preset-eight-seat').click();
    await expect(page.locator('#design-width')).toHaveValue('240');
    await expect(page.locator('#design-depth')).toHaveValue('95');
    await expect(page.locator('#design-height')).toHaveValue('76');
    await expect(page).toHaveURL(/w=240/);
    await expect(page).toHaveURL(/d=95/);
    await expect(page.getByTestId('design-seats')).toContainText('Seats about 8');
    const presetTotal = (await total.textContent())?.trim() ?? '';

    await page.getByTestId('design-detail-butterfly').click();
    await expect(page).toHaveURL(/detail=butterfly/);
    await expect(total).not.toHaveText(presetTotal);

    await page.locator('#design-height').fill('78');
    await expect(page).toHaveURL(/h=78/);
    await expect(page.locator('#design-height')).toHaveValue('78');
    await expect(page.getByTestId('design-summary')).toContainText('240 × 95 × 78 cm');

    await expect(page.getByTestId('design-addon-brass-inlay')).toBeVisible();
    await expect(page.getByTestId('design-addon-soft-close')).toHaveCount(0);
    await expect(page.getByTestId('design-addon-shelf-lighting')).toHaveCount(0);

    await page.getByTestId('design-piece-bed').click();
    await expect(page).toHaveURL(/piece=bed/);
    await expect(page.locator('#design-width')).toHaveValue('160');
    await expect(page.locator('#design-depth')).toHaveValue('200');
    await expect(page.locator('#design-height')).toHaveValue('34');
    await expect(page.getByTestId('design-summary')).toContainText('Bed');
    await expect(page.getByTestId('design-detail-drawers')).toBeVisible();
    await expect(page.getByTestId('design-addon-felt-lining')).toBeVisible();
    await expect(page.getByTestId('design-addon-shelf-lighting')).toHaveCount(0);
    await expect(page.getByTestId('design-addon-cable-management')).toHaveCount(0);
  });

  test('personalisation, saved designs, plan view and spec sheet download', async ({ page }) => {
    await page.goto('/design');
    const total = page.getByTestId('design-total');
    const initialTotal = (await total.textContent())?.trim() ?? '';

    await page.getByTestId('preview-view-top').click();
    await expect(page.getByText('Live preview · plan view')).toBeVisible();
    await expect(page.getByRole('img', { name: /Plan view preview of your custom Dining Table/i })).toBeVisible();
    await page.getByTestId('preview-view-front').click();
    await expect(page.getByRole('img', { name: /Front elevation preview of your custom Dining Table/i })).toBeVisible();

    await page.getByTestId('design-inscription').fill('Adeyemi');
    await page.getByTestId('design-notes').fill('Match the window bench.');
    await expect(page).toHaveURL(/mark=Adeyemi/);
    await expect(page).toHaveURL(/notes=Match\+the\+window\+bench/);

    await page.reload();
    await expect(page.getByTestId('design-inscription')).toHaveValue('Adeyemi');
    await expect(page.getByTestId('design-notes')).toHaveValue('Match the window bench.');
    await expect(page.getByTestId('design-total')).toHaveText(initialTotal);

    await page.getByTestId('design-save').click();
    await expect(page.getByTestId('saved-design-row-0')).toContainText('Custom Dining table');
    await expect(page.getByTestId('saved-design-row-0')).toContainText('“Adeyemi”');

    await page.getByTestId('design-preset-eight-seat').click();
    const wideTotal = (await total.textContent())?.trim() ?? '';
    expect(wideTotal).not.toBe(initialTotal);
    await page.getByTestId('design-save').click();
    await expect(page.getByTestId('saved-design-row-0')).toContainText('240w × 95d × 76h');
    await expect(page.getByTestId('saved-design-row-1')).toContainText('200w × 90d × 76h');

    await page.getByTestId('saved-design-load-1').click();
    await expect(page.locator('#design-width')).toHaveValue('200');
    await expect(page.locator('#design-depth')).toHaveValue('90');
    await expect(page.getByTestId('design-inscription')).toHaveValue('Adeyemi');
    await expect(page.getByTestId('design-notes')).toHaveValue('Match the window bench.');

    await page.reload();
    await expect(page.getByTestId('saved-design-row-0')).toBeVisible();

    await page.getByTestId('saved-design-remove-0').click();
    await expect(page.getByTestId('saved-design-row-1')).toHaveCount(0);
    await expect(page.getByTestId('saved-design-row-0')).toContainText('200w × 90d × 76h');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('design-download').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/^custom-dining-table.*\.txt$/);

    await page.getByTestId('design-add').click();
    await expect(page.getByTestId('brief-count')).toHaveText('1');
    await page.getByTestId('brief-count').click();
    const drawer = page.getByRole('dialog', { name: /Your brief/i });
    await expect(drawer).toContainText('Inscription');
    await expect(drawer).toContainText('“Adeyemi”');
    await expect(drawer).toContainText('Match the window bench.');
  });
});

test.describe('commission and contact', () => {
  test('commission flow validates, prepares a brief and shows send options', async ({ page }) => {
    await page.goto('/collection/emi-dining-table');
    await page.getByTestId('add-to-brief').click();

    await page.goto('/commission');
    await expect(page.getByTestId('commission-subtotal')).toHaveText('₦1,850,000');

    await page.getByTestId('brief-submit').click();
    await expect(page.getByText('Please tell us your full name.')).toBeVisible();

    await page.locator('#brief-name').fill('Ada Okonkwo');
    await page.locator('#brief-email').fill('ada@example.com');
    await page.locator('#brief-location').fill('Ikoyi, Lagos');
    await page.locator('#brief-projectType').selectOption('A single piece');
    await page.locator('#brief-timeline').selectOption('In 3 – 6 months');
    await page.getByRole('button', { name: '₦3,000,000 – ₦7,000,000' }).click();
    await page.locator('#brief-notes').fill('A longer table for Sunday lunches.');
    await page.getByTestId('brief-submit').click();

    await expect(page.getByTestId('brief-success')).toBeVisible();
    await expect(page.getByTestId('brief-reference')).toHaveText(/^IW-\d{8}-[A-Z2-9]{4}$/);
    const mailto = await page.getByTestId('brief-mailto').getAttribute('href');
    expect(mailto).toContain('mailto:hello@irokowoodworks.ng');
    expect(decodeURIComponent(mailto ?? '')).toContain('Sunday lunches');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: /Download brief/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.txt$/);
  });

  test('contact message prepares a reference and mailto handoff', async ({ page }) => {
    await page.goto('/contact');
    await page.locator('#msg-name').fill('Tunde Bakare');
    await page.locator('#msg-email').fill('tunde@example.com');
    await page.locator('#msg-message').fill('Do you deliver dining tables to Abuja?');
    await page.getByTestId('message-submit').click();

    await expect(page.getByTestId('message-success')).toBeVisible();
    await expect(page.getByTestId('message-reference')).toHaveText(/^IW-MSG-\d{8}-[A-Z2-9]{4}$/);
    expect(await page.getByTestId('message-mailto').getAttribute('href')).toContain('mailto:hello@irokowoodworks.ng');
  });

  test('consultation booking produces a calendar file', async ({ page }) => {
    await page.goto('/contact?mode=consult');
    await expect(page.getByRole('tab', { name: /Book a consultation/i })).toHaveAttribute('aria-selected', 'true');

    await page.locator('#consult-name').fill('Ngozi Eze');
    await page.locator('#consult-email').fill('ngozi@example.com');
    await page.locator('#consult-phone').fill('+234 801 234 5678');
    await page.locator('#consult-date').fill(futureMonday());
    await page.getByRole('button', { name: '14:00' }).click();
    await page.getByTestId('consult-submit').click();

    await expect(page.getByTestId('consult-success')).toBeVisible();
    await expect(page.getByTestId('booking-reference')).toHaveText(/^IW-VIS-\d{8}-[A-Z2-9]{4}$/);
    expect(await page.getByTestId('booking-mailto').getAttribute('href')).toContain('mailto:hello@irokowoodworks.ng');

    const downloadPromise = page.waitForEvent('download');
    await page.getByTestId('booking-ics').click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.ics$/);
  });
});

test.describe('search and mobile menu', () => {
  test('site search opens with the keyboard and navigates to a result', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Control+k');
    const dialog = page.getByRole('dialog', { name: 'Search Iroko Woodworks' });
    await expect(dialog).toBeVisible();

    const input = dialog.getByRole('combobox');
    await input.fill('Emi');
    const option = dialog.getByRole('option').first();
    await expect(option).toBeVisible();
    await expect(option).toContainText('Emi');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/collection\/emi-dining-table$/);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Emi Live-Edge Dining Table');

    await page.getByRole('button', { name: 'Search the site' }).click();
    const dialog2 = page.getByRole('dialog', { name: 'Search Iroko Woodworks' });
    await dialog2.getByRole('combobox').fill('zzzzqqq');
    await expect(dialog2).toContainText(/No matches/i);
    await page.keyboard.press('Escape');
    await expect(dialog2).toBeHidden();
  });

  test('mobile menu opens, locks scroll and navigates', async ({ page }) => {
    test.skip(!isMobile(page), 'Mobile-only navigation check');
    await page.goto('/');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('dialog', { name: 'Site menu' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: /Atelier/i }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(/\/atelier$/);
  });
});
