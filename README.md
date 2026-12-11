# Afrin's Portfolio

Static portfolio site: projects, system design studies, experience, education, achievements and blog. Plain HTML/CSS/JS, no framework and no runtime dependencies.

## Files

- `script.js` — all content (`DATA`) plus the view functions and the client-side router. Edit content here.
- `afrin-portfolio.html` — shell template (page structure). Not served; `build.js` reads it.
- `styles.css` — layout, themes and responsive styling.
- `build.js` — prerenders every route to a static page and writes `sitemap.xml`.
- `vercel.json` — redirects `/afrin-portfolio.html` to `/`.
- `robots.txt`, `sitemap.xml` — search engine rules and generated sitemap.
- `assets/` — resume, logo, images, audio.

Generated output (do not edit by hand): `index.html`, `projects/index.html`,
`projects/<slug>/index.html`, `blog/index.html`, `blog/<slug>/index.html`,
`system-design/index.html`, `system-design/<slug>/index.html`.

## Build

```powershell
node build.js
```

Run after any change to `script.js`, `styles.css` or `afrin-portfolio.html`. Each generated
page gets its own `<title>`, description, canonical URL, Open Graph/Twitter tags and JSON-LD.

## Run locally

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/>. Routes are served as real files, so open them with a
trailing slash (e.g. `/projects/hectic-lab/`).
