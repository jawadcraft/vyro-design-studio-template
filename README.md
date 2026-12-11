# VYRO Design Studio

A multipage marketing site for VYRO, a fictional digital engineering and design studio.
Built as static HTML, CSS and vanilla JavaScript with Tailwind (Play CDN). No framework,
no build step, no bundler.

## Pages

| File | Purpose |
| --- | --- |
| `index.html` | Landing page: manifesto, interactive labs, services, portfolio, estimator, pricing, FAQ, careers preview, journal preview, contact |
| `studio.html` | About the studio: philosophy, stats, founders, process, global studios |
| `services.html` | Four capability practices, engagement tiers, FAQ |
| `work.html` | Portfolio archive with category filters and a case-study drawer |
| `blog-archive.html` | Journal index with category filters and text search |
| `blog.html` | Journal article template |
| `careers.html` | Culture, open roles and the application dialog |
| `contact.html` | Brief form, direct channels, offices, quick answers |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of engagement |
| `accessibility.html` | Accessibility statement |
| `404.html` | Not-found page |

## Structure

```
assets/      WebP imagery, the showreel video and the local SVG favicon
scripts/
  config.js       Tailwind theme mapping to CSS variables
  core.js         Shared data catalogs + module registry
  modules.js      All interactive modules (registered per page element)
  filters.js      Journal filter/search (archive page only)
  integrations.js Article page extras (code copy, payload telemetry)
styles/
  design-system.css  Theme tokens, shared primitives, a11y defaults
  main.css           CSS 3D cube geometry
tools/
  audit.js        Structural QA: duplicate ids, dead links/anchors, heading and landmark checks
```

### How the scripts fit together

`core.js` exposes shared data through `window.__VYRO`, then `modules.js` registers each
interaction in a `ModuleRegistry`. Every module starts by querying its own DOM elements
and returns early when they are absent, so the same scripts can be loaded on every page.

### Structural audit

Run the quick QA script after editing pages:

```sh
node tools/audit.js .
```

## Running locally

Open `index.html` directly, or serve the folder with any static server, for example:

```sh
npx serve .
# or
python -m http.server
```

## Conventions

- Brand tokens live in `design-system.css` (`--bg-color`, `--accent`, `--accent-ink`, ...).
- Small champagne text uses `--accent-ink` for AA contrast on light surfaces.
- Every page includes a skip link, one `<main>` landmark and a shared header/footer.
- Interactive widgets must be keyboard operable; `prefers-reduced-motion` is honored.
- External links use `rel="noopener"`.
