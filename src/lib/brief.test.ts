import { describe, expect, it } from 'vitest';
import {
  budgetOptions,
  buildBriefText,
  buildIcs,
  itemSummaryLine,
  mailtoUrl,
  projectTypes,
  timelineOptions,
  tomorrowISO,
  type BriefForm,
} from './brief';
import { defaultDesign, designSummaryLines, designTitle } from './design';
import type { BriefCustomItem, BriefProductItem } from '../context/StoreContext';

const form: BriefForm = {
  name: 'Ada Okonkwo',
  email: 'ada@example.com',
  phone: '+234 801 234 5678',
  location: 'Lekki, Lagos',
  projectType: projectTypes[0],
  timeline: timelineOptions[1],
  budget: budgetOptions[2],
  notes: 'Ideally before Christmas.',
};

const productItem: BriefProductItem = {
  id: 'product:emi-dining-table:Natural oil',
  kind: 'product',
  slug: 'emi-dining-table',
  name: 'Emi Dining Table',
  image: 'images/products/emi-dining-table.webp',
  category: 'Tables',
  finish: 'Natural oil',
  finishMultiplier: 0,
  unitPrice: 1_850_000,
  qty: 2,
};

const config = { ...defaultDesign('dining-table'), width: 240, depth: 100, addons: ['brass-inlay'] };
const customItem: BriefCustomItem = {
  id: 'custom:test',
  kind: 'custom',
  title: designTitle(config),
  lines: designSummaryLines(config),
  unitPrice: 2_400_000,
  qty: 1,
  config,
};

describe('brief text', () => {
  it('summarises catalogue and studio items', () => {
    expect(itemSummaryLine(productItem)).toBe(
      '- 2 × Emi Dining Table (Natural oil) — ₦1,850,000 each, ₦3,700,000',
    );
    const customLine = itemSummaryLine(customItem);
    expect(customLine).toContain('- 1 × Custom Dining table');
    expect(customLine).toContain('Timber:');
    expect(customLine).toContain('Add-ons: Brass bow-tie inlays');
  });

  it('builds a complete plain-text brief', () => {
    const text = buildBriefText({
      reference: 'IW-20261219-ABCD',
      form,
      items: [productItem, customItem],
      subtotal: 6_100_000,
    });
    expect(text).toContain('IROKO WOODWORKS — COMMISSION BRIEF');
    expect(text).toContain('Reference: IW-20261219-ABCD');
    expect(text).toContain('Name: Ada Okonkwo');
    expect(text).toContain('Timeline: Within 1 – 2 months');
    expect(text).toContain('Notes:\nIdeally before Christmas.');
    expect(text).toContain('Estimated subtotal (indicative): ₦6,100,000');
    expect(text).toContain('Send to: hello@irokowoodworks.ng');
  });

  it('notes when no pieces were selected', () => {
    const text = buildBriefText({ reference: 'IW-1', form: { ...form, notes: '' }, items: [], subtotal: 0 });
    expect(text).toContain('No catalogue or studio pieces selected');
    expect(text).not.toContain('Budget guide: ₦3,000,000 – ₦7,000,000\nNotes');
  });

  it('encodes mailto links and truncates very long bodies', () => {
    const url = mailtoUrl('hello@example.com', 'My brief & notes', 'Line one\nLine two');
    expect(url.startsWith('mailto:hello@example.com?subject=')).toBe(true);
    expect(url).toContain('My%20brief%20%26%20notes');
    expect(url).toContain('Line%20one%0ALine%20two');

    const long = mailtoUrl('hello@example.com', 'Long', 'x'.repeat(5000));
    expect(long.length).toBeLessThan(3000);
    expect(decodeURIComponent(long)).toContain('full summary available as a download');
  });
});

describe('calendar export', () => {
  it('builds a valid VEVENT in West Africa Time', () => {
    const ics = buildIcs({
      uid: 'iw-vis-20270105-abcd',
      title: 'Iroko Woodworks — Atelier visit (Ada, Okonkwo)',
      description: 'Line one\nLine two; with, punctuation',
      location: 'Ogudu Workshop, Lagos',
      dateISO: '2027-01-05',
      start: '10:00',
      durationMin: 45,
    });
    expect(ics).toContain('BEGIN:VCALENDAR\r\n');
    expect(ics).toContain('VERSION:2.0');
    expect(ics).toContain('UID:iw-vis-20270105-abcd@irokowoodworks.ng');
    expect(ics).toContain('DTSTART;TZID=Africa/Lagos:20270105T100000');
    expect(ics).toContain('DTEND;TZID=Africa/Lagos:20270105T104500');
    expect(ics).toContain('SUMMARY:Iroko Woodworks — Atelier visit (Ada\\, Okonkwo)');
    expect(ics).toContain('DESCRIPTION:Line one\\nLine two\\; with\\, punctuation');
    expect(ics).toContain('LOCATION:Ogudu Workshop\\, Lagos');
    expect(ics.trim().endsWith('END:VCALENDAR')).toBe(true);
    expect(ics.split('\r\n').every((line) => line.length <= 75)).toBe(true);
  });

  it('rolls over midnight correctly', () => {
    const ics = buildIcs({
      uid: 'u',
      title: 'Late visit',
      description: '',
      location: '',
      dateISO: '2027-01-05',
      start: '23:30',
      durationMin: 45,
    });
    expect(ics).toContain('DTEND;TZID=Africa/Lagos:20270106T001500');
  });
});

describe('date helper', () => {
  it('returns the next local calendar day', () => {
    expect(tomorrowISO(new Date(2026, 11, 31, 23, 59))).toBe('2027-01-01');
    expect(tomorrowISO(new Date(2026, 1, 28, 8, 0))).toBe('2026-03-01');
  });
});
