# AGENTS.md — instructions for AI assistants

## Scope
Static personal website, 5 pages + 404, languages KK (default), RU, EN. No login, no database, no forms.

## Structure
- `*.html` pages share the same header, nav and footer (copy changes to every page).
- `css/style.css` styles. `js/translations.js` all texts. `js/lang.js` language logic. `js/main.js` mobile menu.
- `assets/` simple icons (inline SVG is also used in pages).

## Conventions
- Put every visible text in `translations.js` for all three languages; use `data-i18n` in HTML.
- Vanilla JS only. No external libraries, fonts or images.
- Semantic HTML, visible focus, skip link, `prefers-reduced-motion` respected.
- Use relative links (the 404 page uses absolute `/` links on purpose).

## Facts rule (important)
Publish only verified facts supplied by the owner: first name, KBTU, Information Systems 2nd year, previous school Al-Farabi, subjects (Programming Principles 1, Linear Algebra, History), hobbies (football, reading, dancing), goal (become a dollar billionaire), Instagram link. Do NOT invent achievements, slogans or contacts. Never publish phone, address, email, grades or documents.

## Acceptance criteria
AC-01 language switch persists across pages; AC-02 education facts; AC-03 interests; AC-04 plans; AC-05 mobile menu at 390 px, no horizontal scroll; AC-06 Instagram link, no phone/address.
