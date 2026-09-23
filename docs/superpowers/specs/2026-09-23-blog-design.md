# Codarivu Blog — Design Spec

**Date:** 2026-09-23
**Status:** Approved
**Route:** `/blogs` on codarivu.com

## Goal

Add a Blogs link to the Codarivu homepage, create a visually appealing `/blogs` index page matching the homepage design language, publish a first blog post about AI agents with illustrations, and provide a reusable hybrid Q&A structure template for future posts.

## Context

- Static site: `index.html`, `index.css`, `script.js`. No framework, no build step, no package.json.
- Design language: dark glassmorphism, Inter font, CSS custom properties, gradient orbs, grain overlay, inline SVG icons, `fadeInUp` entrances.
- Design tokens (`index.css`):
  - `--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
  - `--accent-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
  - `--dark-bg: #0a0a0f`, `--highlight-color: #667eea`, `--text-secondary: #b4b4c8`
- No existing nav, no blog code, no image assets.

## Decisions (user-approved)

| Decision | Choice |
|---|---|
| Content approach | Index page + full post + template guide |
| First post topic | AI agents (what they are, how they work, building them, limits) |
| Post format | Hybrid: short intro → Q&A blocks → takeaways |
| Illustration style | Mixed: small gradient SVG icons for sections + larger scene diagrams for key concepts |
| Homepage entry | Sticky top nav (Blogs link) **and** hero "Read Blog" CTA |
| URL structure | Folder routes: `blogs/index.html`, `blogs/<slug>/index.html` |
| Architecture | Pure static HTML/CSS (approach A); no JS data layer, no markdown pipeline |

## Architecture

```
index.html                    # edit: add nav + hero CTA
blogs/index.html              # new: blog index
blogs/ai-agents/index.html    # new: full post
blog.css                      # new: blog + shared nav styles
TEMPLATE.md                   # new: structure guide for future posts
```

- Shared design: both stylesheets linked (`index.css` + `blog.css`) so blog pages reuse existing tokens and grain/orb utilities; `blog.css` defines nav, blog cards, Q&A, takeaways.
- No JS required beyond existing `script.js` (loaded only if entrance animations desired on blog pages; optional).
- Paths relative: from `blogs/index.html` → `../index.css`, `../index.html`; from `blogs/ai-agents/index.html` → `../../index.css`.

## Components

### 1. Navigation (homepage + blog pages)

- Sticky top bar: translucent `rgba` background, `backdrop-filter: blur(10px)`, subtle border.
- Left: "Codarivu" wordmark → home (`index.html` or `../index.html`).
- Right: links — Tools (anchor to home tools section), Blogs (`blogs/` or `./`).
- Active state: `--highlight-color` text + underline glow.
- Mobile: simple wrap/row; no hamburger (only 2–3 links).

### 2. Homepage hero CTA

- Secondary outline button "Read Blog" beside existing Explore Now.
- Gradient border/accent using `--primary-gradient` / `--highlight-color`, matches existing button radius and spacing.
- Links to `blogs/`.

### 3. Blog index (`/blogs`)

- Hero mirrors homepage: floating gradient shapes, grain overlay, large "Blog" title, tagline about AI, tools, and building beyond 0s and 1s.
- Featured post card for AI Agents:
  - Category pill (e.g. "AI Agents")
  - Date + read time
  - Title + excerpt
  - Illustration thumbnail (inline SVG scene, mixed style)
  - Arrow/CTA → `ai-agents/`
  - Card style matches `.tool-card`: glass bg, `border-radius: 20px`, hover glow.
- Two "Coming soon" ghost cards (placeholder slots for future posts).
- Footer/return link to homepage.

### 4. Post page (`/blogs/ai-agents/`)

**Hero:** category pill, H1, meta row (date · read time), large scene illustration (plan → act → observe loop).

**Body flow (hybrid):**
1. Short intro (~100 words) — why agents matter now.
2. Scene diagram — plan → act → observe loop.
3. Q&A blocks (styled `h2` questions with `?` icon + gradient accent; prose answers; callout boxes/lists where useful).
4. Second scene diagram — agent + tools architecture (between Q&A groups).
5. Closing takeaways cards.
6. Related/close CTA → back to `/blogs`.

**Q&A outline for first post:**
- What is an AI agent? (+ chatbot-vs-agent callout)
- How do agents actually work? (LLM + tools + memory)
- What can agents do today? (coding, research, automation — small icons)
- How do you build one? (steps: define tools, agent loop, guardrails)
- What are the limits and risks? (hallucination, cost, safety)

**Takeaways:** 4 cards, one actionable point each.

**Illustration rules:** max one scene diagram per ~2 Q&A sections; small gradient SVG icon on major section headers only. All SVGs inline, stroke/fill using theme gradients (`#667eea`, `#764ba2`, `#f093fb`, `#f5576c`), no external image files.

**Responsive:** illustrations `max-width: 100%`; cards stack; nav wraps; readable measure ~65–75ch for prose.

### 5. Template guide (`TEMPLATE.md`)

Checklist for future posts:
1. Metadata: title, category, date, read-time, hero scene, slug.
2. Intro hook (~100 words).
3. Q&A block rules — question phrasing: concrete, benefit-led; answer: direct first sentence, then detail.
4. Illustration placement — scene max per 2 Q's; icons on major headers only.
5. Takeaways: 3–5 cards, one action each.
6. Close + link to index.
7. Index card metadata block (category, date, excerpt).
8. File placement: `blogs/<slug>/index.html` + relative asset paths depth note.

## Error handling / edge cases

- Relative path depth differs by page level — each page's links verified manually.
- No backend, no 404 handling (static host defaults).
- Empty state: "Coming soon" cards cover zero-future-post case.

## Testing

- Manual browser check: open `index.html`, `blogs/index.html`, `blogs/ai-agents/index.html` (local static server preferred for folder routes).
- Verify: nav links both directions, active states, hero CTA, featured card link, responsive widths (mobile/desktop), illustrations scale, fonts load.
- No automated test framework exists in repo — manual verification only.

## Out of scope

- CMS, markdown pipeline, client-side rendering, RSS, tags/categories filtering, comments, analytics.
