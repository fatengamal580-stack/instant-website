# INSTANT website

Bilingual (EN/AR, RTL) multi-page static site for INSTANT, a technology training center in Cairo. No build step; hosted on Vercel. Visual identity follows the INSTANT brand guideline (blue `#1751B9`, sky `#3FA8F4`, navy `#142484`, black, orange `#FE862A` for CTAs; Montserrat + Cairo; the `[ ]` bracket motif).

## Pages

| Route | Audience | Purpose |
|---|---|---|
| `/` | Everyone | Hub: choose your path |
| `/universities` | Universities & academies | Program finder, 120-hour model, services, consultation form |
| `/companies` | Companies | Benefits, team finder, training brief form |
| `/b2b` | Partners | Partnership types, partner network, AI Hackathon case, enquiry form |
| `/students` | Students | 18 diplomas with roadmaps, INSTANT Plus, branches, registration |
| `/tracks` | Any deal | 18 standalone modules, shareable one-pagers and packages |
| `/profile` | Anyone you send it to | Interactive company profile (slide deck, share, PDF) |
| `/press` | Media | Boilerplate, facts, assets |
| `/build` | **You only** (noindex) | Deal-link builder |
| `/d?...` | **One client** (noindex) | Private deal page showing only the sections you picked |

Each audience page shows only its own navigation: no links to the other audiences.

## Deal links (use the site in any deal)

1. Open `/build` (not linked anywhere, `noindex`).
2. Enter the client name, optional personal line, language, tick the sections and any programs.
3. Copy the generated link, e.g. `/d?c=Acme&s=co,trust&p=2,3&lang=ar`, and send it.

Parameters: `c` client, `m` personal line, `s` sections (`uni,co,b2b,stu,trust`), `p` program numbers (1–18), `lang=ar`.
No prices live on the site; send numbers separately. Everything in the URL is visible to the recipient.

## Structure

- `content.js` — core copy (EN/AR), the 18 programs (from the Company Profile), config (email, phone, registration URL)
- `extra.js` — copy for partnerships, students, deal links, builder
- `blocks.js` — reusable sections (`data-blk`) used by pages and deal links
- `app.js` — shared core: nav/footer, i18n, forms, motion
- `pages.js` — per-page logic
- `modules.js` — per-program outlines
- `styles.css` — design system (sections alternate blue / light / dark automatically)
- `vercel.json` — clean URLs, security headers, noindex for `/d` and `/build`

## Editing

Change text in `content.js` / `extra.js`. Contact email, phone and registration URL are in `CONFIG` at the top of `content.js`.

## Forms

Forms post to FormSubmit (`info@instanteg.com`). The first submission triggers an activation email: click **Activate Form** once.

## Local preview

Serve the folder with any static server that maps `/page` to `page.html`.
