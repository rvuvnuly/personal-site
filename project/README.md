# Bakdaulet — Personal Portfolio

A small, fully static personal website for Bakdaulet, a 2nd-year Information Systems student at KBTU (Kazakh-British Technical University).

## Scope

- Plain HTML, CSS and vanilla JavaScript only — no frameworks, no build step, no backend, no login, no tracking.
- Real flat files at the root: `index.html`, `about.html`, `interests.html`, `plans.html`, `contact.html`, `404.html` — all links are relative, so any static host works with no server rewrites.
- Trilingual: Kazakh (default), Russian, English. The language switcher (KK | RU | EN) is in the header and footer of every page, and the chosen language is carried between pages (in the link hash) and restored on arrival.
- Only publicly shareable information is published: name, university, major, previous school, completed subjects, hobbies, long-term goal and the Instagram handle `@rvuvunuly`. No phone, address or email appears anywhere. The home headline is a neutral "Information Systems student".
- The "Achievements" section is intentionally left out until there are real items to list (no placeholders).

## How to run

Open `index.html` in any modern browser, or serve the folder statically, e.g.:

```
npx serve .          # or any static file server
```

(There is no build or install step; `npm run build` merely re-copies the files into `dist/` for convenience and is optional.)

## Deploy (InfinityFree / htdocs)

1. Upload the contents of this folder (not the folder itself) into `htdocs/` via InfinityFree's file manager or FTP.
2. Keep the structure intact: `index.html`, the other `*.html` pages, `css/`, `js/`, `assets/` side by side.
3. To show the friendly 404 page, add a `.htaccess` file in `htdocs/` with one line: `ErrorDocument 404 /404.html` (InfinityFree supports this; it is not included by default).

## Structure

```
index.html          Home page (intro + language picker)
about.html          About / education (KBTU, major, Al-Farabi school, completed subjects)
interests.html      Football, reading, dancing
plans.html          Future goals
contact.html        Instagram link + privacy statement
404.html            Page-not-found page (three languages)
css/style.css       Theme tokens, layout, components, animations
js/translations.js  All kk/ru/en strings, including per-page titles and meta descriptions
js/main.js          Language switching, persistence, per-page <title>/meta updates, language-aware links, mobile nav, theme, reveal-on-scroll
assets/favicon.svg  Favicon
```

## How language works

- Every page has its own `<title>` and meta description in the active language; switching language updates them immediately.
- Chosen language is stored in `localStorage` (key `lang`) and reflected in the URL hash (`#lang=kk`), so links are shareable.
- Internal links are rewritten to carry the hash (e.g. `about.html#lang=ru`), so the language survives normal navigation; a `?lang=` query parameter also works.
- `<html lang>` updates for each language; all strings — including page titles and descriptions — live in `js/translations.js`.

## Content rules

Only the owner's facts: KBTU, Information Systems (2nd year), Al-Farabi school, subjects (Programming Principles 1, Linear Algebra, History), hobbies (football, reading, dancing), the long-term goal, and the Instagram contact. No unverifiable claims, no grades, no lorem ipsum, no fake achievements.
