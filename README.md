# Afrin's Portfolio

A personal portfolio website showcasing projects, experience, education, achievements, and blog entries.

## Project files

- `afrin-portfolio.html` - shell template (structure); not served, `build.js` reads it
- `styles.css` - layout, themes, and responsive styling
- `script.js` - portfolio content, routes, and interactive behavior
- `build.js` - prerenders the per-route pages and the sitemap from `script.js`
- `index.html`, `projects/<slug>/index.html`, `blog/`, `blog/<slug>/` - generated, one page per route
- `assets/images/` - profile, project, and achievement images
- `assets/logo.png` - site icon (favicon)
- `robots.txt` - search engine crawl rules
- `sitemap.xml` - generated sitemap for search engines

## Build

`script.js` holds all content and the view functions. After editing it, regenerate the
per-route pages (each project, each blog post, the blog index, the home page) and the sitemap:

```powershell
node build.js
```

This writes `index.html`, `projects/<slug>/index.html`, `blog/index.html`,
`blog/<slug>/index.html` and `sitemap.xml`, each with its own `<title>`, description,
canonical URL, Open Graph/Twitter tags and JSON-LD.

## Run locally

From this folder, start a local web server:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000/> in a browser.
