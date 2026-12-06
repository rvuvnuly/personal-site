# AGENTS.md — conventions for this project

Static personal portfolio. Plain HTML + CSS + vanilla JS, no frameworks, no build step, no backend.

## Commands

```
npx serve .   # or any static file server, for local preview
npm run build # optional: copies everything into dist/ (no compilation)
```

Deploy = copy files into InfinityFree `htdocs/`. No server rewrites, no routing.

## Conventions

- Structure: all pages are real flat files at the root (`index.html`, `about.html`, `interests.html`, `plans.html`, `contact.html`, `404.html`); styles in `css/`; scripts in `js/`; icons in `assets/`. All links are relative.
- All user-visible text lives in `js/translations.js` under keys `kk`, `ru`, `en` — including every page's `<title>` and meta description (`doc.<page>Title` / `doc.<page>Desc`). Never hard-code copy in HTML.
- Page content is static HTML in each page; text nodes carry `data-i18n="key"` and `data-i18n-attr="attr:key"` markers. `js/main.js` swaps text on language change. `TRANSLATIONS` must stay attached to `window` (it was once a plain `const` and broke every page).
- Language: default `kk`; persisted in `localStorage` key `lang`; mirrored into the URL hash as `#lang=kk`; internal links are rewritten to include the hash so the choice survives navigation. `html[lang]`, `<title>`, meta description and link hrefs must update on language change.
- Content rules: only the owner facts already in `js/translations.js`. Neutral headline ("Information Systems student"); no unverifiable claims, no grades, no phone/address/email, no lorem ipsum, no fake achievements. Subjects list is fixed to Programming Principles 1, Linear Algebra, History.
- Design: CSS custom properties in `css/style.css` for colors, spacing (8px scale) and radius; light/dark via `html[data-theme]`; deep navy-blue accent, no purple hues.
- Accessibility: semantic landmarks, skip link, visible `:focus-visible` outlines, `aria-current="page"` on the active nav link, `aria-pressed` on language buttons, `aria-hidden` on decorative SVGs, `prefers-reduced-motion` respected.
- No external requests, CDNs, analytics or cookies. Instagram is the only outbound link (`https://instagram.com/rvuvunuly`, `rel="noopener noreferrer"`).

## Acceptance criteria

1. Every page works when opened from disk or any static host (including InfinityFree htdocs), with no console errors and no server config required.
2. Switching KK/RU/EN translates navigation, headings, buttons, footer, privacy text and 404 text; the choice survives reload and appears in the URL hash.
3. Navigating between pages keeps the chosen language (links carry `#lang=...`).
4. Each page has its own `<title>` and meta description in the active language, updated when the language changes.
5. Kazakh diacritics render correctly: ә і ң ғ ү ұ қ ө һ.
6. Site is usable at 320px width and up; mobile nav uses a hamburger that opens, closes (Esc/outside click) and shows the active page.
7. Dark and light themes both keep readable contrast; theme choice persists.
8. No secrets, personal contact data, trackers or unused libraries anywhere in the output.
