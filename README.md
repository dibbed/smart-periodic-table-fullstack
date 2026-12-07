# Smart Periodic Table

Interactive Persian-first educational periodic table with 118 element records, a schematic 3D shell viewer, search, comparisons, practice quizzes and simplified temperature-based phase estimates.

[![CI](https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/ci.yml)
[![Pages](https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/deploy-pages.yml/badge.svg?branch=main)](https://github.com/dibbed/smart-periodic-table-fullstack/actions/workflows/deploy-pages.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

**[Open the live browser demo](https://dibbed.github.io/smart-periodic-table-fullstack/)** · [Deployment guide](docs/GITHUB_PAGES.md) · [Data and scientific limitations](docs/DATA_AND_SCIENCE.md)

![Live desktop periodic table demo](docs/media/live-desktop.png)

[Try all 118 elements now](https://dibbed.github.io/smart-periodic-table-fullstack/) · [Mobile screenshot](docs/media/live-mobile.png)

*Captured from the public Pages demo on 2026-12-07 using Chromium; no backend server is needed for the demo.*

[Watch the recorded browser walkthrough (GIF)](docs/media/live-walkthrough.gif) — actual search and element selection in the public demo, not a rendered concept.

## Features

- Browse all 118 element records in Persian, with English names, atomic numbers and symbols.
- Search and filter by category, phase and group; switch between grid, block and phase views.
- Explore electron-shell counts in a schematic Three.js model.
- Compare elements, practice questions and explore predefined chemical combinations.
- Adjust temperature in kelvin and see simplified phase estimates; unknown and predicted properties are explicitly distinguished.

![Illustrative atom viewer](docs/atom-3d.svg)

The image is an illustrative design asset, not a current screenshot or scientific orbital simulation.

## Choose a runtime

| | GitHub Pages | Full-stack |
| --- | --- | --- |
| UI | React / Vite | Same React / Vite application |
| Data | Bundled element snapshot | Express REST API backed by SQLite |
| Server | Not required | Node.js |
| API routes | Not hosted | Available locally |

The Pages demo does not run an Express server or persist data to SQLite. The older unbuilt client under `public/` remains available for compatibility; the built React client is preferred in the full-stack server.

## Quickstart

Requires Node.js 22 (minimum 22.5 for the documented project runtime) and npm.

```bash
git clone https://github.com/dibbed/smart-periodic-table-fullstack.git
cd smart-periodic-table-fullstack
npm ci
npm run build
npm start
```

Open http://127.0.0.1:3000. The database is initialized automatically if needed. For development, run `npm run dev` and open the Vite URL printed in your terminal.

Optional: copy `.env.example` to `.env` and configure `PORT`, `HOST`, `DB_PATH` or `SEED_PATH`. A custom seed is supported by the backend only; the public static build uses the repository snapshot.

```bash
npm run seed         # initialize or complete the local database
npm run reset-db     # explicitly rebuild the configured database; back up first
```

## Scientific scope

The dataset is a source-synchronized educational snapshot, not an independently peer-reviewed database. It records source references and preserves unavailable values as null. The 118 records identify the recognized elements; this is not a claim that every property has been experimentally verified.

- Phase display is an approximation using melting and boiling thresholds near ordinary pressure. It does not solve phase equilibria, model pressure, or calculate sublimation, critical points or mixtures. Special pressure-sensitive cases are shown conservatively as unknown where appropriate.
- The 3D atom is an illustrative shell model, not an electron trajectory, orbital probability density or scale-accurate nucleus.
- Atomic mass entries may include representative isotope masses for elements without a standard atomic weight. Neutron counts refer to the displayed representative isotope.
- Compound examples and quizzes are educational, not reaction predictions, chemical safety guidance or validated assessments.

See [data sources, units and limitations](docs/DATA_AND_SCIENCE.md).

## Architecture and data

```text
data/elements.json (canonical records)
  -> Vite static bundle -> React browser
  -> SQLite seed -> Express API -> React browser
```

| Path | Purpose |
| --- | --- |
| `src/` | Current React client, chemistry utilities and API adapter |
| `server/` | Express routes and SQLite database |
| `data/` | Canonical records and upstream snapshots |
| `public/` | Compatibility client, excluded from current Vite builds |
| `tests/` | Node API/data/phase tests and Playwright browser tests |
| `scripts/` | Seed, build verification and integration checks |

API examples:

```bash
curl http://127.0.0.1:3000/api/health
curl http://127.0.0.1:3000/api/elements/26
curl "http://127.0.0.1:3000/api/search?q=Gold"
```

Also available: `GET /api/elements` (filters), `GET /api/quiz` and `POST /api/compare`. See [route implementation](server/routes/api.js) for request contracts.

## Verification

```bash
npm run test:all
npm run build
npm run build:pages
npx playwright install chromium
npm run test:browser
```

Node tests check the API and data, including phase classification parity. The verification scripts also inspect build and legacy compatibility. Browser tests exercise the built full-stack and Pages applications with desktop and mobile Chromium profiles. CI results are linked above; passing checks do not imply independent scientific review, accessibility certification or production capacity.

For changes to source data, update the canonical snapshot and the documented provenance; do not introduce a second editable copy. See [CI runs](https://github.com/dibbed/smart-periodic-table-fullstack/actions).

## License

Code: [MIT](LICENSE). Upstream scientific data retains its original source terms; see [data notes](docs/DATA_AND_SCIENCE.md).


[Start here: use cases, examples and limitations](docs/START_HERE.md)
