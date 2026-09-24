# Codarivu Next.js Migration — Design Spec

**Date:** 2026-09-24
**Status:** Approved
**Replaces architecture in:** `docs/superpowers/specs/2026-09-23-blog-design.md` (static HTML)

## Goal

Migrate Codarivu from plain HTML/CSS/JS to a Next.js App Router project with TypeScript and MDX blog content, preserving visual design, improving SEO/authoring, and deleting legacy static pages.

## Decisions (user-approved)

| Decision | Choice |
|---|---|
| Blog content | MDX (`@next/mdx` + `gray-matter`) |
| Migration shape | Full replace — delete root `index.html`, `blogs/*.html`, `script.js` after port |
| Visual design | Parity + polish (same language, fix nits) |
| Language / router | TypeScript + App Router |
| Home JS effects | Keep cursor glow + parallax; drop ripple, console.log, redundant keyboard handler |
| Explore button | Smooth-scroll to `#tools` on home |
| MDX wiring | `@next/mdx` + `gray-matter` (official loader path) |
| Deploy | `output: 'export'` static HTML to `out/` |
| Legacy files | Delete old HTML/CSS/JS; rewrite `TEMPLATE.md` for MDX |
| Structure | Approach A: `app/blogs/[slug]/page.tsx` + `content/posts/*.mdx` + `generateStaticParams` |

## Architecture

```
package.json, next.config.ts, tsconfig.json, next-env.d.ts, .gitignore (+node_modules, .next, out)
app/
  layout.tsx              # root: next/font Inter, SiteBackground, Nav, metadata defaults
  globals.css             # merged index.css + blog.css (tokens first)
  page.tsx                # home (server component)
  not-found.tsx           # styled 404
  blogs/
    page.tsx              # blog index from post metadata
    [slug]/page.tsx       # MDX post; generateStaticParams + generateMetadata
content/posts/
  ai-agents.mdx           # frontmatter + hybrid Q&A body
components/
  Nav.tsx                 # sticky nav; active via usePathname()
  SiteBackground.tsx      # grain-overlay + floating-shapes
  HomeEffects.tsx         # "use client": cursor glow + parallax only
  BlogCard.tsx            # featured + ghost variants
  PostBody.tsx            # MDX component map (or mdx-components.tsx)
TEMPLATE.md               # rewritten MDX authoring guide
```

- Deleted after verified port: `index.html`, `index.css`, `blog.css`, `script.js`, `blogs/` (static).
- Route map: `/` ← index.html · `/blogs` ← blogs/index.html · `/blogs/ai-agents` ← blogs/ai-agents/index.html · folder routes already match App Router.
- All internal links root-absolute with `next/link`: `/`, `/blogs`, `/blogs/ai-agents`, `/#tools`.

## Components

### Root layout
- `next/font/google` Inter (weights 300/400/600/700) — replaces per-page Google Fonts `<link>`.
- `SiteBackground` (grain z1, shapes z0) + `Nav` before children; content stacking preserved (main z2).
- Base `metadata`: title template `%s | Codarivu`, description, openGraph basics.
- Single `globals.css` import: `:root` tokens first, then resets, then nav/blog rules. Keep `html { scroll-padding-top: 70px }`.

### Nav
- Shared; links `/` (logo), `/#tools`, `/blogs`.
- Active state: `usePathname()` — `/blogs*` marks Blogs active. No hardcoded `active` on home.
- Client component (pathname hook) or server + client split — implementer choice, one file.

### Home (`app/page.tsx`)
- Server component renders hero, description, CTA row, tools grid, scroll indicator.
- Explore Now: button calls smooth scroll to `#tools` (client handler in small inline client child or HomeEffects with guard). No ripple, no console.log.
- Read Blog: `Link` → `/blogs`.
- `HomeEffects`: `"use client"` — cursor glow (`pointer:fine`), parallax on `.shape` via mousemove; no DOMContentLoaded; no explore logic unless chosen there.
- External tool cards unchanged (`target="_blank" rel="noopener noreferrer"`).

### Blog index (`app/blogs/page.tsx`)
- Read all posts from `content/posts` at build time (server): frontmatter → featured card + optional ghosts when <3 posts.
- Wrapper className equivalent of old `blog-page` (e.g. `<div className="blog-page">`) so main padding CSS applies.
- Featured card: category, `<time>`, title, excerpt, thumb SVG (from MDX export or static map), link `/blogs/[slug]`.
- Ghosts: two "Coming soon" until post count fills.

### Post route (`app/blogs/[slug]/page.tsx`)
- `generateStaticParams` from `content/posts` filenames.
- `generateMetadata` from frontmatter (title, description).
- Wrapper `post-page` class on main container.
- Hero: pill, h1, meta, hero scene SVG.
- Body: MDX compiled with component map (`h2` questions keep `qa-question` markup via wrapper or custom heading; `Callout`, chips, takeaways, `SceneFigure`).
- Post body content lives in MDX file; takeaways/callout as MDX components.
- Close link `/blogs`; footer home link `/`.
- Missing slug → `notFound()`.

### MDX content model
Frontmatter (gray-matter):

```yaml
title: string
description: string        # meta + used for excerpt fallback
category: string
date: YYYY-MM-DD
readTime: string           # e.g. "3 min read"
slug: string               # matches filename
excerpt: string
```

Body: intro paragraph → optional scene components → 5 Q&A sections → takeaways → close handled by page shell.

Component map (in `mdx-components.tsx` or PostBody): map semantic/MDX elements to existing class structure (`qa-block`, `callout`, `capability-*`, `takeaway-*`, `scene-figure`). Inline SVGs may remain in MDX.

### 404
- `not-found.tsx`: dark theme, gradient title, link home + blogs.

## Polish (parity +)

- Nav markup order consistent: grain → shapes → nav in layout.
- `:focus-visible` outlines on `.blog-card`, `.cta-button`, `.cta-button-outline`, nav links.
- `<time datetime={date}>` on all date displays.
- Architecture scene diagram placed after second Q&A (fix static-era placement nit).
- Decorative SVGs `aria-hidden="true"` (sweep during port).
- `.section-icon-title` CSS kept only if used by MDX map; else leave for future per TEMPLATE (either documented or removed — implementer documents choice in TEMPLATE).

## Error handling

- Unknown slug → `notFound()` → styled 404.
- MDX parse/build errors fail `next build` (desired for export).
- HomeEffects null-guards (`#tools`, shapes).
- Export forbids server-only APIs — none used (no cookies/headers/dynamic fetch).

## Testing

No test framework in repo — manual verification:

1. `npm run build` — must succeed with `output: 'export'` (no type errors).
2. `npx serve out` (or `python -m http.server` against `out/`):
   - `/`, `/blogs`, `/blogs/ai-agents` → 200 + content markers (nav, featured, 5 qa blocks)
   - unknown path → 404 page
   - `/blog.css` N/A — assets hashed under `/_next/`
3. Link audit: internal hrefs are root-absolute and resolve; external tool links unchanged.
4. Home: cursor glow (mouse), parallax, Explore scrolls to tools, Read Blog navigates.
5. Responsive 375px / 768px: no horizontal scroll, cards stack, nav usable.
6. `git status` — legacy files deleted, no `node_modules`/`.next`/`out` committed.

## Out of scope

- Redesign / new pages (About, etc.), RSS, sitemap automation (optional later), comments, CMS, i18n, server deployment, automated unit/e2e test suites, content beyond migrating `ai-agents` post.
