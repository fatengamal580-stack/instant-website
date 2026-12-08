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
| `/d/<slug>` | **One client** (noindex) | Private deal page, one file per deal (see below) |

Each audience page shows only its own navigation: no links to the other audiences.

## Deal links (one private page per deal)

Every deal gets its **own static file** `d/<slug>.html` with an unguessable slug, e.g. `/d/acme-k7x2m9qp4w1z`. The page's content is baked into that file: changing the URL or adding parameters does nothing, there is no `/d` index, nothing links to a deal, and one client's link reveals nothing about another's. Deal pages are `noindex`.

Create one (PowerShell, from the repo root):

```powershell
.\tools\new-deal.ps1 -Client "Acme Corp" -Sections "co,trust" -Programs "2,3" -Lang ar -Message "Hello team"
```

Sections: `uni, co, b2b, stu, trust`. Programs: 1-18 (see `/tracks`). Then commit and push; Vercel publishes it. `tools/` is excluded from deployment (`.vercelignore`).

**The repository must be private**, otherwise anyone can browse `d/` on GitHub and see every deal. No prices on the site; send numbers separately. To retire a deal, delete its file and push.

## Structure

- `content.js` — core copy (EN/AR), the 18 programs (from the Company Profile), config (email, phone, registration URL)
- `extra.js` — copy for partnerships, students, deal pages
- `blocks.js` — reusable sections (`data-blk`) used by pages and deal links
- `app.js` — shared core: nav/footer, i18n, forms, motion
- `pages.js` — per-page logic
- `modules.js` — per-program outlines
- `styles.css` — design system (sections alternate blue / light / dark automatically)
- `vercel.json` — clean URLs, security headers, noindex for `/d/*`; `tools/new-deal.ps1` creates deal pages

## Editing

Change text in `content.js` / `extra.js`. Contact email, phone and registration URL are in `CONFIG` at the top of `content.js`.

## Forms

Forms post to FormSubmit (`info@instanteg.com`). The first submission triggers an activation email: click **Activate Form** once.

## Local preview

Serve the folder with any static server that maps `/page` to `page.html`.
