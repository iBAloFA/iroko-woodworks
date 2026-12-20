import { describe, expect, it } from 'vitest';
import {
  asset,
  clamp,
  cn,
  darken,
  formatDate,
  formatNaira,
  formatNairaCompact,
  isValidEmail,
  isValidPhone,
  lighten,
  luminance,
  makeReference,
  mixHex,
  readingTime,
  referenceSuffix,
  roundTo,
  toISODate,
} from './utils';

describe('formatting helpers', () => {
  it('formats naira amounts without decimals', () => {
    expect(formatNaira(1_850_000)).toBe('₦1,850,000');
    expect(formatNaira(1234.6)).toBe('₦1,235');
    expect(formatNaira(0)).toBe('₦0');
  });

  it('formats compact naira amounts', () => {
    expect(formatNairaCompact(1_850_000)).toBe('₦1.9m');
    expect(formatNairaCompact(12_000_000)).toBe('₦12m');
    expect(formatNairaCompact(385_000)).toBe('₦385k');
    expect(formatNairaCompact(900)).toBe('₦900');
  });

  it('formats ISO dates into long readable dates', () => {
    expect(formatDate('2026-11-18')).toBe('18 November 2026');
    expect(formatDate('2026-05-27')).toBe('27 May 2026');
  });

  it('converts dates to local ISO date strings', () => {
    expect(toISODate(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(toISODate(new Date(2026, 11, 31))).toBe('2026-12-31');
  });

  it('estimates reading time with a one minute minimum', () => {
    expect(readingTime('')).toBe('1 min read');
    expect(readingTime(Array.from({ length: 400 }, () => 'word').join(' '))).toBe('2 min read');
  });
});

describe('math and class helpers', () => {
  it('clamps and rounds values', () => {
    expect(clamp(5, 1, 10)).toBe(5);
    expect(clamp(-2, 1, 10)).toBe(1);
    expect(clamp(99, 1, 10)).toBe(10);
    expect(roundTo(1234, 10)).toBe(1230);
    expect(roundTo(1235, 10)).toBe(1240);
  });

  it('joins truthy class names', () => {
    expect(cn('a', false, undefined, null, 'b')).toBe('a b');
  });

  it('builds asset URLs from the configured base', () => {
    expect(asset('images/hero.webp')).toBe('/images/hero.webp');
    expect(asset('/images/hero.webp')).toBe('/images/hero.webp');
  });

  it('passes uploaded and absolute image URLs through untouched', () => {
    expect(asset('data:image/webp;base64,AAAA')).toBe('data:image/webp;base64,AAAA');
    expect(asset('blob:http://localhost/123')).toBe('blob:http://localhost/123');
    expect(asset('https://example.com/photo.jpg')).toBe('https://example.com/photo.jpg');
    expect(asset('//cdn.example.com/photo.jpg')).toBe('//cdn.example.com/photo.jpg');
    expect(asset('')).toBe('');
  });
});

describe('colour helpers', () => {
  it('mixes hex colours', () => {
    expect(mixHex('#000000', '#ffffff', 0.5)).toBe('#808080');
    expect(mixHex('#000', '#fff', 1)).toBe('#ffffff');
    expect(mixHex('#000', '#fff', 0)).toBe('#000000');
  });

  it('darkens and lightens', () => {
    expect(luminance(darken('#ffffff', 0.5))).toBeLessThan(0.6);
    expect(luminance(lighten('#000000', 0.5))).toBeGreaterThan(0.4);
  });
});

describe('validation helpers', () => {
  it('validates email addresses', () => {
    expect(isValidEmail('ada@example.com')).toBe(true);
    expect(isValidEmail('  ada@example.co.uk ')).toBe(true);
    expect(isValidEmail('ada@example')).toBe(false);
    expect(isValidEmail('not-an-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('validates phone numbers by digit count', () => {
    expect(isValidPhone('+234 801 234 5678')).toBe(true);
    expect(isValidPhone('08012345678')).toBe(true);
    expect(isValidPhone('12345')).toBe(false);
    expect(isValidPhone('1234567890123456')).toBe(false);
  });
});

describe('references', () => {
  it('generates deterministic 4-character suffixes', () => {
    const a = referenceSuffix('hello');
    expect(a).toHaveLength(4);
    expect(a).toMatch(/^[A-Z2-9]{4}$/);
    expect(referenceSuffix('hello')).toBe(a);
    expect(referenceSuffix('hello')).not.toBe(referenceSuffix('world'));
  });

  it('builds dated references with a deterministic seed', () => {
    const date = new Date(2026, 11, 19, 10, 0, 0);
    const ref = makeReference('IW', date, 'seed');
    expect(ref).toMatch(/^IW-20261219-[A-Z2-9]{4}$/);
    expect(makeReference('IW', date, 'seed')).toBe(ref);
    expect(makeReference('IW-VIS', date, 'seed')).toMatch(/^IW-VIS-20261219-[A-Z2-9]{4}$/);
  });
});
