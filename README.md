# INSTANT website

Bilingual (EN/AR, RTL) multi-page static site for INSTANT, a technology training center in Cairo. No build step; hosted on Vercel.

## Pages

| Route | Audience | Purpose |
|---|---|---|
| `/` | Everyone | Hub: choose your path |
| `/universities` | Universities & academies | Program finder, delivery model, consultation booking form |
| `/companies` | Companies | Benefits offer, team finder, training brief form |
| `/tracks` | Any deal | 19 standalone modules: each has its own page (`/tracks?t=<slug>`), one-pager, and can be combined into a shareable package |
| `/students` | Students & event attendees | Sends people to the [registration site](https://instant-event-registration.vercel.app/) |
| `/profile` | Anyone you send it to | Interactive company profile (slide deck, share, save as PDF) |
| `/press` | Media / PR | Boilerplate, facts, story angles, logo, media contact |

## Structure

- `content.js` — all copy (EN/AR), programs, config (email, registration URL)
- `app.js` — shared core: nav/footer, i18n, forms, motion
- `pages.js` — per-page logic
- `styles.css` — design system
- `vercel.json` — clean URLs, security headers, CSP

## Editing

Change text in `content.js`. Change the contact email or registration URL in `CONFIG` at the top of that file.

## Forms

Forms post to FormSubmit (`info@instanteg.com`). The first submission triggers an activation email — click **Activate Form** once.

## Local preview

Serve the folder with any static server that maps `/page` to `page.html`.
