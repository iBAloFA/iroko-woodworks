import { describe, expect, it } from 'vitest';
import {
  contentJson,
  contentSizeBytes,
  countMediaUsage,
  defaultContent,
  makeId,
  newArticle,
  newProduct,
  newProject,
  newWood,
  normalizeContent,
  slugify,
  uniqueSlug,
  validateImport,
} from './content';

describe('slug helpers', () => {
  it('slugifies names into url-safe keys', () => {
    expect(slugify('Iroko Dining Table')).toBe('iroko-dining-table');
    expect(slugify('  O’Connor & Sons  ')).toBe('oconnor-sons');
    expect(slugify('!!!')).toBe('item');
  });

  it('makes unique slugs with numeric suffixes', () => {
    expect(uniqueSlug('new-piece', [])).toBe('new-piece');
    expect(uniqueSlug('new-piece', ['new-piece'])).toBe('new-piece-2');
    expect(uniqueSlug('new-piece', ['new-piece', 'new-piece-2'])).toBe('new-piece-3');
  });

  it('generates prefixed ids', () => {
    expect(makeId('media')).toMatch(/^media-[a-z0-9]+-[a-z0-9]+$/);
    expect(makeId()).toMatch(/^id-/);
  });
});

describe('defaultContent', () => {
  it('contains every editable section', () => {
    const content = defaultContent();
    expect(content.site.name).toBeTruthy();
    expect(content.home.heroTitleTop).toBeTruthy();
    expect(Object.keys(content.categoryCopy).length).toBeGreaterThan(0);
    expect(content.products.length).toBeGreaterThan(0);
    expect(content.projects.length).toBeGreaterThan(0);
    expect(content.journal.length).toBeGreaterThan(0);
    expect(content.woods.length).toBeGreaterThan(0);
    expect(content.testimonials.length).toBeGreaterThan(0);
    expect(content.faqs.length).toBeGreaterThan(0);
    expect(content.values.length).toBeGreaterThan(0);
    expect(content.processSteps.length).toBeGreaterThan(0);
    expect(content.teamRoles.length).toBeGreaterThan(0);
    expect(content.milestones.length).toBeGreaterThan(0);
    expect(content.trustLogos.length).toBeGreaterThan(0);
    expect(content.media).toEqual([]);
  });

  it('returns deep copies so edits never mutate the defaults', () => {
    const first = defaultContent();
    first.products[0].name = 'Changed';
    first.home.marqueeWords.push('Extra');
    const second = defaultContent();
    expect(second.products[0].name).not.toBe('Changed');
    expect(second.home.marqueeWords).not.toContain('Extra');
  });
});

describe('normalizeContent', () => {
  it('falls back to defaults for non-objects', () => {
    expect(normalizeContent(null).products.length).toBe(defaultContent().products.length);
    expect(normalizeContent('oops').site.name).toBe(defaultContent().site.name);
  });

  it('keeps valid sections and fills missing ones with defaults', () => {
    const content = normalizeContent({
      site: { name: 'Test Studio', tagline: 'Custom tagline', bookingSlots: ['09:00', 'bad', '14:30'] },
      home: { heroTitleTop: 'Handmade', marqueeWords: ['One', '  ', 'Two'] },
      products: [
        {
          slug: 'Custom Table',
          name: 'Custom Table',
          category: 'Tables',
          price: 750000,
          finishes: [{ name: 'Oil', multiplier: 0.05 }],
          gallery: [{ src: 'images/custom.webp', alt: 'Custom' }],
          featured: true,
        },
      ],
    });
    expect(content.site.name).toBe('Test Studio');
    expect(content.site.tagline).toBe('Custom tagline');
    expect(content.site.bookingSlots).toEqual(['09:00', '14:30']);
    expect(content.home.heroTitleTop).toBe('Handmade');
    expect(content.home.marqueeWords).toEqual(['One', 'Two']);
    expect(content.home.heroEyebrow).toBe(defaultContent().home.heroEyebrow);
    expect(content.products).toHaveLength(1);
    expect(content.products[0].slug).toBe('custom-table');
    expect(content.products[0].price).toBe(750000);
    expect(content.products[0].featured).toBe(true);
    expect(content.products[0].finishes[0].multiplier).toBe(0.05);
    expect(content.projects.length).toBe(defaultContent().projects.length);
    expect(content.journal.length).toBe(defaultContent().journal.length);
  });

  it('sanitizes invalid product fields and dedupes slugs', () => {
    const content = normalizeContent({
      products: [
        { name: 'First', slug: 'same-slug', category: 'Not a category', price: -500 },
        { name: 'Second', slug: 'same-slug', category: 'Tables', price: 'abc' },
      ],
    });
    expect(content.products).toHaveLength(1);
    expect(content.products[0].category).toBe('Tables');
    expect(content.products[0].price).toBe(0);
    expect(content.products[0].image).toBeTruthy();
    expect(content.products[0].gallery.length).toBeGreaterThan(0);
  });

  it('sanitizes journal blocks and dates', () => {
    const content = normalizeContent({
      journal: [
        {
          slug: 'story',
          title: 'Story',
          date: 'not-a-date',
          category: 'Unknown',
          body: [
            { type: 'p', text: 'Hello' },
            { type: 'h2', text: '' },
            { type: 'quote', text: 'Wise words', cite: 'Maker' },
            { type: 'list', items: ['One', '', 'Two'] },
            { type: 'weird', text: 'Falls back to paragraph' },
          ],
        },
      ],
    });
    expect(content.journal).toHaveLength(1);
    const article = content.journal[0];
    expect(article.date).toBe(defaultContent().journal[0].date);
    expect(article.body).toEqual([
      { type: 'p', text: 'Hello' },
      { type: 'quote', text: 'Wise words', cite: 'Maker' },
      { type: 'list', items: ['One', 'Two'] },
      { type: 'p', text: 'Falls back to paragraph' },
    ]);
    expect(article.category).toBe(defaultContent().journal[0].category);
  });

  it('sanitizes woods, media and extras', () => {
    const content = normalizeContent({
      woods: [
        {
          id: 'Bamboo!',
          name: 'Bamboo',
          priceMultiplier: 0.01,
          tone: ['#111111', '#222222', '#333333'],
          image: 'images/bamboo.webp',
        },
        { name: '' },
      ],
      media: [
        { id: 'm1', name: 'One', src: 'data:image/webp;base64,AAAA', size: 3, width: 10, height: 20 },
        { id: 'm1', name: 'Duplicate id', src: 'data:image/webp;base64,BBBB' },
        { id: 'm2', name: 'No source' },
      ],
      faqs: [{ question: '', answer: 'Dropped' }, { question: 'Kept?', answer: 'Yes' }],
      testimonials: [{ quote: 'Great', author: 'Ada' }, { quote: '', author: '' }],
      trustLogos: ['MTN', 42 as unknown as string, 'GTBank'],
    });
    expect(content.woods).toHaveLength(1);
    expect(content.woods[0].id).toBe('bamboo');
    expect(content.woods[0].priceMultiplier).toBe(0.1);
    expect(content.woods[0].image).toBe('images/bamboo.webp');
    expect(content.media).toHaveLength(1);
    expect(content.media[0].width).toBe(10);
    expect(content.faqs).toEqual([{ question: 'Kept?', answer: 'Yes' }]);
    expect(content.testimonials).toHaveLength(1);
    expect(content.testimonials[0].author).toBe('Ada');
    expect(content.trustLogos).toEqual(['MTN', 'GTBank']);
  });
});

describe('validateImport', () => {
  it('rejects non-objects and unrelated JSON', () => {
    expect(validateImport(null).ok).toBe(false);
    expect(validateImport([]).ok).toBe(false);
    expect(validateImport({ hello: 'world' }).ok).toBe(false);
  });

  it('rejects a non-array products section', () => {
    const result = validateImport({ products: 'nope' });
    expect(result.ok).toBe(false);
    expect(result.error).toMatch(/products/i);
  });

  it('accepts a valid export and normalizes it', () => {
    const exported = JSON.parse(contentJson(defaultContent())) as Record<string, unknown>;
    const result = validateImport(exported);
    expect(result.ok).toBe(true);
    expect(result.content?.products).toHaveLength(defaultContent().products.length);
    expect(result.content?.products[0].slug).toBe(defaultContent().products[0].slug);
    expect(result.content?.site.name).toBe(defaultContent().site.name);
  });

  it('accepts a partial payload with at least one known section', () => {
    const result = validateImport({ site: { name: 'Partial Studio' } });
    expect(result.ok).toBe(true);
    expect(result.content?.site.name).toBe('Partial Studio');
    expect(result.content?.products.length).toBe(defaultContent().products.length);
  });
});

describe('factories', () => {
  it('creates products with unique slugs', () => {
    const product = newProduct(['new-piece']);
    expect(product.slug).toBe('new-piece-2');
    expect(product.finishes.length).toBe(1);
    expect(product.gallery[0].src).toBe(product.image);
  });

  it('creates projects and articles with unique slugs', () => {
    expect(newProject(['new-space']).slug).toBe('new-space-2');
    expect(newArticle([]).slug).toBe('new-story');
    expect(newArticle(['new-story']).slug).toBe('new-story-2');
    expect(newArticle([]).body.length).toBe(1);
  });

  it('creates a configurable timber with a unique id', () => {
    const wood = newWood(['new-timber']);
    expect(wood.id).toBe('new-timber-2');
    expect(wood.tone).toHaveLength(3);
    expect(wood.configurator).toBe(true);
  });
});

describe('media usage and export size', () => {
  it('counts every place an image is referenced', () => {
    const content = defaultContent();
    const src = 'data:image/webp;base64,AAAA';
    content.home.heroImage = src;
    content.products[0].image = src;
    content.products[0].gallery.push({ src, alt: 'Extra' });
    content.products[1].gallery = [{ src, alt: 'Second product' }];
    content.projects[0].image = src;
    content.journal[0].image = src;
    expect(countMediaUsage(content, src)).toBe(6);
    expect(countMediaUsage(content, '')).toBe(0);
    expect(countMediaUsage(content, 'images/hero.webp')).toBeGreaterThan(0);
  });

  it('serializes content as pretty JSON with an export timestamp', () => {
    const raw = contentJson(defaultContent());
    expect(raw).toContain('\n  "site": {');
    const parsed = JSON.parse(raw) as { exportedAt?: string; site?: { name?: string } };
    expect(typeof parsed.exportedAt).toBe('string');
    expect(parsed.site?.name).toBe(defaultContent().site.name);
  });

  it('measures serialized size', () => {
    const size = contentSizeBytes(defaultContent());
    expect(size).toBeGreaterThan(1000);
  });
});
