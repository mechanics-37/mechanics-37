# صفحة ميكانيكا ٣٧ | SUST Mechanics, Batch 37

[Live class site](https://mechanics-37.github.io/mechanics-37/). This is a static app with hash routes. Lessons, practice, exams and progress run in the browser. Progress stays on the device in `localStorage`.

## Where to edit

| Source | What belongs here |
| --- | --- |
| `src/site/index.html`, `src/site/404.html` | App shell and custom error page. The publisher puts these at the public root. |
| `src/shared/redirects/` | MATLAB redirect and one Heat redirect template. The publisher keeps all existing redirect URLs. |
| `src/subjects/heat-mass-transfer/` | Heat and Mass Transfer figures and legacy assets. |
| `data/registry.js`, `data/subjects/` | Course list and course content. |
| `js/course-loader.js`, `js/app.js`, `js/renderers/`, `css/main.css` | Course loading, route dispatch, views and shared styles. |
| `js/state.js`, `js/assets.js` | Saved study progress and theme, and the shared batch emblem. |
| `manifest.json`, `icon*.png`, `icon.svg`, `apple-touch-icon.png` | Install manifest and icons. |
| `sw.js`, `js/offline.js` | The site worker that keeps everything usable with no connection, and its registration. The publisher fills the worker's file list from the publication map, so do not list paths by hand. |
| `.github/pages/current-map.json` | The single list of public paths and their inputs. Paths not on this list are not published. |

Keep published paths, hash routes and storage keys stable. A course's registry entry controls whether it appears as open. To add a course, define `window.M37_SUBJECT_<ID>` in `data/subjects/<id>.js` with the id, titles, sections and modules, add its content under `data/subjects/<id>/`, and register its scripts in the route plan in `js/course-loader.js` and the publication map. Keep its routes under `#/<id>/...` and any new storage keys under `m37:<course-short>:<what>`. Do not restore direct deployment from the repository root; the source tree and public site have different paths.

## Release and rollback

1. Start from a clean checkout. Prepare a fresh version in `version.json` in the form `YYYYMMDDHHMMSS-abcdef0` (UTC timestamp and a seven-character lowercase Git code identifier). The publisher sets versioned asset URLs in the exported home page, error page and manifest and does not commit back to the repository.
2. Build the candidate and record its public files: `python3 -I .github/pages/assemble.py --source-repo . --output /tmp/m37-candidate --record /tmp/m37-receipt.json`. Review the receipt against the last release, including added/removed URLs and the expected byte changes. Put the reviewed receipt at `.github/pages/current-receipt.json`, then commit it with the release. Use `python3 -I _layout/preview.py --out /tmp/m37-verified` to run the same publisher and check it against that receipt. For a deliberate public path count change, review the map, receipt and workflow checks together.
3. In GitHub Actions, manually run **Publish verified Mechanics 37 site** on `main`. Choose `release`, provide the exact complete main commit, the ID of the last successful live Pages deployment and its public version. Leave **Build and check the artifact without deploying it** checked for a test. When that passes and main and the last live deployment are unchanged, run again with it unchecked. A commit alone does not publish.
4. Confirm the workflow deployed the exact commit, confirm the live version and receipt, and check the home page, old redirects, 404 and course navigation. Do not enable the retired stamp workflow; it does not write or publish.
5. For this audit-fix release, `restore-audit-baseline` builds the exact previously verified public snapshot from `e4e272800f9f08014a3a9f68ebcf8c407ef86d23`, the source before these fixes. Run it from `main` with the same predecessor checks against the then-current release. If only the source needs reversing before a failed build ever went live, use a reviewed forward restore commit instead. Do not force-push or switch Pages to direct branch deployment. Future releases must retain and test their own prior approved projection before publication.

`js/update.js` checks `version.json` on load and when the tab regains focus. If the live version differs, it reloads once through a cache-busting `?u=<version>` URL. A `sessionStorage` guard prevents reload loops. Progress and exam attempts stay in `localStorage`.

The site works with no connection. `sw.js` is registered from every page as `sw.js?v=<version>`, so each release installs a fresh worker with its own cache and the previous one is deleted when it takes over. At install it stores the app shell (pages, styles, scripts, registry, icons, about 350 KB). After the page is usable it fills in the rest of the content in the background, and anything a student opens is stored the moment it is fetched. The full site without the recordings is about 5.5 MB; the background fill is skipped on a metered connection (Save-Data) or on 2G/3G and on a nearly full device, and it resumes where it stopped on the next visit, so on a weak connection only the pages already opened are available offline. Pages are network-first with a stored copy as the answer, so a new publish is seen on the next open. The recordings keep their own on-demand cache: opening a Vibrations unit prepares the small player shell, and a recording is saved after its first complete transfer; listening position is stored separately per episode and site path. Recordings are not part of the site cache. Browsers may clear stored pages and recordings when site data is cleared or storage is tight.
