# Personal website — Bakdaulet

Three-language (Kazakh / Russian / English) static personal website.
Course: AI-driven Software Engineering, KBTU, Fall 2026 — TSIS #01.

- Public URL: https://rvuvnuly.infinityfree.io
- Stack: HTML, CSS, vanilla JavaScript. No backend, no libraries, no build step.
- Hosting: InfinityFree (upload the **contents** of this folder into `htdocs`).

## Pages
`index.html` (Home), `about.html` (Education), `interests.html`, `plans.html`, `contact.html` (Contact and privacy), `404.html`.

## How the language switch works
1. All visible texts are in `js/translations.js`, keyed by `kk`, `ru`, `en`.
2. Elements in the HTML have `data-i18n="key"`.
3. `js/lang.js` picks the language: `?lang=` in the URL, then `localStorage`, then Kazakh (default).
4. It fills the texts, sets `<html lang>`, the page title and the meta description, saves the choice in `localStorage` and adds `?lang=` to the menu links, so the language stays on the next page.

## Privacy
Only the first name, major, previous school, hobbies, goal and subjects are published. No phone, address, email, grades or documents.

## Licence
MIT (see `LICENSE`). Icons in `assets/` are simple graphics generated with the AI tool; no third-party images or fonts.
