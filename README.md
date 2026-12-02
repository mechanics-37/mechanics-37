# صفحة ميكانيكا ٣٧ — SUST Mechanics, Batch 37

Class site for SUST Mechanical Engineering, Batch 37: every semester course in one place — lessons, question banks, timed exams, flashcards, and cheat sheets. Static site, no backend; progress is saved per device in `localStorage`.

Live: https://mechanics-37.github.io/mechanics-37/

## Structure

Data-driven single-page app. `index.html` is the only page; routing is hash-based (`#/subject-id/section-id`).

```
index.html              the SPA shell (head, header/footer mounts, asset list)
matlab.html             permanent redirect shim for pre-SPA bookmarks → index.html#/matlab
404.html                unknown paths bounce to the home page
css/main.css            one shared identity (black/gold/silver) for home and subjects
js/app.js               shell: theme, header, hash router, dropdown, legacy-hash mapping
js/state.js             storage contract (m37:matlab:hub, m37:ui:theme)
js/assets.js            the shared batch emblem (single copy)
js/renderers/*.js       one renderer per view (home, dashboard, module, exam, flashcards, cheat sheet, custom tools)
data/registry.js        central subject registry (open vs coming-soon subjects)
data/subjects/<id>.js   self-describing subject: id, titles, sections (dynamic tabs), modules
data/subjects/<id>/module<n>.js   module content: lesson + question bank + flashcards
icon*.png, icon.svg, apple-touch-icon.png, manifest.json   install icons + PWA manifest
```

## Naming convention (one rule for every course)

Each course is self-contained. Replace `<id>` with the subject id (e.g. `matlab`, `engineering-design-2`) and `<ID>` with the same in uppercase, dashes to underscores.

| Thing | Pattern |
| --- | --- |
| Subject file | `data/subjects/<id>.js` (sets `window.M37_SUBJECT_<ID>`) |
| Module content | `data/subjects/<id>/module<n>.js` (never at the repo root) |
| Content global | one per course, prefixed with the course (`HUB_MODULE_<n>` for MATLAB, `M37_ED2_CONTENT[n]` for Design 2) |
| Registry entry | one object in `data/registry.js` with `id` = `<id>` |
| localStorage keys | `m37:<course-short>:<what>`, e.g. `m37:matlab:hub`, `m37:ed2:progress`, `m37:ed2:attempt`. Shared keys use `m37:ui:*`. A key is never renamed once shipped (saved progress would be lost). |
| Routes | `#/<id>/...`; routes a course adds itself live under its own id (Design 2: `practice/<m>/<lesson>/<part>`, `fullquiz/<m>`) |
| CSS | one prefix per course or feature: `m37hub-*` (MATLAB), `m37home-*` (home), `fq-*` (Design 2 practice and quiz) |
| JS scope | a subject file keeps its code inside one function; no new top-level names |

## Add a new subject

1. Create `data/subjects/<id>.js` defining `window.M37_SUBJECT_<ID>` (uppercase, dashes → underscores) with `id`, `title`, `enTitle`, a `sections` array (each `{id, title, type}`), and `modules`.
2. Add one entry to `data/registry.js` with `open: true` and the subject's display info.
3. Add the new `<script src>` lines in `index.html`.

No changes to `js/app.js` or `css/main.css`: tabs, routes, the dashboard, and the home grid are generated from the registry and the subject's own sections. Subjects with `open: false` render as locked "قريباً" cards automatically.

## Deploy

Every push to `main` deploys via GitHub Pages. The live site must stay deployable after every commit: one fix per commit, no absolute production-domain links.

## الإصدارات والتحديث التلقائي (Releases)

Every push to `main` triggers the **Stamp version on deploy** workflow (`.github/workflows/stamp.yml`), which:

1. writes the new version (UTC timestamp + short commit SHA) into `version.json`;
2. rewrites every `?v=` asset URL in `index.html` and `404.html`, the baked `window.M37_VERSION` in `index.html`, and the icon URLs in `manifest.json` to that version;
3. commits the stamp (`chore: stamp version … [skip ci]`), which GitHub Pages then deploys.

Nobody bumps `?v=` by hand: edit any file, commit, and the stamp follows automatically.

Returning visitors always get the newest build: `js/update.js` fetches `version.json` with `cache: 'no-store'` on every load and whenever the tab regains focus. If it differs from the `window.M37_VERSION` baked into the running page, the page reloads once through a cache-busting `?u=<version>` URL; a sessionStorage guard prevents reload loops. Exam attempts and all progress live in `localStorage` (`js/state.js`), so the reload loses nothing.

There is no service worker and no offline cache. The only caches are the browser's normal HTTP cache (GitHub Pages sends `max-age=600`) and the versioned `?v=` URLs, which change on every deploy.

When adding a new asset, reference it with any `?v=x` suffix in `index.html` (or `404.html` / `manifest.json`); the workflow replaces the value on the next deploy.
