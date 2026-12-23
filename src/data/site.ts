export const site = {
  name: 'Iroko Woodworks',
  shortName: 'Iroko',
  tagline: 'Furniture with roots.',
  description:
    'Iroko Woodworks designs and builds made-to-order furniture and architectural joinery in Lagos — solid timber, quiet joinery, and pieces made to be kept.',
  email: 'hello@irokowoodworks.ng',
  location: 'Lagos, Nigeria',
  workshop: 'Ogudu Workshop, Lagos · Visits by appointment',
  hours: ['Mon – Fri · 9:00 – 17:00', 'Saturday · 10:00 – 14:00', 'Sunday · Closed'],
  baseUrl: (import.meta.env.VITE_SITE_URL ?? 'https://ibalofa.github.io/iroko-woodworks').replace(
    /\/+$/,
    '',
  ),
  bookingSlots: ['10:00', '11:30', '14:00', '15:30'],
  stats: [
    { value: '12', suffix: 'yrs', label: 'At the bench' },
    { value: '480', suffix: '+', label: 'Pieces delivered' },
    { value: '36', suffix: 'mo', label: 'Structural guarantee' },
    { value: '9', suffix: 'wk', label: 'Typical full room' },
  ],
} as const;

export const categoryCopy: Record<string, { title: string; intro: string }> = {
  All: {
    title: 'The Collection',
    intro: 'Twelve pieces we love making — each one a starting point, never a limit.',
  },
  Seating: {
    title: 'Seating',
    intro: 'Lounge chairs and benches built low, deep and generous.',
  },
  Tables: {
    title: 'Tables',
    intro: 'Dining tables, coffee tables and side tables cut from timber with a past.',
  },
  Storage: {
    title: 'Storage',
    intro: 'Consoles, shelving and wardrobes that bring order without shouting.',
  },
  Bedroom: {
    title: 'Bedroom',
    intro: 'Beds and fitted pieces for the quietest room in the house.',
  },
  Work: {
    title: 'Work',
    intro: 'Desks and workspaces made for focus — and for looking up from.',
  },
  Architectural: {
    title: 'Architectural',
    intro: 'Doors, kitchens and built-ins that become part of the architecture.',
  },
};

export const nextBookingLabel = (date = new Date()) => {
  const next = new Date(date.getFullYear(), date.getMonth() + 1, 1);
  return new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' }).format(next);
};
