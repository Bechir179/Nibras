# Nibras – corporate website

Next.js 16 + TypeScript + Tailwind CSS 4. Builds to a static site (`out/`) that can be hosted anywhere.

## Run locally

Requirements: Node.js 20 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

Production build:

```bash
npm run build        # creates the static site in ./out
npm start            # serves ./out at http://localhost:3000
```

## Before publishing: fill in the placeholders

| What | Where |
|---|---|
| Domain, email, phone, social links | `src/lib/site.ts` (empty values are hidden automatically) |
| Contact form delivery | `.env.local` → `NEXT_PUBLIC_CONTACT_ENDPOINT=` (e.g. a free Formspree endpoint). Without it, the form opens the visitor's email app if an email is set in `site.ts`. |
| Any text on the site | `src/content/en.ts`. All copy is in this one file |

## Free hosting

- **Vercel**: push the folder to GitHub, then import it at vercel.com. No settings needed.
- **Netlify**: drag and drop the `out/` folder at app.netlify.com/drop.

## Structure

```
src/
  app/            pages: /, /about, /what-we-do, /solutions, /approach, /contact
  components/     Header, Footer, ContactForm, HeroGraphic, ClosingCta, ui (buttons, badges…)
  content/en.ts   all English text
  lib/i18n.ts     locale setup (en now; fr and ar ready to add, Arabic is RTL)
  lib/site.ts     contact details and social links
```

## Adding French or Arabic

1. Copy `src/content/en.ts` to `fr.ts` / `ar.ts` and translate it. TypeScript reports any missing key.
2. Register the file in `src/lib/i18n.ts`.
3. Move the pages into `src/app/[locale]/` and pass the locale to `getDictionary()`.
   `<html dir>` already switches to `rtl` for Arabic. Add an Arabic font (e.g. `@fontsource/noto-sans-arabic`).

## Content rules (keep these when editing)

- No invented clients, partners, statistics, funding or testimonials.
- AI Inventory Intelligence is labelled "in development / concept stage" everywhere. Update the
  "Where the project stands" steps in `en.ts` as the project progresses.
