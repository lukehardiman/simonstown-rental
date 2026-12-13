# CLAUDE.md — Project Intelligence for Claude Code

## What is this project?

A boutique holiday rental website for a family property in Simon's Town, Cape Peninsula, South Africa. Built on Payload CMS 3.x running inside Next.js 15 App Router. One property is live (Thomas Street House); the site is multi-property — a second (14 Thomas Street) is being prepared.

**Lead**: Luke Hardiman — 25+ years web experience, front-end/UX specialist. Based in the UK, property is in South Africa.

**Domain**: simonstownrental.com

---

## Architecture Decisions

- **Payload 3.x** chosen over WordPress/Sanity because: runs natively inside Next.js (no separate server), typed collections, scales to multi-property without rearchitecting
- **MongoDB** for the database (Payload 3 default)
- **Next.js App Router** with React Server Components for data fetching — no client-side data fetching except forms
- **Tailwind CSS** with a custom design token system (see `tailwind.config.ts`) — no component library
- **No booking engine yet** — Phase 1 is presentation + enquiry form. Calendar/payments come later.

## Code Conventions

- TypeScript strict mode throughout
- Payload collections in `src/collections/`, one file per collection
- Frontend pages in `src/app/(frontend)/` (route group — Payload admin uses `(payload)`)
- Data access through `src/lib/payload.ts` helper functions
- Components: `src/components/{layout,sections,forms,ui}/`
- Use `cn()` from `src/lib/utils.ts` for conditional classNames
- Fluid typography: use `text-fluid-*` utilities, not fixed sizes
- Spacing: use `section-padding` / `section-padding-sm` for vertical rhythm
- Containers: `container-site` (72rem max) or `container-narrow` (48rem max)

## Content Model — everything is editable

The site is edited by a non-technical owner. **No visitor-facing wording lives in templates.** When adding or changing a block, add a CMS field for its copy.

| Where in the admin | What it controls |
|---|---|
| Content → **Home Page** (global `homepage`) | Every home page section, top to bottom |
| Content → **Properties** | One entry per house: hero, gallery, details, rates, location, plus its "Home page highlight" |
| Content → **Pages** | The fixed pages — slugs `history`, `family`, `area-guide`, `contact` — plus any extra page, served at `/<slug>`: banner, body text, closing strip, SEO |
| Content → **Area Guide** | Area guide cards; an entry with a Full Article also gets its own page at `/area-guide/<slug>` |
| Site → **Site Settings** (global `site-settings`) | Contact details, header/footer, shared property-page and area-guide-page wording, enquiry form + confirmation email, SEO defaults, announcement banner |

Rules of the pattern:

- **Defaults instead of migrations.** Global text fields carry a `defaultValue` with the launch wording. Payload returns the default for a never-saved field, so new fields need no data migration.
- **Empty means hidden.** Templates render what the CMS returns; an emptied field removes that element. Don't add `?? 'fallback text'` in templates.
- **Fixed pages create their own Pages entries.** `ensureEditableContent` (`src/lib/ensure-content.ts`, run from `onInit`) adds any of the four that is missing whenever the CMS starts — every build and server start, on every database. It only adds, and never throws. Until an entry exists the template falls back to `src/lib/default-pages.ts`. There is no seed command to run.
- **Plain text helpers**: `<Lines>` (line breaks) and `<Paragraphs>` (blank line = new paragraph) in `src/components/ui/Text.tsx` render textarea fields.
- **Still in code on purpose**: form field labels and validation messages, spec labels (Bedrooms/Bathrooms/Sleeps), property-page section headings, and the option lists for amenities / area guide categories (`src/lib/labels.ts` + the collection's select options).
- **Slugs are tidied on save** by `formatSlug` (`src/lib/slug.ts`) on every slug field — lower-case, hyphens only. `hasArticlePage()` in `src/lib/payload.ts` is the one test for "this area guide entry has its own page"; use it for links, the sitemap and the page itself.
- **Don't use `cn()` to combine a `text-fluid-*` size with a text colour** — tailwind-merge treats the custom size as a colour and drops it. Use a template string.

## Content for search

- **Area guide articles** are the growth engine. An entry gets a page only when its Full Article has text (`hasRichText`), so near-empty pages are never published. Each article page ends with a "Stay nearby" block linking to the house(s).
- **Landing pages** (e.g. long stays, remote working) are extra Pages entries — no code needed. Add them to the menu under Site Settings → Header & Footer if wanted.
- The sitemap is rendered per request and lists properties, articles and extra pages, with real last-modified dates only.

## Multi-property

- Navigation is derived in `src/lib/navigation.ts`: one published property → menu links straight to it ("The House"); two or more → links to the list at `/property` ("The Houses"). Home page, footer, sitemap and the enquiry form follow automatically.
- `sortOrder` on a property controls display order.
- A property can be saved as a **draft without photos**; publishing requires a hero image.
- **Staging preview:** `SHOW_DRAFTS=true` makes the front end include draft content. Set it on staging only — it lets a draft property be reviewed there while staying hidden on production, even on a shared database.
- Non-production Vercel environments serve a disallow-all `robots.txt`.

## Design Language

The visual identity is coastal, warm, and editorial — not generic holiday-rental. Think boutique hotel website meets family-run authenticity.

- **Fonts**: Playfair Display (display headings) + Libre Franklin (body)
- **Palette**: Sea blues, warm stone, fynbos terracotta accent, deep navy text
- **Tone**: Confident but warm. Not overly salesy. Local knowledge is the USP.
- **Imagery**: When placeholders need replacing, images should feel documentary/editorial, not stock-photo polished
- **Motion**: Subtle scroll-reveal animations. No parallax. No jarring transitions.

## SEO Strategy

- Every public collection uses the `@payloadcms/plugin-seo` fields
- JSON-LD structured data on homepage (LodgingBusiness) and property pages (VacationRental)
- Target keywords: "Simon's Town accommodation", "Cape Peninsula holiday rental", "self-catering Simon's Town"
- Long-stay audience (UK/European winter escapees, remote workers)
- Area Guide content is the SEO growth engine — each entry is a potential landing page

## Key Files

| File | What it does |
|---|---|
| `src/payload.config.ts` | Main CMS config — all collections, globals, plugins |
| `src/globals/Homepage.ts` | Home page content, one group per section |
| `src/globals/SiteSettings.ts` | Site-wide content, organised in admin tabs |
| `src/lib/navigation.ts` | Menu/footer links derived from settings + published properties |
| `src/lib/default-pages.ts` | Launch wording for the fixed pages (fallback, and what new Pages entries start with) |
| `src/lib/ensure-content.ts` | Creates missing fixed-page entries on start-up |
| `src/components/sections/StoryPage.tsx` | Shared layout for the History and Family pages |
| `src/collections/Properties.ts` | The primary content type — property with gallery, amenities, pricing |
| `src/collections/AreaGuide.ts` | Peninsula attractions categorised by type and area |
| `src/app/(frontend)/layout.tsx` | Root layout with fonts, viewport meta, structured data |
| `src/app/(frontend)/page.tsx` | Homepage |
| `src/components/forms/EnquiryForm.tsx` | Booking enquiry form (React Hook Form) |
| `src/lib/payload.ts` | Data access helpers for Server Components |
| `src/styles/globals.css` | Global styles, Tailwind layers, component classes |
| `tailwind.config.ts` | Custom colours, fluid type scale, animations |

## Common Tasks

### Adding a new property
1. Content → Properties → Create New. Save as Draft until photography and copy are ready.
2. Review on staging (`SHOW_DRAFTS=true`), then set status to Published. No code change needed.

### Adding a new page
Content → Pages → Create New, give it a slug, set status to Published. It is served at `/<slug>` by `src/app/(frontend)/[slug]/page.tsx` using the shared story layout. No code change.

### Adding a new fixed page (custom layout)
1. Add its launch wording to `DEFAULT_PAGES` in `src/lib/default-pages.ts`
2. Create the route in `src/app/(frontend)/<slug>/page.tsx`, reading content with `getSystemPage('<slug>')` and metadata with `systemPageMetadata('<slug>')`
3. Wrap in `<Header />` and `<Footer />`
4. Deploy — the entry appears under Content → Pages by itself on the next build


### Adding a new area guide category
1. Add option to `category` select in `src/collections/AreaGuide.ts`
2. Add its label in `src/lib/labels.ts` and its pill colour in `AreaGuideFilter.tsx` (the filter buttons build themselves)

### Working with images
- Property images go through `PropertyImages` collection (auto-generates sizes: thumbnail 400w, card 800w, hero 1920w, og 1200x630)
- General images use `Media` collection
- Always use Next.js `<Image>` with proper `sizes` and `alt`

## What NOT to do

- Don't hard-code visitor-facing copy in templates — add a CMS field (see Content Model)
- Don't hard-code a property slug anywhere — use `getProperties()` / `getNavigation()`
- Don't use client-side data fetching (`useEffect` + fetch) for page content — use RSC
- Don't add a booking/payment system yet — that's Phase 2
- Don't use generic component libraries (shadcn, etc.) — the design is bespoke
- Don't install analytics scripts without discussing privacy implications first (South African POPIA + UK visitor GDPR)
