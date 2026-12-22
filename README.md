# Brand Bridge Media — Website

A React + TypeScript + Tailwind CSS site for Brand Bridge Media, built to the
brief: minimal, editorial, black-and-white, mobile-first, conversion-focused.

## Run it

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

Requires Node 18+.

## Where to edit things

Almost everything you'll want to change lives in **one file**:

`src/data/content.ts`

- `WHATSAPP_NUMBER` — put your real WhatsApp number here (country code, digits
  only, no `+` or spaces). Currently a placeholder.
- `CONTACT` — real email + Instagram/YouTube/LinkedIn URLs.
- `CLIENTS` — the scrolling client strip. Add/remove names freely.
- `PROJECTS` — your portfolio. Add a new object to the array for each new
  project — no component code needs to change. Each project supports
  `image` / `video` fields for when you have real media.
- `SERVICES`, `WHY_US`, `WHAT_WE_DO`, `WORKFLOW_STEPS` — the copy blocks for
  each section.

## Where media goes

Look for `// REPLACE WITH ...` comments in the components — they mark every
spot that's currently a placeholder frame (hero reel, portfolio thumbnails,
founder photo, client logos). Drop images/videos into `src/assets/` and
import them the same way `logo.png` is imported in `Navbar.tsx`.

## Contact form

`src/components/Contact.tsx` is UI-only right now — it shows a "message
received" state but doesn't send anywhere. Wire the `handleSubmit` function
to a form backend (Formspree, Getform, your own API route, etc.) when you're
ready to receive real submissions.

## Structure

```
src/
  components/     one file per section (Hero, Services, Contact, ...)
  data/content.ts single source of truth for editable content
  hooks/useReveal.ts   scroll fade-up reveal used across sections
  assets/logo.png the uploaded BBM mark, used as-is (untouched)
```

## Notes

- No client names, statistics, testimonials, or claims were invented beyond
  what you provided. Every placeholder is explicitly marked in the code and
  in the UI (e.g. `[Client testimonial will be added here]`).
- Colors, type (Cormorant Garamond + Manrope) and spacing are defined in
  `tailwind.config.js` — change tokens there to restyle the whole site.
