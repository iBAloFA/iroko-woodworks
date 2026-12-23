# Iroko Woodworks

**Furniture with roots.** A production-ready marketing and commerce-style website for a fictional Lagos furniture atelier that designs and hand-builds solid-timber furniture and architectural joinery to order.

Live site: <https://ibalofa.github.io/iroko-woodworks/> — also configured for free hosting on Netlify (see [Deployment](#deployment)).

> Iroko Woodworks is a demonstration brand. The contact email (`hello@irokowoodworks.ng`) and the Ogudu Workshop address are sample defaults defined in [`src/data/site.ts`](src/data/site.ts) and can be changed at runtime in the Content Studio admin. Replace them with real details before a commercial launch.

---

## What is included

| Area | Route | Highlights |
| --- | --- | --- |
| Home | `/` | Editorial hero, featured pieces, process, design-studio teaser, interactive wood library, project strip, testimonials, journal preview |
| Collection | `/collection` | 12 made-to-order pieces, category / material filters, tokenised search, price & name sorting, shareable URL state, empty state |
| Product | `/collection/:slug` | Gallery with keyboard-accessible lightbox, finish selection with live price recalculation, saved pieces, add to brief, full specifications, related pieces |
| Design Studio | `/design` | Seven pieces (dining table, coffee table, console, shelving wall, desk, bench, bed) with quick-size presets, width/depth/height, timber, finish, frame, edge, piece-specific detail, piece-scoped add-ons, inscription and bespoke notes; live front and plan SVG previews, indicative pricing and lead time, saved variants, spec-sheet download and shareable URL |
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
| `npm run test` | Run Vitest unit and page-flow tests (79 tests) |
| `npm run test:watch` | Watch mode for Vitest |
| `npm run test:e2e` | Run Playwright on desktop (1440×960) and mobile (Pixel 7) |

Playwright needs a browser once per machine: `npx playwright install chromium`. The E2E suite starts its own dev server on port 5173, or reuses one already running there. Set `E2E_BASE_URL` to test a deployed build instead.

## Project structure

```
netlify.toml       Netlify build, SPA redirect, cache and security headers
public/            Static assets: images, favicon, robots.txt, .nojekyll (+ optional content.json snapshot)
docs/              Built site committed for GitHub Pages (generated by npm run build)
e2e/               Playwright specs: site.spec.ts, admin.spec.ts and a11y.spec.ts
scripts/
  postbuild.mjs    Rewrites canonical URLs, writes 404.html, sitemap.xml and robots.txt after each build
src/
  components/      Header, Footer, BriefDrawer, SearchOverlay, Lightbox, ProductCard, WoodLibrary, DesignPreview, ...
    admin/         Content Studio editors: AdminKit, AdminSite, AdminProducts, AdminProjects, AdminJournal, AdminExtras, AdminWoods, AdminMedia, AdminData, AdminOverview
  context/         ContentContext — published/draft content store; StoreContext — brief, saved pieces, toasts, overlays
  data/            Default site, products, woods, projects, journal, extras
  hooks/           usePageMeta
  lib/             utils, design, designLibrary, brief, content (defaults + validation + factories), contentStorage (IndexedDB), admin (passcode session), media (upload compression)
  pages/           One component per route, plus AdminPage (hidden /admin)
  test/            Vitest setup
  App.tsx          Route table and providers
  index.css        Tailwind import, theme tokens, base/component/utility layers
```

## How the interactive features work

### Design Studio model and pricing

All configurable options and pricing live in [`src/lib/design.ts`](src/lib/design.ts); saved variants live in [`src/lib/designLibrary.ts`](src/lib/designLibrary.ts).

- **Seven pieces** with their own dimension ranges, labels, steps and reference sizes: dining table, coffee table, console, shelving wall, desk, bench and bed. Each piece has four quick-size presets, frame/base styles, edge profiles and a piece-specific detail group (tabletop, lower storage, front style, drawer layout, seat, under-bed storage).
- Price starts from each piece's base price at its reference size and scales with width, depth and height relative to that reference, using per-piece weights and limits (a taller or deeper piece moves the price accordingly).
- Timber (iroko, African walnut, sapele mahogany, teak, European oak, olive ash), finish, frame style, edge profile and detail apply multipliers on top.
- Add-ons are fixed amounts scoped to the pieces they suit: brass bow-tie inlays +₦85,000, soft-close hardware +₦48,000, cable management +₦38,000, warm shelf lighting +₦95,000, brass feet +₦42,000, felt lining +₦30,000.
- The unit price is rounded to the nearest ₦5,000; the displayed range is ±6%; lead time grows by one week when width or height exceeds 1.3× the reference.
- Configuration is serialised into the URL (`piece`, `w`, `d`, `h`, `wood`, `finish`, `style`, `edge`, `detail`, `addons`, `qty`, `mark`, `notes`). Height, detail, quantity, inscription and notes are omitted from the URL while they sit at their defaults. Untrusted URL values are normalised and clamped, and legacy shelving links that stored height in `d` migrate to the height field automatically.
- **Personalisation:** a brass inscription plaque (up to 16 characters) and free-text bespoke notes (up to 360 characters) travel into the brief and the downloadable plain-text spec sheet (`buildDesignSheet`).
- **Saved designs:** up to 12 variants are kept in `localStorage` (`iroko.designs.v1`), de-duplicated by configuration (ignoring quantity), with load and remove actions in the studio. They are local to the browser; share via the design link or spec sheet.
- **Preview:** `DesignPreview` draws a front elevation or a plan view for every piece, scaling with width/depth/height and reflecting finish tone, edge profile, detail choice and applicable add-ons.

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

## Deployment

The same repository deploys to **Netlify** (built from source at the domain root) and **GitHub Pages** (the committed `docs/` build at `/iroko-woodworks/`). Both can stay live at once.

### Netlify (free, built from source)

[`netlify.toml`](netlify.toml) holds the full configuration:

- build command `npm run build`, publish directory `docs`, Node 22 and `VITE_BASE_PATH=/` so assets resolve from the domain root;
- SPA redirect `/* → /index.html (200)` so deep links such as `/collection/emi-dining-table` and `/design?piece=bed` work on refresh;
- one-year immutable caching for hashed `/assets/*`, baseline security headers, and `X-Robots-Tag: noindex, nofollow` on `/admin` (the admin page also keeps its client-side gate);
- during the build Netlify exposes the primary site URL as `URL` (deploy previews as `DEPLOY_PRIME_URL`); `vite.config.ts` and `scripts/postbuild.mjs` use it for canonical, Open Graph, Twitter and JSON-LD URLs plus `sitemap.xml` and `robots.txt`. Set `VITE_SITE_URL` in **Site configuration → Environment variables** to override (for example when attaching a custom domain).

One-time setup, no local CLI needed:

1. Push this repository to GitHub (`https://github.com/iBAloFA/iroko-woodworks`).
2. Sign in at <https://app.netlify.com> with GitHub and choose **Add new site → Import an existing project → GitHub**.
3. Select `iBAloFA/iroko-woodworks`. Build command and publish directory are read from `netlify.toml` (`npm run build`, `docs`); press **Deploy site**.
4. Every push to `main` produces a production deploy and pull requests get deploy previews. Rename the site or attach a domain under **Domain management**; canonical and sitemap URLs follow the primary URL on the next build (or pin them with `VITE_SITE_URL`).

Optional CLI workflow:

```powershell
npx netlify-cli login
npx netlify-cli link --name iroko-woodworks   # create or link the Netlify site for this repo
npx netlify-cli deploy --prod --build
```

To reproduce the Netlify build locally with PowerShell:

```powershell
$env:VITE_BASE_PATH = "/"
$env:VITE_SITE_URL = "https://your-site.netlify.app"
npm run build
Remove-Item Env:VITE_BASE_PATH, Env:VITE_SITE_URL   # clear both variables
npm run build                                        # restore docs/ for GitHub Pages
```

> `docs/` is overwritten by every build. Netlify always rebuilds from source, so the base used in the last commit does not affect it; rebuild with the default base before committing so GitHub Pages keeps working.

### GitHub Pages (committed `docs/`)

The repository is configured to publish from the `docs/` folder on the `main` branch:

- `vite.config.ts` builds to `docs/` with base `/iroko-woodworks/` by default. Override with `VITE_BASE_PATH`; set `SITE_ORIGIN` or `VITE_SITE_URL` when running `node scripts/postbuild.mjs` for a custom domain.
- `scripts/postbuild.mjs` rewrites canonical/social URLs in `docs/index.html`, copies it to `docs/404.html` (so deep links work on GitHub Pages, including `/admin`), generates `docs/sitemap.xml` for all 30 public routes and writes `docs/robots.txt` with `Disallow: /iroko-woodworks/admin`.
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
