"use strict";
/* Prerenders per-route pages from script.js so every project, blog post and
   system design study is a real, indexable, shareable URL with its own <head>.
   Run: node build.js
   Generated: index.html, blog/index.html, blog/<slug>/index.html,
   projects/<slug>/index.html, system-design/index.html,
   system-design/<slug>/index.html, sitemap.xml. afrin-portfolio.html is the shell
   template that this script reads (it is not served). */
const fs = require("fs");
const path = require("path");
const { DATA, homeView, projectsView, projectView, blogView, postView, designListView, designView, leetcodeView, esc } = require("./script.js");

const ROOT = __dirname;
const ORIGIN = "https://afrin-dev.vercel.app";
const SHELL = fs.readFileSync(path.join(ROOT, "afrin-portfolio.html"), "utf8");
const MONTHS = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
const num = i => String(i + 1).padStart(2, "0");
const normPath = p => p.replace(/\/afrin-portfolio\.html$/, "/").replace(/\/index\.html$/, "/");
const put = (s, needle, value) => s.replace(needle, () => value);

const PERSON = {
  "@context": "https://schema.org", "@type": "Person", name: "Afrin S.", url: ORIGIN + "/",
  jobTitle: "Full-Stack Developer",
  description: "Full-stack developer working with Python, Django, REST APIs and React, based in Trivandrum, Kerala.",
  email: "mailto:afrinz2004@gmail.com",
  address: { "@type": "PostalAddress", addressLocality: "Trivandrum", addressRegion: "Kerala", addressCountry: "IN" },
  sameAs: ["https://github.com/afrinz1", "https://www.linkedin.com/in/afrinzero1/"],
  knowsAbout: ["Python", "Django", "Django REST Framework", "React", "TypeScript", "PostgreSQL", "REST APIs"]
};

function isoMonth(s) {
  const m = /^([A-Za-z]{3})\s+(\d{4})$/.exec(String(s || "").trim());
  return m && MONTHS[m[1]] ? m[2] + "-" + MONTHS[m[1]] : null;
}
function renderNav(nav, here) {
  return nav.map((n, i) => {
    let cur = "";
    if (!n.scroll && here) {
      try { const u = new URL(n.href, ORIGIN); if (normPath(u.pathname) + u.hash === here) cur = ' aria-current="true"'; } catch (_) {}
    }
    return `<li><a href="${n.href || "#"}"${n.scroll ? ` data-scroll="${n.scroll}"` : ""}${cur}><b>${num(i)}</b>${esc(n.label)}</a></li>`;
  }).join("");
}
function renderQuickLinks() {
  return DATA.quickLinks.map(l => {
    const ext = /^https?:/i.test(l.href) || /\.pdf$/i.test(l.href);
    return `<a href="${esc(l.href)}"${ext ? ' target="_blank" rel="noopener noreferrer"' : ' rel="noopener"'}>${esc(l.label)}</a>`;
  }).join("");
}
function head(m) {
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.desc)}">
<link rel="canonical" href="${m.url}">
<meta name="theme-color" content="#F7F6F2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1D1D1B" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="${m.ogType || "website"}">
<meta property="og:site_name" content="Afrin S.">
<meta property="og:title" content="${esc(m.title)}">
<meta property="og:description" content="${esc(m.desc)}">
<meta property="og:url" content="${m.url}">
<meta property="og:image" content="${m.image}">
<meta property="og:image:alt" content="${esc(m.imageAlt || "Afrin S.")}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(m.title)}">
<meta name="twitter:description" content="${esc(m.desc)}">
<meta name="twitter:image" content="${m.image}">
<link rel="icon" href="/assets/logo.png" type="image/png" sizes="512x512">
<link rel="apple-touch-icon" href="/assets/logo.png">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400&family=Newsreader:ital,opsz,wght@1,6..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/styles.css">
<script type="application/ld+json">
${JSON.stringify(m.jsonld)}
</script>
</head>`;
}
function page(m) {
  const route = normPath(new URL(m.url).pathname) + (m.url.indexOf("#") > -1 ? m.url.slice(m.url.indexOf("#")) : "");
  let html = SHELL;
  html = put(html, /<head>[\s\S]*?<\/head>/, head(m));
  html = put(html, '<div class="wrap" id="content"></div>', `<div class="wrap" id="content">${m.content}</div>`);
  html = put(html, '<ol id="nav"></ol>', `<ol id="nav">${renderNav(m.nav, route)}</ol>`);
  html = put(html, '<p id="now"></p>', `<p id="now">${esc(DATA.now)}</p>`);
  html = put(html, '<div class="qlinks" id="qlinks"></div>', `<div class="qlinks" id="qlinks">${renderQuickLinks()}</div>`);
  if (!m.home) html = put(html, '<div class="loader"', '<div class="loader" style="display:none"');
  return html;
}
function write(rel, contents) {
  const abs = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(abs), { recursive: true });
  fs.writeFileSync(abs, contents);
  console.log("wrote " + rel);
}

/* ---------- Home ---------- */
const home = homeView();
write("index.html", page({
  url: ORIGIN + "/", title: home.title, desc: home.desc, image: ORIGIN + home.image,
  ogType: "website", jsonld: PERSON, nav: home.nav, content: home.html, home: true
}));

/* ---------- Projects index ---------- */
const projects = projectsView();
write(path.join("projects", "index.html"), page({
  url: ORIGIN + "/projects/", title: projects.title, desc: projects.desc, image: ORIGIN + projects.image, ogType: "website",
  jsonld: {
    "@context": "https://schema.org", "@type": "CollectionPage", name: "Projects — Afrin S.",
    description: projects.desc, url: ORIGIN + "/projects/",
    author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" },
    hasPart: DATA.projects.map(p => ({
      "@type": "CreativeWork", name: p.title, description: p.text, url: ORIGIN + "/projects/" + p.slug + "/"
    }))
  },
  nav: projects.nav, content: projects.html
}));

/* ---------- Projects ---------- */
DATA.projects.forEach(p => {
  const v = projectView(p), url = ORIGIN + "/projects/" + p.slug + "/";
  write(path.join("projects", p.slug, "index.html"), page({
    url, title: v.title, desc: v.desc, image: ORIGIN + v.image, ogType: "website",
    jsonld: {
      "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: v.desc, url,
      genre: p.kind, keywords: p.stack, image: ORIGIN + v.image,
      author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" }
    },
    nav: v.nav, content: v.html
  }));
});

/* ---------- Blog index ---------- */
const blog = blogView();
write(path.join("blog", "index.html"), page({
  url: ORIGIN + "/blog/", title: blog.title, desc: blog.desc, image: ORIGIN + blog.image, ogType: "website",
  jsonld: {
    "@context": "https://schema.org", "@type": "Blog", name: "Afrin S. — Blog", description: blog.desc,
    url: ORIGIN + "/blog/", author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" },
    blogPost: DATA.blog.map(p => Object.assign({
      "@type": "BlogPosting", headline: p.title, description: p.summary, url: ORIGIN + "/blog/" + p.slug + "/"
    }, isoMonth(p.date) ? { datePublished: isoMonth(p.date) } : {}))
  },
  nav: blog.nav, content: blog.html
}));

/* ---------- Blog posts ---------- */
DATA.blog.forEach(p => {
  const v = postView(p), url = ORIGIN + "/blog/" + p.slug + "/", iso = isoMonth(p.date);
  write(path.join("blog", p.slug, "index.html"), page({
    url, title: v.title, desc: v.desc, image: ORIGIN + v.image, ogType: "article",
    jsonld: Object.assign({
      "@context": "https://schema.org", "@type": "BlogPosting", headline: p.title, description: p.summary,
      url, mainEntityOfPage: url,
      author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" },
      publisher: { "@type": "Person", name: "Afrin S." },
      image: ORIGIN + "/assets/logo.png"
    }, iso ? { datePublished: iso } : {}),
    nav: v.nav, content: v.html
  }));
});

/* ---------- System design ---------- */
const design = designListView();
write(path.join("system-design", "index.html"), page({
  url: ORIGIN + "/system-design/", title: design.title, desc: design.desc, image: ORIGIN + design.image, ogType: "website",
  jsonld: {
    "@context": "https://schema.org", "@type": "CollectionPage", name: "System design — Afrin S.",
    description: design.desc, url: ORIGIN + "/system-design/",
    author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" }
  },
  nav: design.nav, content: design.html
}));
DATA.systemDesign.forEach(p => {
  const v = designView(p), url = ORIGIN + "/system-design/" + p.slug + "/";
  write(path.join("system-design", p.slug, "index.html"), page({
    url, title: v.title, desc: v.desc, image: ORIGIN + v.image, ogType: "article",
    jsonld: {
      "@context": "https://schema.org", "@type": "TechArticle", headline: p.title, description: v.desc, url,
      mainEntityOfPage: url, author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" }
    },
    nav: v.nav, content: v.html
  }));
});

/* ---------- LeetCode ---------- */
const leetcode = leetcodeView();
write(path.join("leetcode", "index.html"), page({
  url: ORIGIN + "/leetcode/", title: leetcode.title, desc: leetcode.desc, image: ORIGIN + leetcode.image, ogType: "website",
  jsonld: {
    "@context": "https://schema.org", "@type": "WebPage", name: "LeetCode — Afrin S.",
    description: leetcode.desc, url: ORIGIN + "/leetcode/",
    author: { "@type": "Person", name: "Afrin S.", url: ORIGIN + "/" }
  },
  nav: leetcode.nav, content: leetcode.html
}));

/* ---------- Sitemap ---------- */
const urls = [{ loc: "/", pri: "1.0" }, { loc: "/projects/", pri: "0.8" }, { loc: "/blog/", pri: "0.8" }, { loc: "/system-design/", pri: "0.8" }, { loc: "/leetcode/", pri: "0.6" }]
  .concat(DATA.projects.map(p => ({ loc: "/projects/" + p.slug + "/", pri: "0.8" })))
  .concat(DATA.blog.map(p => ({ loc: "/blog/" + p.slug + "/", pri: "0.6" })))
  .concat(DATA.systemDesign.map(p => ({ loc: "/system-design/" + p.slug + "/", pri: "0.6" })));
const today = new Date().toISOString().slice(0, 10);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url>
    <loc>${ORIGIN}${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.pri}</priority>
  </url>`).join("\n")}
</urlset>
`);
