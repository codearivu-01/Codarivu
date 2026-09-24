# Blog Post Template — Codarivu (Next.js + MDX)

Structure: **hybrid Q&A** (intro → questions → takeaways).
Skeleton: copy `content/posts/ai-agents.mdx`.

## 1. Place the file

```
content/posts/<slug>.mdx
```

Slug: lowercase-hyphen. URL: `/blogs/<slug>/` (auto via `generateStaticParams`).

Add to registry in `app/blogs/[slug]/page.tsx`:

```tsx
import * as NewPost from "@/content/posts/<slug>.mdx";
// REGISTRY["<slug>"] = NewPost.default
```

## 2. Frontmatter

```yaml
---
title: "Post Title"
description: "120–160 chars, concrete promise"
category: "AI Agents"
date: "YYYY-MM-DD"
displayDate: "Mon D, YYYY"
readTime: "N min read"    # honest ~200 wpm
slug: "<slug>"            # optional; ignored — filename wins (lib/posts.ts)
excerpt: "2–3 sentences for index card"
---
```

## 3. Intro

First block: `<p className="post-intro">…</p>` — ~100 words, bold promise once.

## 4. Q&A

```mdx
<QA q="Concrete, benefit-led question">
  <p>Direct answer first sentence. Then detail.</p>
  <Callout label="Contrast label">Optional A vs B.</Callout>
</QA>
```

Rules: 3–7 QA blocks; answers lead with the answer; `<ol>` for procedures; capability chips as raw markup with `capability-row` / `capability-chip` classes.

## 5. Illustrations

- Max ~1 scene per 2 QAs; `figure.scene-figure` + `figcaption`
- Hero scene lives in `app/blogs/[slug]/page.tsx` hero (shared) or per-post later
- Inline SVG only; colors `#667eea` `#764ba2` `#f093fb` `#f5576c`
- `strokeWidth` / `textAnchor` (JSX attrs), not HTML `stroke-width`
- `.section-icon-title` CSS reserved/unused for now

## 6. Takeaways

```mdx
<Takeaways
  items={[
    { strong: "Imperative headline.", rest: " Supporting clause." },
  ]}
/>
```

3–5 items.

## 7. Index card

Automatic — `lib/posts.ts` reads frontmatter. Featured = newest by `date`. Ghosts fill remaining slots up to 3 cards.

## 8. Checklist

- [ ] `npm run build` passes
- [ ] `/blogs/` shows new card; `/blogs/<slug>/` renders
- [ ] 3–7 QA; ≤1 scene / 2 Qs; 3–5 takeaways
- [ ] 375px: no horizontal scroll
- [ ] Registry entry added
- [ ] Commit: `feat: <slug> blog post`
