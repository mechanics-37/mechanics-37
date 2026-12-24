# Source layout

Do not serve this checkout directly. `src/site/` holds the app shell and custom error page; `src/shared/redirects/` holds the Heat redirect template and the MATLAB redirect; `src/subjects/` holds course assets. The only publication map is `.github/pages/current-map.json`. Every public path is explicit there.

From a clean checkout, run `python3 -I _layout/preview.py --out /tmp/m37-preview` to run the same projection as the production workflow. See [Release and rollback](../README.md#release-and-rollback) for review and publication steps.
