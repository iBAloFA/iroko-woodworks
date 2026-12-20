import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Copy,
  Download,
  Mail,
  MapPin,
  MessageSquare,
  RotateCcw,
} from 'lucide-react';
import { Accordion } from '../components/Accordion';
import { useContent } from '../context/ContentContext';
import { useStore } from '../context/StoreContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { buildIcs, mailtoUrl, tomorrowISO } from '../lib/brief';
import {
  cn,
  copyText,
  downloadFile,
  formatLongDate,
  isValidEmail,
  isValidPhone,
  makeReference,
} from '../lib/utils';

const subjectOptions = [
  'General question',
  'Existing order or delivery',
  'Trade or interior designer enquiry',
  'Hospitality or commercial project',
  'Press or collaboration',
  'Something else',
];

const consultationFormats = [
  { id: 'atelier', label: 'Atelier visit', note: 'Meet us at the Ogudu workshop, handle every timber and finish.' },
  { id: 'video', label: 'Video call', note: '45 minutes with a designer — ideal from outside Lagos.' },
  { id: 'phone', label: 'Phone call', note: 'A focused call to talk through scope and budget.' },
] as const;

type ConsultFormat = (typeof consultationFormats)[number]['id'];

const clientTypes = ['Residential', 'Commercial', 'Trade'] as const;

type MessageFields = { name: string; email: string; subject: string; message: string };
type MessageErrors = Partial<Record<keyof MessageFields, string>>;

type ConsultFields = {
  name: string;
  email: string;
  phone: string;
  format: ConsultFormat;
  clientType: string;
  date: string;
  slot: string;
  notes: string;
};
type ConsultErrors = Partial<Record<keyof ConsultFields, string>>;

const isSunday = (dateISO: string) => new Date(`${dateISO}T12:00:00`).getDay() === 0;
const isSaturday = (dateISO: string) => new Date(`${dateISO}T12:00:00`).getDay() === 6;

function readStored<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function pushStored(key: string, value: unknown) {
  try {
    const next = [value, ...readStored<unknown>(key)].slice(0, 20);
    window.localStorage.setItem(key, JSON.stringify(next));
  } catch {
    // ignore storage failures
  }
}

export function ContactPage() {
  const { content } = useContent();
  const { faqs, site } = content;
  usePageMeta(
    'Contact & consultations',
    'Write to the Iroko Woodworks studio or book a free consultation — at the Ogudu workshop, by video call or on the phone.',
  );
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('purpose') === 'brief' || searchParams.get('mode') === 'consult' ? 'consult' : 'message';
  const [tab, setTab] = useState<'message' | 'consult'>(initialTab);
  const { notify } = useStore();

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const switchTab = (next: 'message' | 'consult') => {
    setTab(next);
    setSearchParams(next === 'consult' ? { mode: 'consult' } : {}, { replace: true });
  };

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next = tab === 'message' ? 'consult' : 'message';
    switchTab(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-10 md:pt-14 md:pb-12">
        <div aria-hidden="true" className="ring-wood pointer-events-none absolute -top-28 right-[-8%] h-[380px] w-[380px] rounded-full opacity-60" />
        <div className="wrap relative">
          <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
            <Link to="/" className="hover:text-clay">Home</Link>
            <span className="mx-2.5" aria-hidden="true">/</span>
            <span className="text-ink/75">Contact</span>
          </nav>
          <p className="eyebrow mt-6 text-clay">Contact &amp; consultations</p>
          <h1 className="mt-4 max-w-3xl text-[clamp(2.5rem,5.6vw,4.5rem)]">
            Write to the studio, <em className="accent-italic">or come and see the bench.</em>
          </h1>
          <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
            Questions about a piece, an existing order or a whole room are all welcome. A designer replies
            within two working days.
          </p>
        </div>
      </section>

      <section className="bg-cream py-12 md:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[0.4fr_0.6fr] lg:items-start lg:gap-10">
          {/* Info column */}
          <aside className="space-y-4 lg:sticky lg:top-[128px]">
            <div className="relative overflow-hidden rounded-[2rem] bg-ink p-6 text-cream sm:p-7">
              <div aria-hidden="true" className="ring-wood pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full opacity-70" />
              <p className="eyebrow eyebrow-no-rule font-mono text-[0.64rem] tracking-[0.18em] text-brass-light uppercase">
                The workshop
              </p>
              <h2 className="mt-3 font-display text-[1.9rem] leading-none">Ogudu Workshop, Lagos</h2>
              <ul className="relative mt-5 space-y-3.5 text-[0.9rem] text-cream/75">
                <li className="flex gap-3">
                  <MapPin size={16} className="mt-0.5 flex-none text-brass-light" />
                  <span>
                    {site.workshop}
                    <span className="mt-0.5 block text-[0.8rem] text-cream/50">Visits by appointment only.</span>
                  </span>
                </li>
                <li className="flex gap-3">
                  <Mail size={16} className="mt-0.5 flex-none text-brass-light" />
                  <a href={`mailto:${site.email}`} className="transition-colors hover:text-cream">
                    {site.email}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock size={16} className="mt-0.5 flex-none text-brass-light" />
                  <ul className="space-y-1">
                    {site.hours.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </li>
              </ul>
              <p className="relative mt-5 rounded-2xl border border-cream/12 bg-cream/6 px-4 py-3 text-[0.8rem] leading-relaxed text-cream/65">
                Visits take about an hour: we walk the shop floor, handle every timber and finish, and talk
                through your room over coffee.
              </p>
            </div>

            <div className="rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-7">
              <p className="font-mono text-[0.64rem] tracking-[0.16em] text-clay uppercase">Common questions</p>
              <div className="mt-3">
                <Accordion items={faqs.slice(0, 4).map((f) => ({ title: f.question, content: f.answer }))} defaultOpen={0} />
              </div>
              <Link to="/atelier#faq" className="link-line mt-4 text-clay">
                Read all questions <ArrowRight size={14} />
              </Link>
            </div>
          </aside>

          {/* Tabs + forms */}
          <div className="rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-5 sm:p-8">
            <div
              className="grid grid-cols-2 gap-2 rounded-full border border-ink/10 bg-cream p-1.5"
              role="tablist"
              aria-label="Contact options"
            >
              <button
                ref={(el) => {
                  tabRefs.current.message = el;
                }}
                type="button"
                role="tab"
                id="tab-message"
                aria-selected={tab === 'message'}
                aria-controls="panel-message"
                tabIndex={tab === 'message' ? 0 : -1}
                onClick={() => switchTab('message')}
                onKeyDown={onTabKeyDown}
                className={cn(
                  'flex h-11 items-center justify-center gap-2 rounded-full text-[0.86rem] font-semibold transition-all',
                  tab === 'message' ? 'bg-ink text-cream shadow' : 'text-ink/60 hover:text-ink',
                )}
              >
                <MessageSquare size={15} /> Send a message
              </button>
              <button
                ref={(el) => {
                  tabRefs.current.consult = el;
                }}
                type="button"
                role="tab"
                id="tab-consult"
                aria-selected={tab === 'consult'}
                aria-controls="panel-consult"
                tabIndex={tab === 'consult' ? 0 : -1}
                onClick={() => switchTab('consult')}
                onKeyDown={onTabKeyDown}
                className={cn(
                  'flex h-11 items-center justify-center gap-2 rounded-full text-[0.86rem] font-semibold transition-all',
                  tab === 'consult' ? 'bg-ink text-cream shadow' : 'text-ink/60 hover:text-ink',
                )}
              >
                <CalendarDays size={15} /> Book a consultation
              </button>
            </div>

            {tab === 'message' ? (
              <div
                role="tabpanel"
                id="panel-message"
                aria-labelledby="tab-message"
                tabIndex={0}
                className="mt-7 focus:outline-none"
              >
                <MessagePanel notify={notify} />
              </div>
            ) : (
              <div
                role="tabpanel"
                id="panel-consult"
                aria-labelledby="tab-consult"
                tabIndex={0}
                className="mt-7 focus:outline-none"
              >
                <ConsultPanel notify={notify} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------ Message ------------------------------ */

function MessagePanel({ notify }: { notify: (message: string, tone?: 'success' | 'info') => void }) {
  const { content } = useContent();
  const site = content.site;
  const [fields, setFields] = useState<MessageFields>({
    name: '',
    email: '',
    subject: subjectOptions[0],
    message: '',
  });
  const [errors, setErrors] = useState<MessageErrors>({});
  const [sent, setSent] = useState<{ reference: string; text: string } | null>(null);

  const setField = <K extends keyof MessageFields>(key: K, value: MessageFields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: MessageErrors = {};
    if (fields.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!isValidEmail(fields.email)) next.email = 'Enter a valid email address.';
    if (fields.message.trim().length < 10) next.message = 'A little more detail helps us help you (at least 10 characters).';
    setErrors(next);
    const first = (['name', 'email', 'message'] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(`msg-${first}`)?.focus();
      return;
    }
    const reference = makeReference('IW-MSG', new Date(), `${fields.email}|${fields.message}|${Date.now()}`);
    const text = [
      'IROKO WOODWORKS — STUDIO MESSAGE',
      `Reference: ${reference}`,
      `Date: ${formatLongDate(new Date())}`,
      '',
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      `Subject: ${fields.subject}`,
      '',
      'Message:',
      fields.message.trim(),
      '',
      `Send to: ${site.email}`,
    ].join('\n');
    pushStored('iroko.messages.v1', { reference, createdAt: new Date().toISOString(), fields });
    setSent({ reference, text });
    notify('Message prepared — choose how to send it');
  };

  if (sent) {
    return (
      <div data-testid="message-success">
        <span className="flex h-13 w-13 items-center justify-center rounded-full bg-moss p-3.5 text-cream">
          <Check size={24} strokeWidth={2.2} />
        </span>
        <p className="eyebrow mt-5 text-clay">Message ready</p>
        <h2 className="mt-3 font-display text-[2rem] leading-tight">
          Thanks, {fields.name.split(' ')[0]} — <em className="accent-italic">one last step.</em>
        </h2>
        <p className="mt-3 max-w-lg text-[0.93rem] leading-relaxed text-ink/65">
          Your message is saved on this device with reference{' '}
          <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[0.78rem] text-brass-light" data-testid="message-reference">
            {sent.reference}
          </span>
          . Send it to the studio with the options below and we’ll reply within two working days.
        </p>
        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          <a
            href={mailtoUrl(site.email, `${fields.subject} — ${sent.reference}`, sent.text)}
            className="btn btn-clay justify-between"
            data-testid="message-mailto"
          >
            Open in email app <Mail size={16} />
          </a>
          <button
            type="button"
            onClick={async () => {
              const ok = await copyText(sent.text);
              notify(ok ? 'Message copied to clipboard' : 'Could not copy the message', ok ? 'success' : 'info');
            }}
            className="btn btn-primary justify-between"
          >
            Copy message <Copy size={15} />
          </button>
          <button
            type="button"
            onClick={() => {
              downloadFile(`iroko-message-${sent.reference}.txt`, sent.text);
              notify('Message downloaded as a text file');
            }}
            className="btn btn-outline justify-between"
          >
            Download (.txt) <Download size={15} />
          </button>
          <button
            type="button"
            onClick={() => {
              setSent(null);
              setFields({ name: '', email: '', subject: subjectOptions[0], message: '' });
              setErrors({});
            }}
            className="btn btn-outline justify-between"
          >
            Write another <RotateCcw size={14} />
          </button>
        </div>
        <p className="mt-4 text-[0.8rem] leading-relaxed text-ink/50">
          Prefer to write directly? Email{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-clay underline decoration-clay/30 underline-offset-4">
            {site.email}
          </a>{' '}
          quoting reference {sent.reference}.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} aria-label="Send a message">
      <h2 className="font-display text-[1.8rem] leading-none">Send us a message</h2>
      <p className="mt-2 text-[0.9rem] text-ink/60">
        We prepare your message and save it on this device — you choose how to send it.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="msg-name" className="field-label">
            Your name *
          </label>
          <input
            id="msg-name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => setField('name', event.target.value)}
            className="field"
            placeholder="e.g. Adaeze Okonkwo"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'msg-name-error' : undefined}
          />
          {errors.name && (
            <p id="msg-name-error" className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="msg-email" className="field-label">
            Email address *
          </label>
          <input
            id="msg-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => setField('email', event.target.value)}
            className="field"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'msg-email-error' : undefined}
          />
          {errors.email && (
            <p id="msg-email-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="msg-subject" className="field-label">
          What is it about?
        </label>
        <select
          id="msg-subject"
          value={fields.subject}
          onChange={(event) => setField('subject', event.target.value)}
          className="field"
        >
          {subjectOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-5">
        <label htmlFor="msg-message" className="field-label">
          Your message *
        </label>
        <textarea
          id="msg-message"
          rows={5}
          value={fields.message}
          onChange={(event) => setField('message', event.target.value)}
          className="field resize-y"
          placeholder="Tell us what you have in mind — a piece, a room, a question about an order…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'msg-message-error' : undefined}
        />
        {errors.message && (
          <p id="msg-message-error" className="field-error" role="alert">
            {errors.message}
          </p>
        )}
      </div>

      <button type="submit" className="btn btn-clay btn-lg mt-6 w-full sm:w-auto" data-testid="message-submit">
        Prepare message <ArrowRight size={16} />
      </button>
    </form>
  );
}

/* ------------------------------ Consultation ------------------------------ */

function ConsultPanel({ notify }: { notify: (message: string, tone?: 'success' | 'info') => void }) {
  const { content } = useContent();
  const site = content.site;
  const minDate = useMemo(() => tomorrowISO(), []);
  const [fields, setFields] = useState<ConsultFields>({
    name: '',
    email: '',
    phone: '',
    format: 'atelier',
    clientType: 'Residential',
    date: '',
    slot: '',
    notes: '',
  });
  const [errors, setErrors] = useState<ConsultErrors>({});
  const [booked, setBooked] = useState<{ reference: string; ics: string; text: string; date: string; slot: string; format: ConsultFormat } | null>(null);

  const slots: string[] = fields.date && isSaturday(fields.date) ? site.bookingSlots.slice(0, 2) : [...site.bookingSlots];
  const selectedFormat = consultationFormats.find((f) => f.id === fields.format) ?? consultationFormats[0];

  const setField = <K extends keyof ConsultFields>(key: K, value: ConsultFields[K]) => {
    setFields((f) => {
      const next = { ...f, [key]: value };
      if (key === 'date') {
        const allowed: string[] =
          value && isSaturday(value) ? site.bookingSlots.slice(0, 2) : [...site.bookingSlots];
        if (next.slot && !allowed.includes(next.slot)) next.slot = '';
      }
      return next;
    });
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const next: ConsultErrors = {};
    if (fields.name.trim().length < 2) next.name = 'Please tell us your name.';
    if (!isValidEmail(fields.email)) next.email = 'Enter a valid email address.';
    if (fields.format === 'phone' && !isValidPhone(fields.phone)) {
      next.phone = 'We need a phone number for a phone consultation.';
    } else if (fields.phone.trim() && !isValidPhone(fields.phone)) {
      next.phone = 'Enter a valid phone number or leave it blank.';
    }
    if (!fields.date) next.date = 'Choose a preferred date.';
    else if (fields.date < minDate) next.date = 'Please pick a date from tomorrow onwards.';
    else if (isSunday(fields.date)) next.date = 'The workshop is closed on Sundays — pick Monday to Saturday.';
    if (!fields.slot) next.slot = 'Choose a time slot.';
    else if (!slots.includes(fields.slot)) next.slot = 'That slot is not available on the selected day.';

    setErrors(next);
    const first = (['name', 'email', 'phone', 'date', 'slot'] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(`consult-${first}`)?.focus();
      return;
    }

    const now = new Date();
    const reference = makeReference('IW-VIS', now, `${fields.email}|${fields.date}|${fields.slot}|${now.getTime()}`);
    const where =
      fields.format === 'atelier'
        ? site.workshop
        : fields.format === 'video'
          ? 'Video call (meeting link sent by email)'
          : 'Phone call (we call you)';
    const longDate = formatLongDate(new Date(`${fields.date}T12:00:00`));
    const description = [
      `Consultation reference: ${reference}`,
      `Format: ${selectedFormat.label}`,
      `Client type: ${fields.clientType}`,
      `With: ${fields.name} · ${fields.email}${fields.phone ? ` · ${fields.phone}` : ''}`,
      fields.notes.trim() ? `Notes: ${fields.notes.trim()}` : '',
      '',
      'Need to reschedule? Reply to this email or write to hello@irokowoodworks.ng.',
    ]
      .filter(Boolean)
      .join('\n');

    const ics = buildIcs({
      uid: reference.toLowerCase(),
      title: `Iroko Woodworks — ${selectedFormat.label} (${fields.name})`,
      description,
      location: fields.format === 'atelier' ? site.workshop : where,
      dateISO: fields.date,
      start: fields.slot,
      durationMin: 45,
    });

    const text = [
      'IROKO WOODWORKS — CONSULTATION REQUEST',
      `Reference: ${reference}`,
      `Requested: ${longDate} at ${fields.slot} (45 minutes, West Africa Time)`,
      `Format: ${selectedFormat.label}`,
      `Client type: ${fields.clientType}`,
      `Where: ${where}`,
      '',
      `Name: ${fields.name}`,
      `Email: ${fields.email}`,
      fields.phone ? `Phone: ${fields.phone}` : '',
      fields.notes.trim() ? `Notes: ${fields.notes.trim()}` : '',
      '',
      'This is a request — the studio will confirm your slot within two working days.',
      `Send to: ${site.email}`,
    ]
      .filter((line, i, arr) => !(line === '' && arr[i - 1] === ''))
      .join('\n');

    pushStored('iroko.bookings.v1', { reference, createdAt: now.toISOString(), fields });
    setBooked({ reference, ics, text, date: fields.date, slot: fields.slot, format: fields.format });
    notify('Consultation prepared — add it to your calendar or email it to confirm');
  };

  if (booked) {
    const longDate = formatLongDate(new Date(`${booked.date}T12:00:00`));
    const fmt = consultationFormats.find((f) => f.id === booked.format) ?? consultationFormats[0];
    return (
      <div data-testid="consult-success">
        <span className="inline-flex h-13 w-13 items-center justify-center rounded-full bg-moss p-3.5 text-cream">
          <Check size={24} strokeWidth={2.2} />
        </span>
        <p className="eyebrow mt-5 text-clay">Consultation requested</p>
        <h2 className="mt-3 font-display text-[2rem] leading-tight">
          {longDate}, <em className="accent-italic">{booked.slot} WAT.</em>
        </h2>
        <p className="mt-3 max-w-lg text-[0.93rem] leading-relaxed text-ink/65">
          Your request is saved on this device with reference{' '}
          <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[0.78rem] text-brass-light" data-testid="booking-reference">
            {booked.reference}
          </span>
          . Add it to your calendar and email it to the studio so we can confirm your slot — requests are
          confirmed within two working days.
        </p>

        <dl className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-cream text-[0.88rem]">
          {[
            { label: 'Format', value: fmt.label },
            { label: 'Date', value: longDate },
            { label: 'Time', value: `${booked.slot} – 45 minutes (West Africa Time)` },
            { label: 'Where', value: fmt.id === 'atelier' ? site.workshop : fmt.id === 'video' ? 'Video call — link sent by email' : 'Phone call — we ring you' },
            { label: 'With', value: `${fields.name} · ${fields.email}` },
          ].map((row) => (
            <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-3 border-b border-ink/8 px-4 py-3 last:border-b-0">
              <dt className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/45 uppercase">{row.label}</dt>
              <dd className="font-medium text-ink/85">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              downloadFile(`iroko-consultation-${booked.reference}.ics`, booked.ics, 'text/calendar;charset=utf-8');
              notify('Calendar file (.ics) downloaded');
            }}
            className="btn btn-clay justify-between"
            data-testid="booking-ics"
          >
            Add to calendar (.ics) <CalendarDays size={16} />
          </button>
          <a
            href={mailtoUrl(site.email, `Consultation request ${booked.reference} — ${fields.name}`, booked.text)}
            className="btn btn-primary justify-between"
            data-testid="booking-mailto"
          >
            Email to confirm <Mail size={16} />
          </a>
          <button
            type="button"
            onClick={async () => {
              const ok = await copyText(booked.text);
              notify(ok ? 'Consultation details copied' : 'Could not copy the details', ok ? 'success' : 'info');
            }}
            className="btn btn-outline justify-between"
          >
            Copy details <Copy size={15} />
          </button>
          <button
            type="button"
            onClick={() => {
              downloadFile(`iroko-consultation-${booked.reference}.txt`, booked.text);
              notify('Consultation details downloaded');
            }}
            className="btn btn-outline justify-between"
          >
            Download summary (.txt) <Download size={15} />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-ink/10 pt-5">
          <button
            type="button"
            onClick={() => {
              setBooked(null);
              setErrors({});
            }}
            className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-ink/70 hover:text-clay"
          >
            <RotateCcw size={14} /> Request another time
          </button>
          <Link to="/design" className="text-[0.82rem] font-semibold text-clay hover:text-clay-dark">
            Explore the Design Studio before we meet →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={submit} aria-label="Book a consultation">
      <h2 className="font-display text-[1.8rem] leading-none">Book a free consultation</h2>
      <p className="mt-2 text-[0.9rem] text-ink/60">
        Forty-five minutes, no obligation. Choose how you’d like to meet and a time that suits — we’ll confirm
        within two working days.
      </p>

      <fieldset className="mt-6">
        <legend className="field-label">How would you like to meet?</legend>
        <div className="grid gap-2.5 sm:grid-cols-3">
          {consultationFormats.map((format) => {
            const active = fields.format === format.id;
            return (
              <button
                key={format.id}
                type="button"
                onClick={() => setField('format', format.id)}
                aria-pressed={active}
                className={cn(
                  'rounded-2xl border p-3.5 text-left transition-all',
                  active
                    ? 'border-clay bg-[#fffaf3] shadow-[0_0_0_1px_var(--clay)]'
                    : 'border-ink/12 bg-cream hover:border-ink/35',
                )}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[0.88rem] font-semibold text-ink">{format.label}</span>
                  {active && <Check size={14} className="flex-none text-clay" />}
                </span>
                <span className="mt-1 block text-[0.74rem] leading-snug text-ink/55">{format.note}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="mt-5">
        <legend className="field-label">This project is…</legend>
        <div className="flex flex-wrap gap-2">
          {clientTypes.map((type) => (
            <button
              key={type}
              type="button"
              className="chip"
              aria-pressed={fields.clientType === type}
              onClick={() => setField('clientType', type)}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="consult-name" className="field-label">
            Full name *
          </label>
          <input
            id="consult-name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => setField('name', event.target.value)}
            className="field"
            placeholder="e.g. Adaeze Okonkwo"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'consult-name-error' : undefined}
          />
          {errors.name && (
            <p id="consult-name-error" className="field-error" role="alert">
              {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="consult-email" className="field-label">
            Email address *
          </label>
          <input
            id="consult-email"
            type="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => setField('email', event.target.value)}
            className="field"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'consult-email-error' : undefined}
          />
          {errors.email && (
            <p id="consult-email-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="consult-phone" className="field-label">
            Phone / WhatsApp {fields.format === 'phone' ? '*' : <span className="normal-case text-ink/65">(optional)</span>}
          </label>
          <input
            id="consult-phone"
            type="tel"
            autoComplete="tel"
            value={fields.phone}
            onChange={(event) => setField('phone', event.target.value)}
            className="field"
            placeholder="+234 800 000 0000"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'consult-phone-error' : undefined}
          />
          {errors.phone && (
            <p id="consult-phone-error" className="field-error" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="consult-date" className="field-label">
            Preferred date *
          </label>
          <input
            id="consult-date"
            type="date"
            min={minDate}
            value={fields.date}
            onChange={(event) => setField('date', event.target.value)}
            className="field"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? 'consult-date-error' : 'consult-date-hint'}
          />
          {errors.date ? (
            <p id="consult-date-error" className="field-error" role="alert">
              {errors.date}
            </p>
          ) : (
            <p id="consult-date-hint" className="mt-1.5 text-[0.76rem] text-ink/50">
              Monday – Saturday. Closed Sundays and public holidays.
            </p>
          )}
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className="field-label">Preferred time (West Africa Time) *</legend>
        <div className="flex flex-wrap gap-2">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              className="chip font-mono"
              aria-pressed={fields.slot === slot}
              onClick={() => setField('slot', slot)}
            >
              {slot}
            </button>
          ))}
        </div>
        {fields.date && isSaturday(fields.date) && (
          <p className="mt-2 text-[0.78rem] text-ink/55">
            Saturdays we close at 14:00, so the last start time is 11:30.
          </p>
        )}
        {errors.slot && (
          <p id="consult-slot-error" className="field-error" role="alert">
            {errors.slot}
          </p>
        )}
      </fieldset>

      <div className="mt-5">
        <label htmlFor="consult-notes" className="field-label">
          Anything we should know? <span className="normal-case text-ink/65">(optional)</span>
        </label>
        <textarea
          id="consult-notes"
          rows={3}
          value={fields.notes}
          onChange={(event) => setField('notes', event.target.value)}
          className="field resize-y"
          placeholder="e.g. We’re refurnishing a dining room in Ikoyi and would love to see walnut and oak side by side."
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[0.78rem] leading-relaxed text-ink/50">
          We prepare a calendar file (.ics) and save your request on this device. Nothing is booked until the
          studio confirms.
        </p>
        <button type="submit" className="btn btn-clay btn-lg flex-none" data-testid="consult-submit">
          Prepare booking <ArrowRight size={17} />
        </button>
      </div>
    </form>
  );
}
