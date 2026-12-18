# Ben Sclodnick: personal site and teaching tools

Hosted with GitHub Pages.

| Page | Folder |
|---|---|
| Homepage | `index.html` |
| ANOVA, step by step | `anova-demo/` |
| Points → percentage → letter grade | `grade-table/` |
| Grade distribution plot maker | `grade-dist/` |

## Usage counts

Every page loads `analytics.js`, which sends anonymous visit counts to GoatCounter.
Set your GoatCounter code at the top of that file; leave it empty to turn counting off.

Besides page views, these actions are counted as events:
- Grade table: copy table, download CSV, copy link, print
- Grade plot maker: download PNG, download SVG, copy image, copy table (the grades themselves are never sent anywhere)
- ANOVA demo: first time each of Demos 2–5 is opened in a visit (Demo 1 = the page view)
- Homepage: CV, email and Psychology LIVE clicks
- Every tool: clicks on the "Back to Dr. Ben Sclodnick's website" bar

## Adding a new tool

1. Make a new folder, e.g. `my-tool/`, with an `index.html` inside.
2. In its `<head>`, add `<script src="../analytics.js"></script>` and `<script src="../site-bar.js" defer></script>` (usage counts + the "Back to website" bar).
3. Add a credit line linking back to `../`.
4. Add a card for it under "Teaching tools" in the homepage `index.html`.
