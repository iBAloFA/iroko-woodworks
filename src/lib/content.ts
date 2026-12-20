import {
  journal as defaultJournal,
  journalCategories,
  type JournalArticle,
  type JournalBlock,
  type JournalCategory,
} from '../data/journal';
import {
  products as defaultProducts,
  type GalleryImage,
  type Product,
  type ProductCategory,
} from '../data/products';
import {
  projectCategories,
  projects as defaultProjects,
  type Project,
  type ProjectCategory,
} from '../data/projects';
import { woods as defaultWoods, type Wood } from '../data/woods';
import {
  faqs as defaultFaqs,
  milestones as defaultMilestones,
  processSteps as defaultProcessSteps,
  teamRoles as defaultTeamRoles,
  testimonials as defaultTestimonials,
  trustLogos as defaultTrustLogos,
  values as defaultValues,
  type Faq,
  type Milestone,
  type ProcessStep,
  type TeamRole,
  type Testimonial,
  type Value,
} from '../data/extras';
import { categoryCopy as defaultCategoryCopy, site as defaultSite } from '../data/site';
import { categoryOrder } from '../data/products';

export type SiteSettings = {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  email: string;
  location: string;
  workshop: string;
  hours: string[];
  baseUrl: string;
  bookingSlots: string[];
  stats: { value: string; suffix: string; label: string }[];
};

export type HomeContent = {
  heroEyebrow: string;
  heroTitleTop: string;
  heroTitleLead: string;
  heroTitleAccent: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  marqueeWords: string[];
};

export type MediaItem = {
  id: string;
  name: string;
  alt: string;
  src: string;
  createdAt: string;
  size?: number;
  width?: number;
  height?: number;
};

export type Content = {
  site: SiteSettings;
  home: HomeContent;
  categoryCopy: Record<string, { title: string; intro: string }>;
  products: Product[];
  projects: Project[];
  journal: JournalArticle[];
  woods: Wood[];
  testimonials: Testimonial[];
  faqs: Faq[];
  values: Value[];
  processSteps: ProcessStep[];
  teamRoles: TeamRole[];
  milestones: Milestone[];
  trustLogos: string[];
  media: MediaItem[];
};

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const str = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback);
const text = (value: unknown, fallback = ''): string => (typeof value === 'string' ? value : fallback);
const num = (value: unknown, fallback = 0): number => {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim() !== '' && Number.isFinite(Number(value))) return Number(value);
  return fallback;
};
const bool = (value: unknown, fallback = false): boolean => (typeof value === 'boolean' ? value : fallback);
const strings = (value: unknown, fallback: string[] = []): string[] =>
  Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : fallback;
const firstString = (...values: unknown[]): string => {
  for (const value of values) if (typeof value === 'string' && value.trim()) return value.trim();
  return '';
};

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'item';

export const uniqueSlug = (base: string, existing: Iterable<string>) => {
  const taken = new Set(existing);
  const clean = slugify(base);
  if (!taken.has(clean)) return clean;
  let n = 2;
  while (taken.has(`${clean}-${n}`)) n += 1;
  return `${clean}-${n}`;
};

export const makeId = (prefix = 'id') =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

const FALLBACK_IMAGE = 'images/hero.webp';
const productCategories = categoryOrder;
const journalCategoryList = journalCategories.filter((c): c is JournalCategory => c !== 'All');
const projectCategoryList = projectCategories.filter((c): c is ProjectCategory => c !== 'All');

const defaultHome: HomeContent = {
  heroEyebrow: 'Bespoke furniture & joinery · Lagos, since 2014',
  heroTitleTop: 'Furniture',
  heroTitleLead: 'with',
  heroTitleAccent: 'roots.',
  heroSubtitle:
    'Solid-timber furniture and architectural joinery, designed and hand-built to order in our Ogudu workshop — for rooms in Lagos that deserve to feel like home.',
  heroImage: FALLBACK_IMAGE,
  heroImageAlt:
    'A sunlit Lagos living room with a low solid-iroko sofa in ivory bouclé, a round carved timber coffee table and arched windows looking out over the city.',
  marqueeWords: [
    'Solid Iroko',
    'Hand-cut joinery',
    'Made in Lagos',
    'Made to measure',
    '36-month guarantee',
    'Timber with a passport',
    'Seven species in stock',
    'Pieces made to be kept',
  ],
};

const defaultSiteSettings = (): SiteSettings => ({
  name: defaultSite.name,
  shortName: defaultSite.shortName,
  tagline: defaultSite.tagline,
  description: defaultSite.description,
  email: defaultSite.email,
  location: defaultSite.location,
  workshop: defaultSite.workshop,
  hours: [...defaultSite.hours],
  baseUrl: defaultSite.baseUrl,
  bookingSlots: [...defaultSite.bookingSlots],
  stats: defaultSite.stats.map((s) => ({ ...s })),
});

export const defaultContent = (): Content => ({
  site: defaultSiteSettings(),
  home: clone(defaultHome),
  categoryCopy: clone(defaultCategoryCopy),
  products: clone(defaultProducts),
  projects: clone(defaultProjects),
  journal: clone(defaultJournal),
  woods: clone(defaultWoods),
  testimonials: clone(defaultTestimonials),
  faqs: clone(defaultFaqs),
  values: clone(defaultValues),
  processSteps: clone(defaultProcessSteps),
  teamRoles: clone(defaultTeamRoles),
  milestones: clone(defaultMilestones),
  trustLogos: [...defaultTrustLogos],
  media: [],
});

const sanitizeGallery = (raw: unknown, fallbackAlt: string): GalleryImage[] => {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter(isRecord)
    .map((img) => ({ src: firstString(img.src, img.image, img.url), alt: str(img.alt, fallbackAlt) }))
    .filter((img) => img.src !== '');
};

const sanitizeFinish = (raw: unknown, index: number) => {
  const r = isRecord(raw) ? raw : {};
  return {
    name: firstString(r.name, r.label) || (index === 0 ? 'Natural oil' : `Finish ${index + 1}`),
    note: text(r.note),
    multiplier: Math.min(2, Math.max(0, num(r.multiplier, 0))),
  };
};

const sanitizeProduct = (raw: unknown, fallback?: Product): Product | null => {
  if (!isRecord(raw)) return null;
  const name = firstString(raw.name) || fallback?.name || '';
  const slugSource = firstString(raw.slug) || name;
  if (!slugSource) return null;
  const base = fallback ?? defaultProducts[0];
  const image = firstString(raw.image, raw.gallery && Array.isArray(raw.gallery) ? (raw.gallery[0] as Record<string, unknown> | undefined)?.src : '') || base.image || FALLBACK_IMAGE;
  const gallery = sanitizeGallery(raw.gallery, name);
  const finishesRaw = Array.isArray(raw.finishes) ? raw.finishes : [];
  const finishes = finishesRaw.map(sanitizeFinish).filter((f) => f.name.trim() !== '');
  const category = productCategories.includes(raw.category as ProductCategory)
    ? (raw.category as ProductCategory)
    : base.category;
  return {
    slug: slugify(slugSource),
    name: name || slugSource,
    category,
    tagline: text(raw.tagline, base.tagline),
    blurb: text(raw.blurb, base.blurb),
    description: text(raw.description, base.description),
    price: Math.max(0, num(raw.price, base.price)),
    ...(typeof raw.priceFrom === 'boolean' || base.priceFrom !== undefined
      ? { priceFrom: bool(raw.priceFrom, base.priceFrom ?? false) }
      : {}),
    ...(firstString(raw.badge, base.badge) ? { badge: firstString(raw.badge, base.badge) } : {}),
    ...(typeof raw.featured === 'boolean' || base.featured !== undefined
      ? { featured: bool(raw.featured, base.featured ?? false) }
      : {}),
    image,
    gallery: gallery.length ? gallery : [{ src: image, alt: name || slugSource }],
    finishes: finishes.length ? finishes : base.finishes.map((f) => ({ ...f })),
    specs: Array.isArray(raw.specs)
      ? raw.specs.filter(isRecord).map((s) => ({ label: str(s.label), value: str(s.value) }))
      : base.specs.map((s) => ({ ...s })),
    materials: Array.isArray(raw.materials) ? strings(raw.materials) : [...base.materials],
    leadTime: text(raw.leadTime, base.leadTime),
    care: Array.isArray(raw.care) ? strings(raw.care) : [...base.care],
    makerNote: text(raw.makerNote, base.makerNote),
    space: text(raw.space, base.space),
    related: Array.isArray(raw.related) ? strings(raw.related) : [...base.related],
  };
};

const sanitizeProject = (raw: unknown, fallback?: Project): Project | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title) || fallback?.title || '';
  const slugSource = firstString(raw.slug) || title;
  if (!slugSource) return null;
  const base = fallback ?? defaultProjects[0];
  const image = firstString(raw.image) || base.image || FALLBACK_IMAGE;
  const quoteRaw = isRecord(raw.quote) ? raw.quote : null;
  const quoteText = quoteRaw ? firstString(quoteRaw.text) : '';
  return {
    slug: slugify(slugSource),
    title: title || slugSource,
    subtitle: text(raw.subtitle, base.subtitle),
    location: text(raw.location, base.location),
    category: projectCategoryList.includes(raw.category as ProjectCategory)
      ? (raw.category as ProjectCategory)
      : base.category,
    year: text(raw.year, base.year),
    scope: text(raw.scope, base.scope),
    duration: text(raw.duration, base.duration),
    image,
    imageAlt: text(raw.imageAlt, base.imageAlt),
    summary: text(raw.summary, base.summary),
    facts: Array.isArray(raw.facts)
      ? raw.facts.filter(isRecord).map((f) => ({ label: str(f.label), value: str(f.value) }))
      : base.facts.map((f) => ({ ...f })),
    metrics: Array.isArray(raw.metrics)
      ? raw.metrics.filter(isRecord).map((m) => ({ value: str(m.value), label: str(m.label) }))
      : base.metrics.map((m) => ({ ...m })),
    story: Array.isArray(raw.story)
      ? raw.story.filter(isRecord).map((s) => ({
          label: str(s.label),
          title: str(s.title),
          paragraphs: strings(s.paragraphs),
        }))
      : base.story.map((s) => ({ ...s, paragraphs: [...s.paragraphs] })),
    ...(quoteText ? { quote: { text: quoteText, author: text(quoteRaw?.author) } } : {}),
    gallery: Array.isArray(raw.gallery)
      ? raw.gallery.filter(isRecord).map((g) => ({
          src: str(g.src),
          alt: str(g.alt),
          caption: str(g.caption),
        })).filter((g) => g.src)
      : base.gallery.map((g) => ({ ...g })),
    featuredProducts: Array.isArray(raw.featuredProducts)
      ? strings(raw.featuredProducts)
      : [...base.featuredProducts],
    ...(typeof raw.featured === 'boolean' || base.featured !== undefined
      ? { featured: bool(raw.featured, base.featured ?? false) }
      : {}),
  };
};

const sanitizeJournalBlock = (raw: unknown): JournalBlock | null => {
  if (!isRecord(raw)) return null;
  const blockText = text(raw.text);
  switch (raw.type) {
    case 'h2':
      return blockText ? { type: 'h2', text: blockText } : null;
    case 'quote':
      return blockText
        ? { type: 'quote', text: blockText, ...(typeof raw.cite === 'string' && raw.cite ? { cite: raw.cite } : {}) }
        : null;
    case 'list': {
      const items = strings(raw.items).filter((item) => item.trim() !== '');
      return items.length ? { type: 'list', items } : null;
    }
    case 'p':
    default:
      return blockText ? { type: 'p', text: blockText } : null;
  }
};

const sanitizeArticle = (raw: unknown, fallback?: JournalArticle): JournalArticle | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title) || fallback?.title || '';
  const slugSource = firstString(raw.slug) || title;
  if (!slugSource) return null;
  const base = fallback ?? defaultJournal[0];
  const date = /^\d{4}-\d{2}-\d{2}$/.test(str(raw.date)) ? str(raw.date) : base.date || '2026-01-01';
  const body = Array.isArray(raw.body)
    ? raw.body.map(sanitizeJournalBlock).filter((b): b is JournalBlock => b !== null)
    : base.body.map((b) => clone(b));
  return {
    slug: slugify(slugSource),
    title: title || slugSource,
    excerpt: text(raw.excerpt, base.excerpt),
    category: journalCategoryList.includes(raw.category as JournalCategory)
      ? (raw.category as JournalCategory)
      : base.category,
    readTime: text(raw.readTime, base.readTime),
    date,
    author: text(raw.author, base.author),
    authorRole: text(raw.authorRole, base.authorRole),
    image: firstString(raw.image) || base.image || FALLBACK_IMAGE,
    imageAlt: text(raw.imageAlt, base.imageAlt),
    ...(typeof raw.featured === 'boolean' || base.featured !== undefined
      ? { featured: bool(raw.featured, base.featured ?? false) }
      : {}),
    body: body.length ? body : base.body.map((b) => clone(b)),
  };
};

const sanitizeWood = (raw: unknown, fallback?: Wood): Wood | null => {
  if (!isRecord(raw)) return null;
  const name = firstString(raw.name) || fallback?.name || '';
  const idSource = firstString(raw.id, raw.slug) || name;
  if (!idSource) return null;
  const base = fallback ?? defaultWoods[0];
  const tone = Array.isArray(raw.tone) && raw.tone.length >= 3 ? raw.tone.slice(0, 3).map((c) => str(c, '#8d5628')) : [...base.tone];
  return {
    id: slugify(idSource),
    name: name || idSource,
    botanical: text(raw.botanical, base.botanical),
    origin: text(raw.origin, base.origin),
    janka: text(raw.janka, base.janka),
    tone: [tone[0] || base.tone[0], tone[1] || base.tone[1], tone[2] || base.tone[2]],
    character: text(raw.character, base.character),
    description: text(raw.description, base.description),
    bestFor: text(raw.bestFor, base.bestFor),
    finish: text(raw.finish, base.finish),
    priceMultiplier: Math.max(0.1, num(raw.priceMultiplier, base.priceMultiplier)),
    configurator: bool(raw.configurator, base.configurator),
    ...(firstString(raw.image) ? { image: firstString(raw.image) } : {}),
  };
};

const sanitizeTestimonial = (raw: unknown): Testimonial | null => {
  if (!isRecord(raw)) return null;
  const quote = firstString(raw.quote);
  const author = firstString(raw.author);
  if (!quote && !author) return null;
  return {
    quote: quote || text(raw.quote),
    author: author || 'Client',
    role: text(raw.role),
    location: text(raw.location),
    piece: text(raw.piece),
  };
};

const sanitizeFaq = (raw: unknown): Faq | null => {
  if (!isRecord(raw)) return null;
  const question = firstString(raw.question);
  if (!question) return null;
  return { question, answer: text(raw.answer) };
};

const sanitizeValue = (raw: unknown): Value | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title);
  if (!title) return null;
  return { title, body: text(raw.body) };
};

const sanitizeProcessStep = (raw: unknown, index: number): ProcessStep | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title);
  if (!title) return null;
  return {
    number: firstString(raw.number) || String(index + 1).padStart(2, '0'),
    title,
    body: text(raw.body),
    duration: text(raw.duration),
  };
};

const sanitizeTeamRole = (raw: unknown): TeamRole | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title);
  if (!title) return null;
  return { title, count: text(raw.count), body: text(raw.body) };
};

const sanitizeMilestone = (raw: unknown): Milestone | null => {
  if (!isRecord(raw)) return null;
  const title = firstString(raw.title);
  if (!title) return null;
  return { year: text(raw.year), title, body: text(raw.body) };
};

const sanitizeMedia = (raw: unknown): MediaItem | null => {
  if (!isRecord(raw)) return null;
  const src = firstString(raw.src, raw.url);
  if (!src) return null;
  const item: MediaItem = {
    id: firstString(raw.id) || makeId('media'),
    name: firstString(raw.name) || 'Uploaded image',
    alt: text(raw.alt),
    src,
    createdAt: firstString(raw.createdAt) || new Date().toISOString(),
  };
  const size = num(raw.size, -1);
  if (size >= 0) item.size = size;
  const width = num(raw.width, 0);
  const height = num(raw.height, 0);
  if (width > 0) item.width = width;
  if (height > 0) item.height = height;
  return item;
};

const sanitizeList = <T,>(
  raw: unknown,
  sanitizer: (item: unknown, index: number) => T | null,
  fallback: T[],
): T[] => {
  if (!Array.isArray(raw)) return fallback;
  return raw.map((item, index) => sanitizer(item, index)).filter((item): item is T => item !== null);
};

const dedupeBy = <T,>(items: T[], key: (item: T) => string): T[] => {
  const seen = new Set<string>();
  const out: T[] = [];
  for (const item of items) {
    const value = key(item);
    if (seen.has(value)) continue;
    seen.add(value);
    out.push(item);
  }
  return out;
};

const sanitizeSite = (raw: unknown): SiteSettings => {
  const base = defaultSiteSettings();
  if (!isRecord(raw)) return base;
  const stats = Array.isArray(raw.stats)
    ? raw.stats
        .filter(isRecord)
        .map((s) => ({ value: str(s.value), suffix: str(s.suffix), label: str(s.label) }))
        .filter((s) => s.label || s.value)
    : base.stats;
  const hours = strings(raw.hours);
  const bookingSlots = strings(raw.bookingSlots).filter((slot) => /^\d{2}:\d{2}$/.test(slot));
  return {
    name: firstString(raw.name, base.name),
    shortName: firstString(raw.shortName, base.shortName),
    tagline: firstString(raw.tagline, base.tagline),
    description: text(raw.description, base.description),
    email: firstString(raw.email, base.email),
    location: firstString(raw.location, base.location),
    workshop: firstString(raw.workshop, base.workshop),
    hours: hours.length ? hours : base.hours,
    baseUrl: firstString(raw.baseUrl, base.baseUrl),
    bookingSlots: bookingSlots.length ? bookingSlots : base.bookingSlots,
    stats: stats.length ? stats : base.stats,
  };
};

const sanitizeHome = (raw: unknown): HomeContent => {
  if (!isRecord(raw)) return clone(defaultHome);
  const marquee = strings(raw.marqueeWords).filter((word) => word.trim() !== '');
  return {
    heroEyebrow: text(raw.heroEyebrow, defaultHome.heroEyebrow),
    heroTitleTop: firstString(raw.heroTitleTop, defaultHome.heroTitleTop),
    heroTitleLead: firstString(raw.heroTitleLead, defaultHome.heroTitleLead),
    heroTitleAccent: firstString(raw.heroTitleAccent, defaultHome.heroTitleAccent),
    heroSubtitle: text(raw.heroSubtitle, defaultHome.heroSubtitle),
    heroImage: firstString(raw.heroImage, defaultHome.heroImage),
    heroImageAlt: text(raw.heroImageAlt, defaultHome.heroImageAlt),
    marqueeWords: marquee.length ? marquee : [...defaultHome.marqueeWords],
  };
};

const sanitizeCategoryCopy = (raw: unknown): Record<string, { title: string; intro: string }> => {
  const base = clone(defaultCategoryCopy);
  if (!isRecord(raw)) return base;
  for (const [key, value] of Object.entries(raw)) {
    const current = base[key] ?? { title: key, intro: '' };
    if (!isRecord(value)) continue;
    base[key] = {
      title: firstString(value.title, current.title),
      intro: text(value.intro, current.intro),
    };
  }
  return base;
};

/** Validate and fill an arbitrary (possibly partial/imported) content payload. */
export const normalizeContent = (raw: unknown): Content => {
  const base = defaultContent();
  if (!isRecord(raw)) return base;
  const products = dedupeBy(sanitizeList(raw.products, (item) => sanitizeProduct(item), base.products), (p) => p.slug);
  const projects = dedupeBy(sanitizeList(raw.projects, (item) => sanitizeProject(item), base.projects), (p) => p.slug);
  const journal = dedupeBy(sanitizeList(raw.journal, (item) => sanitizeArticle(item), base.journal), (a) => a.slug);
  const woods = dedupeBy(sanitizeList(raw.woods, (item) => sanitizeWood(item), base.woods), (w) => w.id);
  const media = dedupeBy(sanitizeList(raw.media, sanitizeMedia, base.media), (m) => m.id);
  return {
    site: sanitizeSite(raw.site),
    home: sanitizeHome(raw.home),
    categoryCopy: sanitizeCategoryCopy(raw.categoryCopy),
    products: products.length ? products : base.products,
    projects: projects.length ? projects : base.projects,
    journal: journal.length ? journal : base.journal,
    woods: woods.length ? woods : base.woods,
    testimonials: sanitizeList(raw.testimonials, sanitizeTestimonial, base.testimonials),
    faqs: sanitizeList(raw.faqs, sanitizeFaq, base.faqs),
    values: sanitizeList(raw.values, sanitizeValue, base.values),
    processSteps: sanitizeList(raw.processSteps, sanitizeProcessStep, base.processSteps),
    teamRoles: sanitizeList(raw.teamRoles, sanitizeTeamRole, base.teamRoles),
    milestones: sanitizeList(raw.milestones, sanitizeMilestone, base.milestones),
    trustLogos: Array.isArray(raw.trustLogos) ? strings(raw.trustLogos) : base.trustLogos,
    media,
  };
};

export const validateImport = (raw: unknown): { ok: boolean; error?: string; content?: Content } => {
  if (!isRecord(raw)) return { ok: false, error: 'The file does not contain a JSON object.' };
  const known = ['site', 'home', 'categoryCopy', 'products', 'projects', 'journal', 'woods', 'testimonials', 'faqs', 'media'];
  if (!known.some((key) => key in raw)) {
    return { ok: false, error: 'No Iroko content sections (products, projects, site, journal…) were found in this file.' };
  }
  if (raw.products !== undefined && !Array.isArray(raw.products)) {
    return { ok: false, error: '“products” must be a list.' };
  }
  return { ok: true, content: normalizeContent(raw) };
};

export const newProduct = (existingSlugs: string[]): Product => ({
  slug: uniqueSlug('new-piece', existingSlugs),
  name: 'New piece',
  category: 'Tables',
  tagline: 'A short, memorable line.',
  blurb: 'A one-sentence summary shown on cards.',
  description: 'Tell the story of this piece, its timber and how it is made.',
  price: 500_000,
  image: FALLBACK_IMAGE,
  gallery: [{ src: FALLBACK_IMAGE, alt: 'New piece' }],
  finishes: [{ name: 'Natural oil', note: 'Hand-rubbed oil and wax', multiplier: 0 }],
  specs: [{ label: 'Dimensions', value: 'W × D × H cm' }],
  materials: ['Iroko'],
  leadTime: '4–6 weeks',
  care: ['Dust with a soft, dry cloth.'],
  makerNote: 'Add a note from the maker.',
  space: 'Living room',
  related: [],
});

export const newProject = (existingSlugs: string[]): Project => ({
  slug: uniqueSlug('new-space', existingSlugs),
  title: 'New space',
  subtitle: 'A one-line description of the room.',
  location: 'Lagos, Nigeria',
  category: 'Residential',
  year: String(new Date().getFullYear()),
  scope: 'Scope of work',
  duration: '8 weeks',
  image: FALLBACK_IMAGE,
  imageAlt: 'Completed project by Iroko Woodworks',
  summary: 'A short summary for cards and search.',
  facts: [{ label: 'Client', value: 'Private residence' }],
  metrics: [{ value: '1', label: 'Pieces made' }],
  story: [{ label: '01 · The brief', title: 'A room with a purpose', paragraphs: ['Tell the story here.'] }],
  gallery: [{ src: FALLBACK_IMAGE, alt: 'Completed project by Iroko Woodworks', caption: '' }],
  featuredProducts: [],
  featured: false,
});

export const newArticle = (existingSlugs: string[]): JournalArticle => ({
  slug: uniqueSlug('new-story', existingSlugs),
  title: 'New story',
  excerpt: 'A short summary shown on cards and in search.',
  category: 'Craft',
  readTime: '4 min read',
  date: new Date().toISOString().slice(0, 10),
  author: 'Iroko Woodworks',
  authorRole: 'The studio',
  image: FALLBACK_IMAGE,
  imageAlt: 'Notes from the Iroko Woodworks bench',
  body: [{ type: 'p', text: 'Start writing your story here.' }],
});

export const newWood = (existingIds: string[]): Wood => ({
  id: uniqueSlug('new-timber', existingIds),
  name: 'New timber',
  botanical: 'Species name',
  origin: 'Origin',
  janka: '4.5 kN',
  tone: ['#cf9650', '#8d5628', '#4b2a14'],
  character: 'Describe the tone and grain.',
  description: 'Describe how the timber works, dries and finishes.',
  bestFor: 'Where this timber shines.',
  finish: 'Hand-rubbed oil and wax',
  priceMultiplier: 1,
  configurator: true,
  image: '',
});

export const countMediaUsage = (content: Content, src: string): number => {
  if (!src) return 0;
  let count = 0;
  for (const product of content.products) {
    if (product.image === src) count += 1;
    for (const item of product.gallery) if (item.src === src) count += 1;
  }
  for (const project of content.projects) {
    if (project.image === src) count += 1;
    for (const item of project.gallery) if (item.src === src) count += 1;
  }
  for (const article of content.journal) if (article.image === src) count += 1;
  if (content.home.heroImage === src) count += 1;
  return count;
};

export const contentJson = (content: Content) => JSON.stringify({ ...content, exportedAt: new Date().toISOString() }, null, 2);

export const contentSizeBytes = (content: Content) => {
  try {
    return new Blob([JSON.stringify(content)]).size;
  } catch {
    return JSON.stringify(content).length;
  }
};
