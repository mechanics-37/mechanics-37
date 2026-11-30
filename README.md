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

## Add a new subject

1. Create `data/subjects/<id>.js` defining `window.M37_SUBJECT_<ID>` (uppercase, dashes → underscores) with `id`, `title`, `enTitle`, a `sections` array (each `{id, title, type}`), and `modules`.
2. Add one entry to `data/registry.js` with `open: true` and the subject's display info.
3. Add the new `<script src>` lines in `index.html`.

No changes to `js/app.js` or `css/main.css`: tabs, routes, the dashboard, and the home grid are generated from the registry and the subject's own sections. Subjects with `open: false` render as locked "قريباً" cards automatically.

## Deploy

Every push to `main` deploys via GitHub Pages. The live site must stay deployable after every commit: one fix per commit, no absolute production-domain links.
