import type { BriefItem } from '../context/StoreContext';
import { site as defaultSite } from '../data/site';
import { formatLongDate, formatNaira, toISODate } from './utils';

export type BriefForm = {
  name: string;
  email: string;
  phone: string;
  location: string;
  projectType: string;
  timeline: string;
  budget: string;
  notes: string;
};

export const projectTypes = [
  'A single piece',
  'A full room or home',
  'Trade or interior designer',
  'Hospitality or commercial',
  'Architectural joinery / fitted',
  'Something else',
];

export const timelineOptions = [
  'As soon as possible',
  'Within 1 – 2 months',
  'In 3 – 6 months',
  'Just planning ahead',
];

export const budgetOptions = [
  'Under ₦1,000,000',
  '₦1,000,000 – ₦3,000,000',
  '₦3,000,000 – ₦7,000,000',
  '₦7,000,000 – ₦15,000,000',
  '₦15,000,000+',
  'Not sure yet',
];

export const itemSummaryLine = (item: BriefItem) => {
  if (item.kind === 'product') {
    return `- ${item.qty} × ${item.name} (${item.finish}) — ${formatNaira(item.unitPrice)} each, ${formatNaira(item.unitPrice * item.qty)}`;
  }
  const details = item.lines.map((l) => `${l.label}: ${l.value}`).join('; ');
  return `- ${item.qty} × ${item.title} — ${formatNaira(item.unitPrice)} each, ${formatNaira(item.unitPrice * item.qty)}\n    ${details}`;
};

export function buildBriefText({
  reference,
  form,
  items,
  subtotal,
  site = defaultSite,
}: {
  reference: string;
  form: BriefForm;
  items: BriefItem[];
  subtotal: number;
  site?: { name: string; email: string; workshop: string };
}) {
  const lines: string[] = [];
  lines.push(`${site.name.toUpperCase()} — COMMISSION BRIEF`);
  lines.push(`Reference: ${reference}`);
  lines.push(`Prepared: ${formatLongDate(new Date())}`);
  lines.push('');
  lines.push('CLIENT');
  lines.push(`Name: ${form.name}`);
  lines.push(`Email: ${form.email}`);
  if (form.phone.trim()) lines.push(`Phone: ${form.phone}`);
  lines.push(`Location: ${form.location}`);
  lines.push('');
  lines.push('PROJECT');
  lines.push(`Type: ${form.projectType}`);
  lines.push(`Timeline: ${form.timeline}`);
  lines.push(`Budget guide: ${form.budget}`);
  if (form.notes.trim()) {
    lines.push('Notes:');
    lines.push(form.notes.trim());
  }
  lines.push('');
  lines.push('PIECES IN THIS BRIEF');
  if (items.length === 0) {
    lines.push('- No catalogue or studio pieces selected — the studio will advise from the notes above.');
  } else {
    for (const item of items) lines.push(itemSummaryLine(item));
    lines.push('');
    lines.push(`Estimated subtotal (indicative): ${formatNaira(subtotal)}`);
  }
  lines.push('');
  lines.push('Estimates are indicative for the selected finishes and sizes. A fixed quote follows brief review and timber allocation.');
  lines.push('');
  lines.push(`Send to: ${site.email}`);
  lines.push(site.workshop);
  return lines.join('\n');
}

export function mailtoUrl(to: string, subject: string, body: string) {
  const maxBody = 1800;
  const safeBody = body.length > maxBody ? `${body.slice(0, maxBody)}\n… (full summary available as a download)` : body;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(safeBody)}`;
}

const icsEscape = (value: string) =>
  value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');

const foldLine = (line: string) => {
  if (line.length <= 73) return line;
  const parts: string[] = [];
  let rest = line;
  parts.push(rest.slice(0, 73));
  rest = rest.slice(73);
  while (rest.length > 0) {
    parts.push(` ${rest.slice(0, 72)}`);
    rest = rest.slice(72);
  }
  return parts.join('\r\n');
};

export function buildIcs({
  uid,
  title,
  description,
  location,
  dateISO,
  start,
  durationMin = 45,
}: {
  uid: string;
  title: string;
  description: string;
  location: string;
  dateISO: string;
  start: string;
  durationMin?: number;
}) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const [hh, mm] = start.split(':').map(Number);
  const startDate = new Date(y, m - 1, d, hh, mm, 0);
  const endDate = new Date(startDate.getTime() + durationMin * 60_000);
  const local = (dt: Date) =>
    `${dt.getFullYear()}${String(dt.getMonth() + 1).padStart(2, '0')}${String(dt.getDate()).padStart(2, '0')}T${String(
      dt.getHours(),
    ).padStart(2, '0')}${String(dt.getMinutes()).padStart(2, '0')}00`;
  const stamp = `${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`;
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Iroko Woodworks//Consultations//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}@irokowoodworks.ng`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=Africa/Lagos:${local(startDate)}`,
    `DTEND;TZID=Africa/Lagos:${local(endDate)}`,
    `SUMMARY:${icsEscape(title)}`,
    `LOCATION:${icsEscape(location)}`,
    `DESCRIPTION:${icsEscape(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];
  return lines.map(foldLine).join('\r\n');
}

export const tomorrowISO = (from = new Date()) => {
  const next = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 1);
  return toISODate(next);
};
