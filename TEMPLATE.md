# Blog Post Template — Codarivu

Structure for every new post: **hybrid Q&A** (intro → questions → takeaways).
Copy `blogs/ai-agents/index.html` as the starting skeleton.

## 1. Place the file

```
blogs/<slug>/index.html
```

Slug: lowercase, hyphens (`ai-agents`, `json-tips`). URL becomes `/blogs/<slug>/`.

Relative paths (depth 2 — copy exactly):

```html
<link rel="stylesheet" href="../../index.css">
<link rel="stylesheet" href="../../blog.css">
...
<a class="nav-logo" href="../../index.html">Codarivu</a>
<li><a href="../../index.html#tools">Tools</a></li>
<li><a href="../" class="active">Blogs</a></li>
...
<a href="../../index.html">← Back to Codarivu home</a>
```

## 2. Metadata (head + hero)

| Field | Where | Rule |
|---|---|---|
| title | `<title>` | `Post Title — Codarivu Blog` |
| description | meta | 120–160 chars, concrete promise |
| category | `.category-pill` | 1–2 words, uppercase via CSS |
| date | `.post-meta` | e.g. `Sep 23, 2026` |
| read-time | `.post-meta` | honest estimate (~200 wpm) |
| slug | folder name | lowercase-hyphen |

## 3. Intro hook (`p.post-intro`)

~100 words. Why now → what reader gets → how post is organized. Bold the core promise once.

## 4. Q&A blocks

```html
<section class="qa-block">
  <h2 class="qa-question">
    <span class="q-icon" aria-hidden="true">?</span>
    Concrete, benefit-led question
  </h2>
  <div class="qa-answer">
    <p>Direct answer in first sentence. Then detail, example, or list.</p>
  </div>
</section>
```

**Question phrasing rules**
- Real question a reader would type or think
- Specific, not vague ("How do agents actually work?" not "Overview")
- 3–7 Q&A blocks per post

**Answer rules**
- First sentence = the answer (skimmable)
- Then why/how/example
- Use `.callout` for contrast pairs (A vs B)
- Use `<ol>` for procedures
- Use `.capability-row` / `.capability-chip` for short enumerations

## 5. Illustrations (mixed style)

**Rule:** max **one scene diagram per ~2 Q&A sections**. Every question gets `.q-icon` (built into the Q&A sample above). `.section-icon-title .mini-icon` only for optional major section headers — not on questions.

- Hero scene: `.hero-illustration` — concepts, loops, flows
- Mid-post scene: `.scene-figure` + `<figcaption>`
- All SVG **inline**, colors from theme: `#667eea`, `#764ba2`, `#f093fb`, `#f5576c`, text `#ffffff` / `#b4b4c8`
- No external image files
- `viewBox` on every SVG; `width: 100%` handled by CSS

## 6. Takeaways (3–5 cards)

```html
<section class="takeaways" aria-labelledby="takeaways-title">
  <h2 class="takeaways-title" id="takeaways-title">Key takeaways</h2>
  <div class="takeaway-grid">
    <div class="takeaway-card">
      <span class="takeaway-num">1</span>
      <p><strong>Imperative headline.</strong> Supporting clause.</p>
    </div>
  </div>
</section>
```

One action/insight per card. Strong first phrase.

## 7. Close + index card

Post end: `.post-close` link → `../` (blog index).

Add to `blogs/index.html` — new featured card (move previous featured down or leave as list grows):

```html
<a href="<slug>/" class="blog-card featured">
  <div class="card-body">
    <span class="category-pill">Category</span>
    <span class="card-meta">Date · N min read</span>
    <h2 class="card-title">Title</h2>
    <p class="card-excerpt">2–3 sentence excerpt (meta description source).</p>
    <span class="card-cta">Read article
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </div>
  <div class="card-thumb" aria-hidden="true"><!-- small scene SVG --></div>
</a>
```

## 8. Pre-publish checklist

- [ ] Static server: page loads at `/blogs/<slug>/`
- [ ] Nav + footer links correct (depth 2)
- [ ] 3–7 Q&A blocks, answers lead with the answer
- [ ] ≤1 scene per 2 Q's; q-icon every Q, mini-icon only major headers
- [ ] 3–5 takeaways
- [ ] Mobile 375px: SVGs scale, chips wrap, no horizontal scroll
- [ ] Index card added; meta description matches excerpt
- [ ] Commit: `feat: <slug> blog post`
