import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  Copy,
  Download,
  FileText,
  Mail,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import { BriefItemRow } from '../components/BriefItemRow';
import { Reveal } from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { useStore } from '../context/StoreContext';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  budgetOptions,
  buildBriefText,
  mailtoUrl,
  projectTypes,
  timelineOptions,
  type BriefForm,
} from '../lib/brief';
import { cn, copyText, downloadFile, formatNaira, formatLongDate, isValidEmail, isValidPhone, makeReference } from '../lib/utils';

const SUBMISSIONS_KEY = 'iroko.submissions.v1';

const emptyForm: BriefForm = {
  name: '',
  email: '',
  phone: '',
  location: '',
  projectType: '',
  timeline: '',
  budget: '',
  notes: '',
};

type Errors = Partial<Record<keyof BriefForm, string>>;

type Submission = {
  reference: string;
  createdAt: string;
  text: string;
  summary: string;
};

const validate = (form: BriefForm): Errors => {
  const errors: Errors = {};
  if (form.name.trim().length < 2) errors.name = 'Please tell us your full name.';
  if (!isValidEmail(form.email)) errors.email = 'Enter a valid email address, e.g. name@example.com.';
  if (form.phone.trim() && !isValidPhone(form.phone)) errors.phone = 'Enter a valid phone number or leave it blank.';
  if (form.location.trim().length < 2) errors.location = 'Where is the room or project located?';
  if (!form.projectType) errors.projectType = 'Choose the option that fits best.';
  if (!form.timeline) errors.timeline = 'Choose a rough timeline.';
  if (!form.budget) errors.budget = 'Choose a budget guide — or “Not sure yet”.';
  return errors;
};

const fieldOrder: Array<keyof BriefForm> = [
  'name',
  'email',
  'phone',
  'location',
  'projectType',
  'timeline',
  'budget',
  'notes',
];

export function CommissionPage() {
  const { content } = useContent();
  const site = content.site;
  usePageMeta(
    'Start a brief',
    'Commission bespoke furniture or architectural joinery from Iroko Woodworks. Review your pieces, tell us about the room, and prepare your brief for the studio.',
  );
  const { items, subtotal, count, setBriefOpen, notify, clearBrief } = useStore();
  const [form, setForm] = useState<BriefForm>(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [submission, setSubmission] = useState<Submission | null>(null);
  const topRef = useRef<HTMLDivElement | null>(null);

  const setField = <K extends keyof BriefForm>(key: K, value: BriefForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    const firstError = fieldOrder.find((key) => nextErrors[key]);
    if (firstError) {
      const el = document.getElementById(`brief-${firstError}`);
      el?.focus();
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const now = new Date();
    const reference = makeReference(
      'IW',
      now,
      `${form.email}|${form.name}|${form.projectType}|${items.map((i) => i.id).join(',')}|${now.getTime()}`,
    );
    const text = buildBriefText({ reference, form, items, subtotal, site });
    const summary = [
      `Reference ${reference}`,
      `${form.name} · ${form.email}`,
      `${form.projectType} · ${form.timeline} · ${form.budget}`,
      items.length
        ? `${count} ${count === 1 ? 'piece' : 'pieces'} · indicative subtotal ${formatNaira(subtotal)}`
        : 'No pieces selected yet',
    ].join('\n');

    try {
      const raw = window.localStorage.getItem(SUBMISSIONS_KEY);
      const prev = raw ? (JSON.parse(raw) as unknown[]) : [];
      const next = [
        { reference, createdAt: now.toISOString(), form, items, subtotal },
        ...(Array.isArray(prev) ? prev : []),
      ].slice(0, 20);
      window.localStorage.setItem(SUBMISSIONS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors — the download and mailto still work
    }

    setSubmission({ reference, createdAt: now.toISOString(), text, summary });
    notify('Brief prepared — choose how to send it below');
    window.setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  };

  const resetAll = () => {
    setSubmission(null);
    setForm(emptyForm);
    setErrors({});
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-ink/10 bg-bone/70 pt-10 pb-10 md:pt-14 md:pb-12">
        <div aria-hidden="true" className="ring-wood pointer-events-none absolute -top-28 right-[-8%] h-[380px] w-[380px] rounded-full opacity-60" />
        <div className="wrap relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="font-mono text-[0.66rem] tracking-[0.16em] text-ink/45 uppercase">
              <Link to="/" className="hover:text-clay">Home</Link>
              <span className="mx-2.5" aria-hidden="true">/</span>
              <span className="text-ink/75">Commission</span>
            </nav>
            <p className="eyebrow mt-6 text-clay">Commission</p>
            <h1 className="mt-4 text-[clamp(2.6rem,5.6vw,4.6rem)]">
              Start a brief. <em className="accent-italic">We’ll take it from here.</em>
            </h1>
            <p className="mt-4 max-w-xl text-[0.98rem] leading-relaxed text-ink/65">
              Review the pieces you’ve chosen, tell us a little about the room and how you want to live in it.
              A designer reads every brief personally and replies within two working days.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/design" className="btn btn-outline btn-sm">
              Add a custom piece in the studio
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-12 md:py-16" ref={topRef}>
        <div className="wrap grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-start lg:gap-10">
          {/* Brief summary column */}
          <aside className="lg:sticky lg:top-[128px]">
            <div className="rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[0.64rem] tracking-[0.16em] text-clay uppercase">Your brief</p>
                  <h2 className="mt-2 font-display text-[1.8rem] leading-none">
                    {items.length === 0 ? 'No pieces yet' : `${count} ${count === 1 ? 'piece' : 'pieces'} selected`}
                  </h2>
                </div>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-bone text-clay">
                  <ShoppingBag size={19} />
                </span>
              </div>

              {items.length === 0 ? (
                <div className="mt-5">
                  <p className="text-[0.9rem] leading-relaxed text-ink/62">
                    You can send a brief without choosing pieces — describe what you need and we’ll advise. Or
                    start with something from the collection or Design Studio.
                  </p>
                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row lg:flex-col">
                    <Link to="/collection" className="btn btn-primary btn-sm flex-1">
                      Browse the collection <ArrowRight size={14} />
                    </Link>
                    <Link to="/design" className="btn btn-outline btn-sm flex-1">
                      Open the Design Studio
                    </Link>
                  </div>
                </div>
              ) : (
                <>
                  <ul className="mt-3 max-h-[46vh] divide-y divide-ink/10 overflow-y-auto pr-1" data-testid="commission-items">
                    {items.map((item) => (
                      <BriefItemRow key={item.id} item={item} />
                    ))}
                  </ul>
                  <div className="mt-2 flex items-end justify-between gap-4 border-t border-ink/10 pt-4">
                    <div>
                      <p className="font-mono text-[0.62rem] tracking-[0.16em] text-ink/50 uppercase">
                        Estimated subtotal
                      </p>
                      <p className="mt-1 font-display text-[1.9rem] leading-none tabular-nums" data-testid="commission-subtotal">
                        {formatNaira(subtotal)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBriefOpen(true)}
                      className="text-[0.8rem] font-semibold text-clay underline decoration-clay/30 underline-offset-4 hover:decoration-clay"
                    >
                      Edit in drawer
                    </button>
                  </div>
                </>
              )}

              <p className="mt-5 rounded-2xl bg-bone/60 px-4 py-3 text-[0.78rem] leading-relaxed text-ink/60">
                Estimates are indicative for the selected finishes and sizes. Your fixed quote is confirmed in
                writing after we review the brief and allocate timber.
              </p>
            </div>

            <div className="mt-4 hidden rounded-[1.75rem] border border-ink/10 bg-bone/50 p-6 lg:block">
              <p className="font-display text-[1.35rem] leading-snug">Prefer to talk it through?</p>
              <p className="mt-2 text-[0.86rem] leading-relaxed text-ink/60">
                Book a free 45-minute consultation at the Ogudu workshop, by video call or on the phone.
              </p>
              <Link to="/contact" className="link-line mt-4 text-clay">
                <CalendarDays size={14} /> Book a consultation
              </Link>
            </div>
          </aside>

          {/* Form / success column */}
          <div>
            {submission ? (
              <Reveal className="rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-9" data-testid="brief-success">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-moss text-cream">
                  <Check size={26} strokeWidth={2.2} />
                </span>
                <p className="eyebrow mt-6 text-clay">Brief prepared</p>
                <h2 className="mt-4 text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.05]">
                  Your brief is ready <em className="accent-italic">to send.</em>
                </h2>
                <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink/65">
                  Thank you, {form.name.split(' ')[0]}. Your reference is{' '}
                  <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-[0.82rem] text-brass-light" data-testid="brief-reference">
                    {submission.reference}
                  </span>
                  . Because this site is static, nothing has been sent automatically — your brief is saved on this
                  device. Send it to the studio with one of the options below.
                </p>

                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  <a
                    href={mailtoUrl(site.email, `Commission brief ${submission.reference} — ${form.name}`, submission.text)}
                    className="btn btn-clay justify-between"
                    data-testid="brief-mailto"
                  >
                    Email brief to the studio <Mail size={16} />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      downloadFile(`iroko-brief-${submission.reference}.txt`, submission.text);
                      notify('Brief downloaded as a text file');
                    }}
                    className="btn btn-primary justify-between"
                  >
                    Download brief (.txt) <Download size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyText(submission.text);
                      notify(ok ? 'Brief copied to clipboard' : 'Could not copy — use the download instead', ok ? 'success' : 'info');
                    }}
                    className="btn btn-outline justify-between"
                  >
                    Copy summary <Copy size={15} />
                  </button>
                  <Link to="/contact?purpose=brief" className="btn btn-outline justify-between">
                    Book a consultation <CalendarDays size={15} />
                  </Link>
                </div>

                <div className="mt-6 rounded-2xl border border-ink/10 bg-cream p-4">
                  <p className="font-mono text-[0.62rem] tracking-[0.16em] text-ink/45 uppercase">
                    What happens next
                  </p>
                  <ol className="mt-3 space-y-2.5 text-[0.88rem] leading-relaxed text-ink/70">
                    <li className="flex gap-3">
                      <span className="font-mono text-[0.7rem] text-clay">01</span>
                      A designer reads your brief and replies within two working days with questions and a direction.
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-[0.7rem] text-clay">02</span>
                      We meet at the workshop, your home or on a video call to handle samples and agree finishes.
                    </li>
                    <li className="flex gap-3">
                      <span className="font-mono text-[0.7rem] text-clay">03</span>
                      You receive measured drawings, a fixed quote and a build calendar. A 50% deposit books your slot.
                    </li>
                  </ol>
                </div>

                <details className="mt-5 rounded-2xl border border-ink/10 bg-cream px-4 py-3">
                  <summary className="flex cursor-pointer list-none items-center gap-2 text-[0.84rem] font-semibold text-ink/75 hover:text-ink">
                    <FileText size={15} className="text-clay" /> Preview your brief
                  </summary>
                  <pre className="mt-3 max-h-72 overflow-auto rounded-xl bg-ink p-4 font-mono text-[0.72rem] leading-relaxed whitespace-pre-wrap text-cream/85">
                    {submission.text}
                  </pre>
                </details>

                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-ink/10 pt-5">
                  <button type="button" onClick={resetAll} className="inline-flex items-center gap-1.5 text-[0.82rem] font-semibold text-ink/70 hover:text-clay">
                    <RotateCcw size={14} /> Start another brief
                  </button>
                  {items.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        clearBrief();
                        notify('Brief cleared', 'info');
                        resetAll();
                      }}
                      className="text-[0.82rem] font-semibold text-ink/50 hover:text-clay"
                    >
                      Clear saved pieces
                    </button>
                  )}
                  <span className="font-mono text-[0.68rem] text-ink/40">
                    Prepared {formatLongDate(new Date(submission.createdAt))}
                  </span>
                </div>
              </Reveal>
            ) : (
              <form
                noValidate
                onSubmit={handleSubmit}
                className="rounded-[2rem] border border-ink/10 bg-[#fbf8f2] p-6 sm:p-9"
                aria-label="Commission brief form"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-[1.8rem] leading-none">Tell us about the room</h2>
                  <span className="font-mono text-[0.62rem] tracking-[0.12em] text-ink/40 uppercase">* Required</span>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="brief-name" className="field-label">
                      Full name *
                    </label>
                    <input
                      id="brief-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => setField('name', event.target.value)}
                      className="field"
                      placeholder="e.g. Adaeze Okonkwo"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'brief-name-error' : undefined}
                    />
                    {errors.name && (
                      <p id="brief-name-error" className="field-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="brief-email" className="field-label">
                      Email address *
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(event) => setField('email', event.target.value)}
                      className="field"
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'brief-email-error' : undefined}
                    />
                    {errors.email && (
                      <p id="brief-email-error" className="field-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="brief-phone" className="field-label">
                      Phone / WhatsApp <span className="normal-case text-ink/65">(optional)</span>
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(event) => setField('phone', event.target.value)}
                      className="field"
                      placeholder="+234 800 000 0000"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'brief-phone-error' : undefined}
                    />
                    {errors.phone && (
                      <p id="brief-phone-error" className="field-error" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="brief-location" className="field-label">
                      Project location *
                    </label>
                    <input
                      id="brief-location"
                      type="text"
                      autoComplete="address-level2"
                      value={form.location}
                      onChange={(event) => setField('location', event.target.value)}
                      className="field"
                      placeholder="Area & city, e.g. Ikoyi, Lagos"
                      aria-invalid={Boolean(errors.location)}
                      aria-describedby={errors.location ? 'brief-location-error' : undefined}
                    />
                    {errors.location && (
                      <p id="brief-location-error" className="field-error" role="alert">
                        {errors.location}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="brief-projectType" className="field-label">
                      What are you commissioning? *
                    </label>
                    <select
                      id="brief-projectType"
                      value={form.projectType}
                      onChange={(event) => setField('projectType', event.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.projectType)}
                      aria-describedby={errors.projectType ? 'brief-projectType-error' : undefined}
                    >
                      <option value="">Select one…</option>
                      {projectTypes.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p id="brief-projectType-error" className="field-error" role="alert">
                        {errors.projectType}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="brief-timeline" className="field-label">
                      Ideal timeline *
                    </label>
                    <select
                      id="brief-timeline"
                      value={form.timeline}
                      onChange={(event) => setField('timeline', event.target.value)}
                      className="field"
                      aria-invalid={Boolean(errors.timeline)}
                      aria-describedby={errors.timeline ? 'brief-timeline-error' : undefined}
                    >
                      <option value="">Select one…</option>
                      {timelineOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.timeline && (
                      <p id="brief-timeline-error" className="field-error" role="alert">
                        {errors.timeline}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="brief-budget" className="field-label">
                    Budget guide *
                  </label>
                  <div className="grid gap-2.5 sm:grid-cols-3" role="group" aria-label="Budget guide">
                    {budgetOptions.map((option) => {
                      const active = form.budget === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setField('budget', option)}
                          aria-pressed={active}
                          className={cn(
                            'rounded-xl border px-3.5 py-2.5 text-[0.82rem] font-medium transition-all',
                            active
                              ? 'border-clay bg-[#fffaf3] text-ink shadow-[0_0_0_1px_var(--clay)]'
                              : 'border-ink/12 bg-cream text-ink/70 hover:border-ink/35',
                          )}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    id="brief-budget"
                    type="text"
                    value={form.budget}
                    readOnly
                    tabIndex={-1}
                    aria-hidden="true"
                    className="sr-only"
                    aria-invalid={Boolean(errors.budget)}
                  />
                  {errors.budget && (
                    <p id="brief-budget-error" className="field-error" role="alert">
                      {errors.budget}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label htmlFor="brief-notes" className="field-label">
                    About the room & the piece <span className="normal-case text-ink/65">(optional, but helpful)</span>
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={5}
                    value={form.notes}
                    onChange={(event) => setField('notes', event.target.value)}
                    className="field resize-y"
                    placeholder="Room dimensions, how you'll use it, what you already own, the feeling you want — anything that helps us picture it."
                  />
                </div>

                <div className="mt-7 flex flex-col gap-4 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[0.78rem] leading-relaxed text-ink/50">
                    We prepare your brief instantly and save it on this device. You choose how to send it — no
                    account, no spam.
                  </p>
                  <button type="submit" className="btn btn-clay btn-lg flex-none" data-testid="brief-submit">
                    Prepare my brief <ArrowRight size={17} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
