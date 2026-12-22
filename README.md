# sarika1205.github.io

Personal portfolio of **Sarika R** — projects, research, experience and certifications in one page.

**Live site:** https://sarika1205.github.io

## Overview

A hand-built static site with no framework and no build step. Sections:

- **Projects** — draggable project cards that open into a short write-up (problem, what was built, result, tech, live demo and repository links).
- **Research** — published and in-progress papers.
- **Journey** — a scroll-driven timeline of education and internships.
- **Wins** — certifications and awards.
- **Contact** — links and resume.

The site respects `prefers-reduced-motion` and adapts the timeline layout to narrow screens.

## Tech

| Layer | Choice |
|---|---|
| Markup / styling | Vanilla HTML and CSS |
| Behaviour | Vanilla JavaScript (single IIFE in `js/main.js`) |
| Animation | [GSAP 3](https://gsap.com) — ScrollTrigger, Draggable, InertiaPlugin, MotionPathPlugin |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Hosting | GitHub Pages |

GSAP and Lenis are loaded from the jsDelivr CDN in `index.html`; there are no npm dependencies.

## Project structure

```
.
├── index.html        # page markup and section skeletons
├── css/style.css     # all styles
├── js/main.js        # content data + rendering + animations
└── assets/
    └── favicon.svg
```

## Editing content

All content lives at the top of `js/main.js`; the page is rendered from these values.

| What | Where in `js/main.js` | Fields |
|---|---|---|
| TB paper link | `TB_PAPER_URL` constant | URL string |
| Resume link | `RESUME_URL` constant | URL string (repo-relative PDF or external link) |
| Projects | `projects` array | `name`, `one` (one-liner), `problem`, `built`, `result`, `tech[]`, `demo` (empty string shows "coming soon"), `link`, plus visual keys `art`, `c`, `star` |
| Journey timeline | `stops` array | `when`, `org`, `role`, `line`, `c`, `end` (last stop) |
| Certifications / awards | `medals` array | `e` (emoji), `tag`, `t` (title), `s` (issuer), `c`, `r1`, `r2` (colours) |

To add a project, copy an existing entry in `projects` and edit its fields; the card, its story view and animations are generated automatically.

## Local preview

Any static file server works, for example:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Deployment

The site is served by GitHub Pages from the `main` branch root. Pushing to `main` publishes the changes to https://sarika1205.github.io within a minute or two.
