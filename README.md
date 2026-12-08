# Manahil Ghazi — academic site (v9 draft)

Plain HTML, CSS and JavaScript. No build step.

## Test locally
Open `index.html` in a browser, or from this folder run:

    python3 -m http.server 8000

and visit http://localhost:8000

## What to edit
| File | What it controls |
|---|---|
| `js/config.js` | Name, role, affiliation, email, links, photo, CV PDF, draft marks, hidden pages |
| `js/data.js` | Projects, publications, posters, timeline, education, awards, skills |
| `*.html` | Page text. Placeholder copy is wrapped in `class="draft"` |
| `css/style.css` | Colours and type (variables at the top) |

- When her role changes, edit `role` in `js/config.js`.
- Before launch, set `showDraftMarks: false` in `js/config.js`.
- Photo: add `assets/img/portrait.jpg` and point `photo` at it.
- CV: add the PDF to `assets/docs/` and set `cvPdf`.
- Teaching and Lab pages exist but are hidden; switch them on under `pages`.

## Publish on GitHub Pages
1. Create a repository named `<username>.github.io`.
2. Push the contents of this folder to the `main` branch.
3. In Settings, Pages, choose "Deploy from a branch", `main`, `/ (root)`.

## New in v4
- **Logos:** save files in `assets/logos/` and set `file` for each entry under `logos` in `js/config.js`. Entries without a file show a text tile.
- **Citations:** the home page ribbon reads `citations` from `js/config.js`. Update it by hand from Google Scholar.
- **Invited talks:** edit `talks` in `js/data.js`.
- **Project stage trackers:** `stage` (1 to 4) for each entry under `inProgress` in `js/data.js`.
- **Background:** `js/bg.js` draws the cell field. Remove its `<script>` line from a page to switch it off.

## New in v5
- **Colour and heading font:** set `palette` (rosewood, plum, navy, teal) and `headings` (sans, serif) in `js/config.js`.
- **Style picker:** the "Style" button at the bottom right previews every palette and heading font live. It is a draft tool; set `showStylePicker: false` before launch.
- **Logos:** NUST is wired up as an example (`assets/logos/nust.png`). Add the others the same way.

## New in v6
- **Look:** teal and rose palette with sans headings, set in `js/config.js`. The style picker is switched off (`showStylePicker: false`); turn it back on to compare palettes again.
- **Logos:** transparent PNGs in `assets/logos/`, listed under `logos` in `js/config.js` with a display height (`h`) each. They run without tiles, grey at rest and full colour on hover.
- **Fonts:** Manrope and DM Sans are bundled in `assets/fonts/`, so the site makes no outside requests.
- **CV as PDF:** every "View CV" button opens `assets/docs/Manahil-Ghazi-CV.pdf`. To replace it, save a new PDF under the same name. To regenerate it from the site, open `cv.html` in Chrome, choose Print, then "Save as PDF" (Letter, default margins, background graphics on).
