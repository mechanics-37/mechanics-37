# Mechanics 37 source layout

The repository is organized for editing. GitHub Pages publishes a separate copy with the original paths. Heat and Mass Transfer figures and helpers live under `src/subjects/heat-mass-transfer/`. The home and custom error page live in `src/site/`. The 17 old HTML redirect sources live in `src/shared/redirects/`. The public still gets every page at its existing address. Do not serve the repository root directly.

From a clean checkout, run `python3 -I _layout/preview.py --out /tmp/m37-preview` to build a local copy with all 125 reviewed files. The preview does not publish. The production workflow checks the exact public file list and bytes before it deploys. A future change to a public file needs a new reviewed release receipt.
