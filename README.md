# Iroko Woodworks

**Furniture with roots.** A production-ready marketing and commerce-style website for a fictional Lagos furniture atelier that designs and hand-builds solid-timber furniture and architectural joinery to order.

Live site: <https://ibalofa.github.io/iroko-woodworks/>

> Iroko Woodworks is a demonstration brand. The contact email (`hello@irokowoodworks.ng`) and the Ogudu Workshop address are sample defaults defined in [`src/data/site.ts`](src/data/site.ts) and can be changed at runtime in the Content Studio admin. Replace them with real details before a commercial launch.

---

## What is included

| Area | Route | Highlights |
| --- | --- | --- |
| Home | `/` | Editorial hero, featured pieces, process, design-studio teaser, interactive wood library, project strip, testimonials, journal preview |
| Collection | `/collection` | 12 made-to-order pieces, category / material filters, tokenised search, price & name sorting, shareable URL state, empty state |
| Product | `/collection/:slug` | Gallery with keyboard-accessible lightbox, finish selection with live price recalculation, saved pieces, add to brief, full specifications, related pieces |
| Design Studio | `/design` | Configure piece, dimensions, timber, finish, style, edge and add-ons; live price estimate and SVG preview; shareable URL and saved brief |
| Spaces | `/spaces` | Case studies of completed rooms with facts, story and gallery |
| Atelier | `/atelier` | Workshop story, values, milestones, wood library, materials, team, testimonials and FAQ |
| Journal | `/journal` | Articles with category filtering and reading time |
| Commission | `/commission` | Brief builder from the saved list, validated enquiry form, reference code, downloadable `.txt` brief and `mailto:` handoff |
| Contact | `/contact` | Two modes — general message and consultation booking with date/time validation, reference code, `.ics` calendar download and `mailto:` handoff |
| Content Studio | `/admin` (hidden) | Passcode-gated admin for site settings, homepage hero, category intros, collection, spaces, journal, extras, timbers, media uploads, JSON export/import and draft resets |
| 404 | any unknown path | Helpful recovery page with quick links |

Global features: command-palette style site search (`Ctrl+K` / `⌘K`), slide-out brief drawer persisted to `localStorage`, saved pieces, toasts, scroll reveals, skip link, reduced-motion support, per-route titles and meta descriptions, `sitemap.xml`, `robots.txt` and a GitHub Pages `404.html` fallback.

## Content Studio (admin panel)

The site ships with a hidden, passcode-gated editor at **`/admin`** (not linked from the public header, footer, sitemap or robots). It gives full control of the public site without a backend:

- **Overview** — publishing status, local draft status, save status and content counts with shortcuts into every section.
- **Site & Home** — studio name, tagline, description, email, location, workshop, base URL, hours, consultation slots, hero statistics, homepage hero copy and image, marquee phrases and collection category intros.
- **Collection / Spaces / Journal** — full add/edit/delete with unique URL slugs, pricing, finishes, galleries, specifications, story chapters, facts and metrics, journal block editor (paragraphs, headings, quotes, lists), featured toggles and client quotes.
- **Extras** — testimonials, FAQs, values, process steps, team roles, milestones and trust logos.
- **Timbers** — add or edit timber species, tone swatches, descriptions, price multipliers and Design Studio availability.
- **Media** — upload JPG, PNG, WebP or AVIF images (max 12 MB each). Images are resized to a 1600 px long edge and compressed to WebP in the browser, stored as data URLs, reusable from any image picker and counted where they are used. You can also type existing `images/…` paths or remote URLs directly.
- **Publish & Backup** — download a complete `content.json` snapshot, copy it as JSON, import a backup, discard the local draft or reset it to factory defaults.

### Default passcode

```
iroko-admin-2026
```

Change it at build time with the `VITE_ADMIN_PASSCODE` environment variable:

```powershell
$env:VITE_ADMIN_PASSCODE = "your-strong-passcode"
npm run build
Remove-Item Env:VITE_ADMIN_PASSCODE   # optional: clear it from this shell
```

The unlock lasts for the browser tab session (`sessionStorage`), and the **Lock** button clears it immediately.

### How saving and publishing work

This is a static site on GitHub Pages, so there is no server database. Content resolves in this order:

1. **Local admin draft** — kept in IndexedDB (`iroko-admin` → `content.draft.v1`) with a `localStorage` fallback (`iroko.content.draft.v1`). Edits save automatically after a short debounce and are visible only in your browser.
2. **Published snapshot** — `content.json` fetched from the site root (for example `public/content.json`, built to `docs/content.json`). This is what every visitor loads.
3. **Built-in defaults** — the typed files in `src/data/`.

To publish your draft for everyone:

1. In **Publish & Backup**, press **Download content.json**.
2. Move the downloaded file into `public/content.json` (replace any existing copy).
3. Rebuild and push from PowerShell:

```powershell
npm run build
git add public/content.json docs
git commit -m "Publish site content"
git push origin main
```

Wait for GitHub Pages to deploy. Visitors then load the new `content.json`; your browser still prefers its local draft until you press **Discard local draft**.

> **Security note:** the passcode gate and `noindex` meta keep the editor out of the public navigation and search engines, but this is a static-host client-side gate — it is **not server-side authentication**. Anyone who reads the JavaScript bundle can find the default passcode, and anyone can edit their own local copy. Do not store confidential information in site content, and set `VITE_ADMIN_PASSCODE` at build time if you want a non-default passcode. For real multi-user security, put the admin behind authentication on a server or headless CMS.

## Tech stack

- **React 19** + **React Router 7** (static multi-route SPA, `BrowserRouter` with `basename`)
- **Vite 8** + **TypeScript 7** (strict, `noUnusedLocals`, `noUnusedParameters`)
- **Tailwind CSS 4** via `@tailwindcss/vite`, design tokens and component classes in [`src/index.css`](src/index.css)
- **Lucide React** icons, **Fontsource** variable fonts (Fraunces, Manrope, JetBrains Mono)
- **Vitest 5** + Testing Library + jsdom for unit and flow tests
- **Playwright 1.66** + `@axe-core/playwright` for end-to-end and WCAG 2.1 AA accessibility tests

## Getting started

Requires Node.js 20+ (developed on Node 24).

```powershell
npm install
npm run dev        # http://127.0.0.1:5173
```

### Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite dev server at `/` |
| `npm run build` | Typecheck, build to `docs/`, then run `scripts/postbuild.mjs` |
| `npm run preview` | Preview the built site locally on port 4173 |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Run Vitest unit and page-flow tests (70 tests) |
| `npm run test:watch` | Watch mode for Vitest |
| `npm run test:e2e` | Run Playwright on desktop (1440×960) and mobile (Pixel 7) |

Playwright needs a browser once per machine: `npx playwright install chromium`. The E2E suite starts its own dev server on port 5173, or reuses one already running there. Set `E2E_BASE_URL` to test a deployed build instead.

## Project structure

```
public/            Static assets: images, favicon, robots.txt, .nojekyll (+ optional content.json snapshot)
docs/              Built site committed for GitHub Pages (generated by npm run build)
e2e/               Playwright specs: site.spec.ts, admin.spec.ts and a11y.spec.ts
scripts/
  postbuild.mjs    Writes 404.html, sitemap.xml and robots.txt after each build
src/
  components/      Header, Footer, BriefDrawer, SearchOverlay, Lightbox, ProductCard, WoodLibrary, ...
    admin/         Content Studio editors: AdminKit, AdminSite, AdminProducts, AdminProjects, AdminJournal, AdminExtras, AdminWoods, AdminMedia, AdminData, AdminOverview
  context/         ContentContext — published/draft content store; StoreContext — brief, saved pieces, toasts, overlays
  data/            Default site, products, woods, projects, journal, extras
  hooks/           usePageMeta
  lib/             utils, design, brief, content (defaults + validation + factories), contentStorage (IndexedDB), admin (passcode session), media (upload compression)
  pages/           One component per route, plus AdminPage (hidden /admin)
  test/            Vitest setup
  App.tsx          Route table and providers
  index.css        Tailwind import, theme tokens, base/component/utility layers
```

## How the interactive features work

### Design Studio pricing

All numbers live in [`src/lib/design.ts`](src/lib/design.ts) and [`src/data/woods.ts`](src/data/woods.ts):

- Each piece has a base price at a reference size (for example, a 200 × 90 cm dining table at ₦1,650,000).
- Price scales with width and depth relative to the reference size, clamped to each piece's allowed range.
- Timber (iroko, African walnut, sapele mahogany, teak, European oak, olive ash), finish, style and edge apply multipliers on top.
- Add-ons are fixed amounts: brass bow-tie inlays +₦85,000, soft-close hardware +₦48,000, cable management +₦38,000.
- The unit price is rounded to the nearest ₦5,000; the displayed range is ±6%; lead time grows by one week when the width exceeds 1.3× the reference.
- Configuration is serialised into the URL (`piece`, `w`, `d`, `wood`, `finish`, `style`, `edge`, `addons`, `qty`), so shared links reopen the exact piece. Untrusted URL values are normalised and clamped.

### Brief and saved pieces

`StoreContext` persists the brief (`iroko.brief.v1`) and saved slugs (`iroko.saved.v1`) in `localStorage`, validates stored items on load and falls back to in-memory state if storage is unavailable. Identical product + finish lines merge by quantity; custom designs merge when their configuration matches, ignoring quantity.

### Forms are static-host friendly

The site is deployed as static files, so there is no server receiving submissions. To stay honest and still useful, the Commission and Contact flows:

1. Validate every field client-side (email, Nigerian/international phone formats, future weekday-only studio visits, Saturday slot limits).
2. Generate a human reference code (`IW-YYYYMMDD-XXXX`, `IW-MSG-...`, `IW-VIS-...`).
3. Save the submission to `localStorage` (`iroko.submissions.v1`, `iroko.bookings.v1`).
4. Prepare a pre-filled `mailto:` link to `hello@irokowoodworks.ng`, a plain-text download for commission briefs, an `.ics` calendar file for bookings, and copy-to-clipboard actions.

Nothing is sent automatically — the UI says so explicitly and asks the visitor to review and send the prepared message from their own mail app.

**To connect a real backend** (Formspree, Resend, a serverless function, etc.), replace the `mailto:` / download step in the submit handlers in [`src/pages/CommissionPage.tsx`](src/pages/CommissionPage.tsx) and [`src/pages/ContactPage.tsx`](src/pages/ContactPage.tsx) with a `fetch` POST using the same validated payload.

### Site content

The typed data files in `src/data/` are the **built-in defaults** that keep the site working without any saved state:

- `src/data/site.ts` — brand, contact email, workshop, booking slots, stats, category descriptions
- `src/data/products.ts` — pieces, prices, finishes, dimensions, care, galleries
- `src/data/woods.ts` — timber species, pricing multipliers, configurator availability
- `src/data/projects.ts`, `src/data/journal.ts`, `src/data/extras.ts` — case studies, articles, FAQs, values, team, milestones

At runtime every page reads from `ContentContext`, which merges your local admin draft over an optional published `public/content.json` over those defaults. Both runtime inputs are validated and sanitised in [`src/lib/content.ts`](src/lib/content.ts), so a partial or hand-edited snapshot falls back section by section. To change the shipped defaults themselves, edit the data files or use the Content Studio.

## Accessibility

- Semantic landmarks, skip link, visible focus styles, labelled dialogs, keyboard support for search, drawers, lightbox, accordion and tabs.
- Body scroll locking for overlays; focus returns to the triggering element where applicable.
- Motion respects `prefers-reduced-motion`.
- Colour tokens were tuned so all body and label text meets WCAG AA contrast on cream, bone and ink surfaces; decorative accent strokes use the same palette.
- Automated checks: `e2e/a11y.spec.ts` runs axe-core (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`) across all 12 public routes, the brief drawer, search overlay, lightbox, mobile menu and mobile home, plus the hidden admin gate, every Content Studio tab, the product editor and the journal editor, failing on any serious or critical violation.

## Deployment (GitHub Pages)

The repository is configured to publish from the `docs/` folder on the `main` branch:

- `vite.config.ts` builds to `docs/` with base `/iroko-woodworks/`. Override with the `VITE_BASE_PATH` environment variable; set `SITE_ORIGIN` when running `node scripts/postbuild.mjs` for a custom domain.
- `scripts/postbuild.mjs` copies `docs/index.html` to `docs/404.html` (so deep links work on GitHub Pages, including `/admin`), generates `docs/sitemap.xml` for all 30 public routes and writes `docs/robots.txt` with `Disallow: /iroko-woodworks/admin`.
- `public/.nojekyll` is empty so GitHub Pages serves the folder as-is.
- All public asset URLs go through `asset()` in `src/lib/utils.ts`, which prefixes `import.meta.env.BASE_URL` for relative paths and leaves `data:`, `blob:` and absolute URLs untouched.
- The Content Studio is client-side only and is **not** included in the sitemap; publish content changes by committing the exported `public/content.json` alongside the rebuilt `docs/` folder (see [Content Studio](#content-studio-admin-panel)).

**To publish an update:**

```powershell
npm run build
git add docs
git commit -m "Rebuild site"
git push
```

If you changed content through the admin, also commit the exported snapshot:

```powershell
git add public/content.json
```

For a custom domain, add a `CNAME` file to `public/`, set `VITE_BASE_PATH=/` and `SITE_ORIGIN=https://your-domain.example` when building, then configure the domain in the repository's Pages settings.

## Testing

```powershell
npm run typecheck
npm run test
npm run test:e2e
```

- **Unit / flow tests (Vitest):** pricing and normalisation logic, brief text/mailto/ICS generation, store behaviour and persistence, commission/contact/consultation flows, content defaults/normalisation/import validation, admin passcode session, media upload validation and `asset()` handling of uploaded URLs.
- **End-to-end (Playwright):** navigation, collection filter/search/sort, product finish pricing and brief persistence, lightbox, design studio URL state, commission brief download, contact message, consultation `.ics` download, keyboard search, mobile menu; plus Content Studio gate, public-site hiding, live content edits, draft persistence across reloads, image upload and `content.json` export/import/reset on desktop and mobile.
- **Accessibility (Playwright + axe):** every public route and key overlay on desktop and mobile viewports, plus the admin gate and all Content Studio editors on desktop.
