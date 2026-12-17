# Hongyi Jiang (蒋弘毅) — Personal Academic Homepage

Live URL: https://keil11.github.io/

A lightweight, dependency-free static academic homepage built for long-term maintenance on GitHub Pages.

## Directory Structure

```text
.
├── index.html          # Semantic HTML, SEO, Open Graph, JSON-LD & static OpenReview-ready fallback
├── favicon.svg         # Adaptive light/dark monogram favicon
├── robots.txt          # Search engine crawl rules
├── sitemap.xml         # Sitemap for search indexing
├── .nojekyll           # Direct static serving on GitHub Pages
├── data/
│   └── site-data.js    # Single source of truth for all EN/ZH content & sections
├── styles/
│   └── main.css        # Editorial academic typography, light/dark themes, responsive & print styles
├── js/
│   └── app.js          # Language toggle (EN default / ZH), theme switch, auto-hiding empty modules, lightbox
└── assets/             # Put avatar.jpg, cv.pdf, and assets/projects/* media here
```

## How to Update Content

All personal information, research experience, projects, publications, honors, and news live in `data/site-data.js`:

1. **Add Avatar**: Save photo to `assets/avatar.jpg` and set `profile.avatar = "assets/avatar.jpg"`.
2. **Add CV**: Save PDF to `assets/cv.pdf` and set `profile.cv.file = "assets/cv.pdf"`.
3. **Add Publications / Honors / News**: Add entries to `publications`, `honors`, or `news` arrays in `data/site-data.js`. Empty arrays are automatically hidden from both the page and navigation bar, and appear automatically once populated.
4. **Add Project Media**: Save images/videos under `assets/projects/` and add `{ type: "image" | "video", src: "...", caption: { en: "...", zh: "..." } }` into the project's `media` array.

## Local Preview

Run any static server in the repository root, for example:

```bash
npx serve .
```
