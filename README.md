# VYRO Studio - Free Open-Source Design Studio Website Template

[![Download the complete source](https://img.shields.io/badge/Download-Complete_Source_Code-111111?style=flat-square&logo=github)](https://github.com/jawadcraft/vyro-design-studio-template/archive/refs/heads/main.zip)
Prefer to browse the code? [Open the repository](https://github.com/jawadcraft/vyro-design-studio-template).
> **Full documentation:** [docs.jawadiftikhar.com/docs/vyro.html](https://docs.jawadiftikhar.com/docs/vyro.html) - setup, customisation, deployment and connecting real data.

A free, open-source, multipage website template for creative studios, agencies and freelancers.
Static HTML5 + Tailwind CSS + vanilla JavaScript: no framework, no build step, no bundler.
Responsive from 360px to 1920px, WCAG-minded, SEO-ready and deployed on GitHub Pages.

[![Live Demo](https://img.shields.io/badge/Live_Demo-jawadiftikhar--dev.github.io-C5A880)](https://vyro.jawadiftikhar.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-121212)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-121212)](https://vyro.jawadiftikhar.com/)

- **Live demo:** https://vyro.jawadiftikhar.com/
- **Source code:** https://github.com/jawadcraft/vyro-design-studio-template
- **Author:** [Jawad Iftikhar](https://www.jawadiftikhar.com)

## What is inside

| Feature | Detail |
| --- | --- |
| 13 pages | Landing, Studio, Services, Work, Journal index, Journal article, Careers, Contact, Privacy, Terms, Accessibility, 404 |
| Design system | Champagne gold accents, Playfair Display + Plus Jakarta Sans, border-led editorial layout |
| Interactive modules | Blueprint lab, 3D prism, acoustics lab, diagnostics terminal, cost calculator, testimonial exhibit, filters, search, drawers, dialogs |
| Responsive | Fluid at 360, 390, 768, 1024, 1280, 1440 and 1920px; no horizontal overflow |
| Accessibility | Skip links, landmarks, keyboard-operable widgets, focus management, AA contrast tokens, reduced-motion support |
| SEO | Unique titles/descriptions, Open Graph + Twitter meta, JSON-LD structured data, `robots.txt`, `sitemap.xml` |
| Performance | Self-hosted variable fonts, deferred icons, paused background timers, IntersectionObserver reveals |
| Theme | Light "alabaster" and dark "obsidian" modes, persisted between pages |

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: hero, manifesto teaser, selected archives, signature labs, showreel, testimonials, cost calculator, terminal, newsletter, contact CTA |
| `studio.html` | About the studio: philosophy, stats, founders, process, pillars, typography spec, global studios |
| `services.html` | Four capability practices, tech stack, telemetry, schemas, client portal, engagement tiers, retainer, FAQ |
| `pricing.html` | Investment tiers, partnership retainers, comparison matrix and pricing FAQ |
| `work.html` | Portfolio archive with category filters and a case-study drawer |
| `blog-archive.html` | Journal index with category filters and text search |
| `blog.html` | Journal article template |
| `careers.html` | Culture, open roles and the application dialog |
| `contact.html` | Brief form, direct channels, offices, brief planner, quick answers |
| `privacy.html` / `terms.html` / `accessibility.html` | Governance documents |
| `404.html` | Not-found page |

## Project structure

```
assets/            WebP imagery, showreel video, SVG favicon
assets/fonts/      Self-hosted variable fonts (SIL OFL)
assets/archive/     Project imagery for the archive entries
scripts/
  config.js        Tailwind theme mapped to CSS variables
  core.js          Shared data catalogs + module registry
  modules.js       Interactive modules (each no-ops when its markup is absent)
  filters.js       Journal filter/search
  integrations.js  Article extras (code copy, payload telemetry)
styles/
  design-system.css  Theme tokens, primitives, accessibility defaults
  fonts.css          Local @font-face declarations
  main.css           CSS 3D cube geometry
tools/audit.js     Structural QA (duplicate ids, dead links, landmarks)
sitemap.xml        All indexable pages
robots.txt         Crawl rules + sitemap reference
```

## Run locally

Open `index.html` directly, or serve the folder:

```sh
npx serve .
# or
python -m http.server
```

## Quality checks

```sh
node tools/audit.js .
```

Checks duplicate ids, dead internal links and anchors, missing landmarks, heading counts and meta basics on every page.

## Customize

- Colors and type live in `styles/design-system.css` (`--bg-color`, `--accent`, `--accent-ink`, ...) and `scripts/config.js`.
- Content is plain HTML - edit each page directly.
- Replace the imagery in `assets/` with your own brand assets.
- Update `sitemap.xml` and the `robots.txt` sitemap URL when you deploy to your own domain.

## Deploy

The site is static, so GitHub Pages works out of the box: push to `main`, then
**Settings -> Pages -> Deploy from a branch -> main / (root)**. No build step required.

## Want a fully customized website?

This template is a starting point. If you want it tailored to your brand - or a completely
custom website with premium design and full integrations - hire the developer:

- **Contact:** [jawadiftikhar.com#contact](https://www.jawadiftikhar.com#contact)
- **Email:** [hello@jawadiftikhar.com](mailto:hello@jawadiftikhar.com)
- **WhatsApp:** [+92 307 6987496](https://wa.me/923076987496)
- **All projects:** [jawadiftikhar.com/projects](https://www.jawadiftikhar.com/projects)

## License & credits

Code licensed under the [MIT License](LICENSE). Fonts, imagery and icon credits are
documented in [ASSET-LICENSES.md](ASSET-LICENSES.md).

---

## License and asset ownership

The source code is MIT licensed - see [LICENSE](LICENSE).

All custom resources - imagery, brand marks, editorial content and other original assets - are the property of VYRO Studio and are licensed by [Jawad Iftikhar](https://www.jawadiftikhar.com). They are not covered by the MIT license and may not be reused without written permission.
