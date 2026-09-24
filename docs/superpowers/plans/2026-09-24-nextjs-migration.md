# Next.js Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace Codarivu static HTML/CSS/JS with Next.js App Router + TypeScript + MDX static export, preserving design and all three routes.

**Architecture:** App Router pages (`/`, `/blogs`, `/blogs/[slug]`) with shared root layout (layout, grain/shapes, Nav, next/font Inter). Blog content lives in `content/posts/*.mdx` with YAML frontmatter parsed by `gray-matter`; MDX rendered via `@next/mdx` + remark frontmatter plugins. `output: 'export'` → `out/`. Home keeps cursor glow + parallax as one client island; Explore smooth-scrolls to `#tools`. Legacy `index.html`/`index.css`/`blog.css`/`script.js`/`blogs/` deleted after verified port.

**Tech Stack:** Next.js 15 (App Router), TypeScript, `@next/mdx`, `gray-matter`, `remark-frontmatter`, `remark-mdx-frontmatter`, `next/font/google` Inter, CSS (globals.css merge of existing styles). No Tailwind.

**Testing:** No test framework — `npm run build` must pass export; manual route walk on `out/` via static server; responsive audit.

**Spec:** `docs/superpowers/specs/2026-09-24-nextjs-migration-design.md`

---

## File Structure

| File | Responsibility |
|---|---|
| `package.json`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`, `.gitignore` | Scaffold, export config, MDX plugins |
| `app/globals.css` | Merged tokens + index.css + blog.css + polish (`:focus-visible`) |
| `app/layout.tsx` | Root layout: Inter font, metadata defaults, SiteBackground, Nav |
| `app/page.tsx` | Home server page |
| `app/not-found.tsx` | 404 |
| `app/blogs/page.tsx` | Blog index from post meta |
| `app/blogs/[slug]/page.tsx` | Post: generateStaticParams + generateMetadata + hero + MDX |
| `components/SiteBackground.tsx` | grain + floating shapes |
| `components/Nav.tsx` | sticky nav, `usePathname` active |
| `components/HomeEffects.tsx` | client: cursor glow + parallax |
| `components/ExploreButton.tsx` | client: smooth scroll `#tools` |
| `components/BlogCard.tsx` | featured + ghost |
| `components/mdx.tsx` | QA, Callout, Capabilities, Takeaways, SceneFigure |
| `lib/posts.ts` | gray-matter read of `content/posts` |
| `content/posts/ai-agents.mdx` | first post |
| `mdx-components.tsx` | Next MDX component map |
| `TEMPLATE.md` | rewritten for MDX |
| Delete after Task 6 | `index.html`, `index.css`, `blog.css`, `script.js`, `blogs/` |

---

### Task 1: Scaffold Next.js project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `next-env.d.ts`
- Modify: `.gitignore`

- [ ] **Step 1: Write `package.json`**

```json
{
  "name": "codarivu",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@next/mdx": "^15.3.0",
    "@mdx-js/loader": "^3.1.0",
    "@mdx-js/react": "^3.1.0",
    "gray-matter": "^4.0.3",
    "next": "^15.3.0",
    "react": "^19.1.0",
    "react-dom": "^19.1.0",
    "remark-frontmatter": "^5.0.0",
    "remark-mdx-frontmatter": "^5.2.0"
  },
  "devDependencies": {
    "@types/node": "^22.14.0",
    "@types/react": "^19.1.0",
    "@types/react-dom": "^19.1.0",
    "typescript": "^5.8.0"
  }
}
```

- [ ] **Step 2: Write `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules", "out"]
}
```

- [ ] **Step 3: Write `next.config.ts`**

```ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }]],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
```

- [ ] **Step 4: Write `next-env.d.ts`**

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/api-reference/config/typescript for more information.
```

- [ ] **Step 5: Update `.gitignore`**

Full file:

```
.superpowers/
node_modules/
.next/
out/
*.tsbuildinfo
next-env.d.ts.bak
```

(Keep tracking `next-env.d.ts` itself — only ignore bak.)

- [ ] **Step 6: Install and verify Next boots**

Run:
```
npm install
```
Expected: lockfile created, no peer dependency errors.

Then:
```
npx next --version
```
Expected: `next/<version>` printed.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json tsconfig.json next.config.ts next-env.d.ts .gitignore
git commit -m "chore: scaffold Next.js app with MDX and static export"
```

---

### Task 2: globals.css, layout, background, Nav

**Files:**
- Create: `app/globals.css`, `app/layout.tsx`, `components/SiteBackground.tsx`, `components/Nav.tsx`
- Source for CSS: copy `index.css` then append `blog.css` body + polish

- [ ] **Step 1: Create `app/globals.css`**

Concatenate exactly:
1. Full content of current `index.css` (lines 1–553)
2. Blank line + `/* ===== blog + nav (from blog.css) ===== */`
3. Full content of `blog.css` **except** remove its first comment line (`/* Codarivu blog... tokens */`)
4. Append polish block at end:

```css
/* ===== focus-visible polish ===== */
a:focus-visible,
button:focus-visible {
    outline: 2px solid var(--highlight-color);
    outline-offset: 3px;
}

.blog-card:focus-visible {
    outline: 2px solid var(--highlight-color);
    outline-offset: 3px;
}
```

Also in merged file, ensure `body` sets `font-family: var(--font-inter, 'Inter'), -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;` — replace hard-coded `'Inter'` only in `body { font-family: ... }` so next/font variable applies. Leave `.cta-button` `font-family: 'Inter', sans-serif` as-is (fallback OK).

- [ ] **Step 2: Create `components/SiteBackground.tsx`**

```tsx
export default function SiteBackground() {
  return (
    <>
      <div className="grain-overlay" />
      <div className="floating-shapes">
        <div className="shape shape-1" />
        <div className="shape shape-2" />
        <div className="shape shape-3" />
        <div className="shape shape-4" />
      </div>
    </>
  );
}
```

- [ ] **Step 3: Create `components/Nav.tsx`**

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const onBlogs = pathname === "/blogs" || pathname.startsWith("/blogs/");

  return (
    <nav className="site-nav" aria-label="Primary">
      <Link className="nav-logo" href="/">
        Codarivu
      </Link>
      <ul className="nav-links">
        <li>
          <Link href="/#tools">Tools</Link>
        </li>
        <li>
          <Link href="/blogs" className={onBlogs ? "active" : undefined}>
            Blogs
          </Link>
        </li>
      </ul>
    </nav>
  );
}
```

- [ ] **Step 4: Create `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SiteBackground from "@/components/SiteBackground";
import Nav from "@/components/Nav";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Codarivu — Beyond 0s and 1s",
    template: "%s | Codarivu",
  },
  description:
    "Explore the cutting edge of AI, technology, and digital innovation. Dive into curated articles, insights, and resources that decode complex concepts.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SiteBackground />
        <Nav />
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Verify layout compiles with placeholder home**

Temporarily create minimal `app/page.tsx` if missing:

```tsx
export default function HomePage() {
  return (
    <main className="container">
      <div className="content">
        <h1 className="logo">Codarivu</h1>
      </div>
    </main>
  );
}
```

Run: `npm run build`
Expected: build succeeds (export to `out/`), or fails only because `app/blogs` missing — if so, create empty stubs in later tasks and continue; prefer full build green at Task 6.

- [ ] **Step 6: Commit**

```bash
git add app/globals.css app/layout.tsx app/page.tsx components/SiteBackground.tsx components/Nav.tsx
git commit -m "feat: root layout, global styles, nav, background"
```

---

### Task 3: Home page + client effects

**Files:**
- Modify/Replace: `app/page.tsx`
- Create: `components/HomeEffects.tsx`, `components/ExploreButton.tsx`

- [ ] **Step 1: Create `components/ExploreButton.tsx`**

```tsx
"use client";

export default function ExploreButton() {
  function onClick() {
    document.getElementById("tools")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button type="button" className="cta-button" id="exploreBtn" onClick={onClick}>
      <span>Explore Now</span>
      <svg
        className="arrow-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M5 12H19M19 12L12 5M19 12L12 19"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
```

- [ ] **Step 2: Create `components/HomeEffects.tsx`**

```tsx
"use client";

import { useEffect } from "react";

export default function HomeEffects() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const glow = document.createElement("div");
    glow.style.cssText = [
      "position:fixed",
      "width:300px",
      "height:300px",
      "border-radius:50%",
      "background:radial-gradient(circle, rgba(102,126,234,0.15) 0%, transparent 70%)",
      "pointer-events:none",
      "z-index:9999",
      "transform:translate(-50%,-50%)",
      "transition:opacity 0.3s ease",
      "opacity:0",
    ].join(";");
    document.body.appendChild(glow);

    let mouseX = 0;
    let mouseY = 0;
    let currentX = 0;
    let currentY = 0;
    let raf = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      glow.style.opacity = "1";
    };
    const onMouseLeave = () => {
      glow.style.opacity = "0";
    };
    const animate = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;
      glow.style.left = `${currentX}px`;
      glow.style.top = `${currentY}px`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const onParallax = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth;
      const my = e.clientY / window.innerHeight;
      document.querySelectorAll<HTMLElement>(".shape").forEach((shape, index) => {
        const speed = (index + 1) * 10;
        shape.style.transform = `translate(${(mx - 0.5) * speed}px, ${(my - 0.5) * speed}px)`;
      });
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mousemove", onParallax);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mousemove", onParallax);
      glow.remove();
    };
  }, []);

  return null;
}
```

- [ ] **Step 3: Write full `app/page.tsx`**

Port all sections from `index.html` body (logo, tagline, description, cta-row, tools, scroll-indicator) with root-absolute/external links:

```tsx
import Link from "next/link";
import ExploreButton from "@/components/ExploreButton";
import HomeEffects from "@/components/HomeEffects";

export default function HomePage() {
  return (
    <>
      <HomeEffects />
      <main className="container">
        <div className="content">
          <div className="logo-container">
            <h1 className="logo">Codarivu</h1>
            <div className="logo-underline" />
          </div>

          <p className="tagline">Beyond 0s and 1s</p>

          <div className="description">
            <p>
              Welcome to <span className="highlight">Codarivu</span> — the space where
              intelligence goes beyond 0s and 1s. Here, we explore the cutting edge of{" "}
              <span className="highlight">AI</span>,{" "}
              <span className="highlight">technology</span>, and{" "}
              <span className="highlight">digital innovation</span>.
            </p>
            <p>
              Dive into curated articles, insights, and resources that decode complex
              concepts and bring the latest advancements in AI and tech right to your
              fingertips.
            </p>
            <p>
              Whether you&apos;re a tech enthusiast, a professional, or a curious mind,
              Codarivu is your hub for learning, exploring, and staying ahead in the world
              of intelligent technology.
            </p>
          </div>

          <div className="cta-container">
            <div className="cta-row">
              <ExploreButton />
              <Link href="/blogs" className="cta-button-outline">
                <span>Read Blog</span>
                <svg
                  className="arrow-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>

          <div className="tools-section" id="tools">
            <h2 className="tools-title">Featured Tools</h2>
            <div className="tools-grid">
              <a
                href="https://json-powerhouse.codarivu.com"
                target="_blank"
                rel="noopener noreferrer"
                className="tool-card"
              >
                <div className="tool-card-glow" />
                <div className="tool-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="tool-name">JSON PowerHouse</h3>
                <p className="tool-description">
                  Convert, validate &amp; transform JSON with powerful tools and generators
                </p>
                <div className="tool-link-arrow">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 17L17 7M17 7H7M17 7V17"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>

              <a
                href="https://marketplace.visualstudio.com/items?itemName=arjayabalan.json-powerhouse-vscode"
                target="_blank"
                rel="noopener noreferrer"
                className="tool-card"
              >
                <div className="tool-card-glow" />
                <div className="tool-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M16 3L8 3C6.89543 3 6 3.89543 6 5V19C6 20.1046 6.89543 21 8 21H16C17.1046 21 18 20.1046 18 19V5C18 3.89543 17.1046 3 16 3Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 7H15M9 11H15M9 15H13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="tool-name">VS Code Extension</h3>
                <p className="tool-description">
                  Boost your productivity with intelligent code tools right in your editor
                </p>
                <div className="tool-link-arrow">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M7 17L17 7M17 7H7M17 7V17"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>
            </div>
          </div>

          <div className="scroll-indicator">
            <div className="mouse">
              <div className="wheel" />
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
```

- [ ] **Step 4: Verify**

Run `npm run dev`, open `http://localhost:3000/`.
Check: nav sticky; Explore scrolls to tools; Read Blog → `/blogs` (404 stub until Task 4/5 OK for dev); cursor glow + parallax; no console errors from null `#exploreBtn`.

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx components/ExploreButton.tsx components/HomeEffects.tsx
git commit -m "feat: home page with scroll CTA and client effects"
```

---

### Task 4: Posts lib + MDX content + blog components

**Files:**
- Create: `lib/posts.ts`, `content/posts/ai-agents.mdx`, `components/BlogCard.tsx`, `components/mdx.tsx`, `mdx-components.tsx`

- [ ] **Step 1: Create `lib/posts.ts`**

```ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  displayDate: string;
  readTime: string;
  excerpt: string;
};

const postsDir = path.join(process.cwd(), "content/posts");

function parseFile(filename: string): PostMeta | null {
  if (!filename.endsWith(".mdx")) return null;
  const raw = fs.readFileSync(path.join(postsDir, filename), "utf8");
  const { data } = matter(raw);
  const slug = filename.replace(/\.mdx$/, "");
  return {
    slug,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    category: String(data.category ?? "Blog"),
    date: String(data.date ?? ""),
    displayDate: String(data.displayDate ?? data.date ?? ""),
    readTime: String(data.readTime ?? ""),
    excerpt: String(data.excerpt ?? data.description ?? ""),
  };
}

export function getAllPostMeta(): PostMeta[] {
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir)
    .map(parseFile)
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostMeta(slug: string): PostMeta | null {
  const file = path.join(postsDir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  return parseFile(`${slug}.mdx`);
}

export function getPostSlugs(): string[] {
  return getAllPostMeta().map((p) => p.slug);
}
```

- [ ] **Step 2: Create `content/posts/ai-agents.mdx`**

Frontmatter + full hybrid body (port from `blogs/ai-agents/index.html`; scene placement: architecture figure **after second Q&A** per polish):

```mdx
---
title: "AI Agents Explained: What They Are and How They Work"
description: "What AI agents are, how the plan-act-observe loop works, what they can do today, how to build one, and their limits — in plain language Q&A."
category: "AI Agents"
date: "2026-09-23"
displayDate: "Sep 23, 2026"
readTime: "3 min read"
slug: "ai-agents"
excerpt: "From chatbots that answer to agents that plan, act, and iterate — a plain-language tour of the loop behind modern AI agents, what they can do today, how to build one, and where they still fail."
---

<p className="post-intro">
  AI agents are everywhere in 2026 — writing code, triaging inboxes, booking
  travel, running research. Unlike a chatbot that only answers, an agent{" "}
  <strong>decides, acts, and checks its own work</strong>.
  This post breaks the idea into plain questions: what an agent is, the loop
  that powers it, what it can do today, how you build one, and where it still
  fails.
</p>

<QA q="What is an AI agent?">
  <p>
    An AI agent is a system that uses a model to pursue a goal through{" "}
    <strong>multiple steps</strong> — not just one reply. It decides what to
    do next, uses tools when needed, reads the outcome, and continues until
    the goal is met or it asks for help.
  </p>
  <Callout label="Chatbot vs agent">
    A chatbot answers a prompt. An agent takes a task (&quot;fix this failing
    test&quot;), plans, edits files, runs the tests, and iterates until green.
  </Callout>
</QA>

<QA q="How do agents actually work?">
  <p>
    Three pieces cooperate: an <strong>LLM brain</strong> that reasons and
    chooses actions, <strong>tools</strong> (browser, shell, APIs, files) that
    touch the real world, and <strong>memory</strong> that carries context
    across steps. The runtime runs a loop — plan, act, observe — feeding
    each observation back to the model until the goal is done.
  </p>
</QA>

<figure className="scene-figure">
  <svg viewBox="0 0 640 300" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="200" y="20" width="240" height="70" rx="14" fill="rgba(240,147,251,0.1)" stroke="#f093fb" strokeWidth="2"/>
    <text x="320" y="50" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif">LLM brain</text>
    <text x="320" y="72" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">reasoning + decisions</text>
    <path d="M320 98 V130" stroke="#667eea" strokeWidth="2"/>
    <polygon points="315,130 320,142 325,130" fill="#667eea"/>
    <rect x="200" y="145" width="240" height="70" rx="14" fill="rgba(102,126,234,0.12)" stroke="#667eea" strokeWidth="2"/>
    <text x="320" y="175" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="600" fontFamily="Inter, sans-serif">Agent core</text>
    <text x="320" y="197" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">plan → act → observe</text>
    <path d="M200 180 H120" stroke="#667eea" strokeWidth="2"/>
    <polygon points="120,175 108,180 120,185" fill="#667eea"/>
    <rect x="20" y="150" width="88" height="60" rx="12" fill="rgba(115,75,162,0.15)" stroke="#764ba2" strokeWidth="2"/>
    <text x="64" y="185" textAnchor="middle" fill="#f093fb" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">Memory</text>
    <path d="M440 180 H520" stroke="#f5576c" strokeWidth="2"/>
    <polygon points="520,175 532,180 520,185" fill="#f5576c"/>
    <rect x="534" y="140" width="90" height="80" rx="12" fill="rgba(245,87,108,0.12)" stroke="#f5576c" strokeWidth="2"/>
    <text x="579" y="168" textAnchor="middle" fill="#f5576c" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif">Tools</text>
    <text x="579" y="188" textAnchor="middle" fill="#b4b4c8" fontSize="10" fontFamily="Inter, sans-serif">browser · code</text>
    <text x="579" y="204" textAnchor="middle" fill="#b4b4c8" fontSize="10" fontFamily="Inter, sans-serif">APIs · files</text>
    <text x="320" y="270" textAnchor="middle" fill="#b4b4c8" fontSize="13" fontFamily="Inter, sans-serif">The agent core wires reasoning to memory and real-world tools.</text>
  </svg>
  <figcaption>Agent architecture: LLM brain, core loop, memory, and tools</figcaption>
</figure>

<QA q="What can agents do today?">
  <p>Practical wins in 2026 cluster around three areas:</p>
  <div className="capability-row">
    <span className="capability-chip">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M8 6L3 12L8 18M16 6L21 12L16 18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      Coding
    </span>
    <span className="capability-chip">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="11" cy="11" r="7" strokeWidth="2"/>
        <path d="M20 20L16 16" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      Research
    </span>
    <span className="capability-chip">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M4 6H20M4 12H20M4 18H14" strokeWidth="2" strokeLinecap="round"/>
      </svg>
      Automation
    </span>
  </div>
  <p>
    <strong>Coding:</strong> open a failing test, edit code, rerun, repeat.{" "}
    <strong>Research:</strong> search, read sources, synthesize a brief with links.{" "}
    <strong>Automation:</strong> classify tickets, draft replies, update systems
    — with human approval gates.
  </p>
</QA>

<QA q="How do you build one?">
  <p>Start small — a useful agent is a tight loop, not a framework maze:</p>
  <ol>
    <li><strong>Define the goal and tools.</strong> Name the outcome; expose only the tools it needs (search, file I/O, one API).</li>
    <li><strong>Wire the loop.</strong> Prompt → model → tool call → result → model again, until done or blocked.</li>
    <li><strong>Add memory.</strong> Keep a running transcript; summarize long runs so context fits.</li>
    <li><strong>Set guardrails.</strong> Cap steps and spend; require approval for destructive actions; log every tool call.</li>
    <li><strong>Evaluate.</strong> Run a fixed task suite; only promote changes that keep success rate steady.</li>
  </ol>
</QA>

<QA q="What are the limits and risks?">
  <p>
    Agents can <strong>hallucinate</strong> tool inputs, loop on a wrong plan,
    or burn <strong>cost and time</strong> on open-ended tasks. Unsupervised
    write access is a safety problem: prefer scoped permissions, dry runs, and
    human gates on irreversible actions. Treat agent output like a junior
    teammate&apos;s draft — review before it ships.
  </p>
</QA>

<Takeaways
  items={[
    { strong: "Agent ≠ chatbot.", rest: " Multi-step loop toward a goal, not a single reply." },
    { strong: "Master the loop.", rest: " Plan → act → observe is the whole mental model." },
    { strong: "Build tiny first.", rest: " Few tools, hard caps, full logs beat big frameworks." },
    { strong: "Keep humans in charge.", rest: " Review output; gate destructive actions." },
  ]}
/>
```

- [ ] **Step 3: Create `components/mdx.tsx`**

```tsx
import type { ReactNode } from "react";

export function QA({ q, children }: { q: string; children: ReactNode }) {
  return (
    <section className="qa-block">
      <h2 className="qa-question">
        <span className="q-icon" aria-hidden="true">?</span>
        {q}
      </h2>
      <div className="qa-answer">{children}</div>
    </section>
  );
}

export function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="callout">
      <span className="callout-label">{label}</span>
      <p>{children}</p>
    </div>
  );
}

export type TakeawayItem = { strong: string; rest: string };

export function Takeaways({ items }: { items: TakeawayItem[] }) {
  return (
    <section className="takeaways" aria-labelledby="takeaways-title">
      <h2 className="takeaways-title" id="takeaways-title">
        Key takeaways
      </h2>
      <div className="takeaway-grid">
        {items.map((item, i) => (
          <div className="takeaway-card" key={item.strong}>
            <span className="takeaway-num" aria-hidden="true">{i + 1}</span>
            <p>
              <strong>{item.strong}</strong>
              {item.rest}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Create `mdx-components.tsx` (repo root)**

```tsx
import type { MDXComponents } from "mdx/types";
import { QA, Callout, Takeaways } from "@/components/mdx";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    QA,
    Callout,
    Takeaways,
  };
}
```

- [ ] **Step 5: Create `components/BlogCard.tsx`**

```tsx
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M5 12H19M19 12L12 5M19 12L12 19"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeaturedCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blogs/${post.slug}`} className="blog-card featured">
      <div className="card-body">
        <span className="category-pill">{post.category}</span>
        <span className="card-meta">
          <time dateTime={post.date}>{post.displayDate}</time> · {post.readTime}
        </span>
        <h2 className="card-title">{post.title}</h2>
        <p className="card-excerpt">{post.excerpt}</p>
        <span className="card-cta">
          Read article
          <Arrow />
        </span>
      </div>
      <div className="card-thumb" aria-hidden="true">
        <svg viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="50" width="52" height="40" rx="8" fill="rgba(102,126,234,0.15)" stroke="#667eea" strokeWidth="2"/>
          <text x="38" y="74" textAnchor="middle" fill="#b4b4c8" fontSize="11" fontFamily="Inter, sans-serif">User</text>
          <path d="M66 70 H82" stroke="#667eea" strokeWidth="2" strokeDasharray="4 3"/>
          <polygon points="82,65 92,70 82,75" fill="#667eea"/>
          <rect x="94" y="40" width="56" height="60" rx="10" fill="rgba(245,87,108,0.12)" stroke="#f5576c" strokeWidth="2"/>
          <circle cx="122" cy="60" r="10" stroke="#f5576c" strokeWidth="2"/>
          <text x="122" y="86" textAnchor="middle" fill="#f5576c" fontSize="10" fontFamily="Inter, sans-serif">Agent</text>
          <path d="M152 70 H168" stroke="#f093fb" strokeWidth="2"/>
          <rect x="168" y="52" width="40" height="36" rx="6" fill="rgba(115,75,162,0.2)" stroke="#764ba2" strokeWidth="2"/>
          <text x="188" y="74" textAnchor="middle" fill="#f093fb" fontSize="9" fontFamily="Inter, sans-serif">Tools</text>
          <path d="M122 40 V22" stroke="#f093fb" strokeWidth="2" strokeDasharray="3 3"/>
          <rect x="96" y="6" width="52" height="20" rx="6" fill="rgba(240,147,251,0.1)" stroke="#f093fb" strokeWidth="1.5"/>
          <text x="122" y="19" textAnchor="middle" fill="#f093fb" fontSize="9" fontFamily="Inter, sans-serif">LLM</text>
        </svg>
      </div>
    </Link>
  );
}

export function GhostCard({ hint }: { hint: string }) {
  return (
    <div className="blog-card ghost">
      <span className="ghost-label">Coming soon</span>
      <span className="ghost-hint">{hint}</span>
    </div>
  );
}
```

- [ ] **Step 6: Commit**

```bash
git add lib/posts.ts content/posts/ai-agents.mdx components/mdx.tsx components/BlogCard.tsx mdx-components.tsx
git commit -m "feat: MDX post content, post meta lib, blog cards, MDX components"
```

---

### Task 5: Blog index + post route + 404

**Files:**
- Create: `app/blogs/page.tsx`, `app/blogs/[slug]/page.tsx`, `app/not-found.tsx`

- [ ] **Step 1: Create `app/blogs/page.tsx`**

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostMeta } from "@/lib/posts";
import { FeaturedCard, GhostCard } from "@/components/BlogCard";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles from Codarivu on AI agents, tools, and building beyond 0s and 1s.",
};

const GHOST_HINTS = [
  "Next deep-dive on AI tooling",
  "Notes from the build",
];

export default function BlogsPage() {
  const posts = getAllPostMeta();
  const featured = posts[0];
  const ghostCount = Math.max(0, 3 - posts.length);

  return (
    <div className="blog-page">
      <main>
        <header className="blog-hero">
          <h1>Blog</h1>
          <p className="tagline">Beyond 0s and 1s</p>
          <div className="description">
            <p>
              Insights on <span className="highlight">AI agents</span>, developer{" "}
              <span className="highlight">tools</span>, and what it means to keep{" "}
              <span className="highlight">building</span> — written for curious minds.
            </p>
          </div>
        </header>

        <section className="blog-grid" aria-label="Posts">
          {featured ? <FeaturedCard post={featured} /> : null}
          {posts.slice(1, 3).map((p) => (
            <FeaturedCard key={p.slug} post={p} />
          ))}
          {Array.from({ length: ghostCount }).map((_, i) => (
            <GhostCard key={i} hint={GHOST_HINTS[i % GHOST_HINTS.length]} />
          ))}
          {posts.length === 0 ? (
            <GhostCard hint={GHOST_HINTS[0]} />
          ) : null}
        </section>
      </main>

      <footer className="blog-footer">
        <Link href="/">← Back to Codarivu home</Link>
      </footer>
    </div>
  );
}
```

- [ ] **Step 2: Create `app/blogs/[slug]/page.tsx`**

MDX registry map (static export requires enumerable imports — no fully dynamic fs import of MDX body):

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostMeta, getPostSlugs } from "@/lib/posts";
import type { MDXRemoteProps } from "next-mdx-remote";
import { MDXRemote } from "next-mdx-remote";
import * as AiAgents from "@/content/posts/ai-agents.mdx";
import { QA, Callout, Takeaways } from "@/components/mdx";

// NOTE: next-mdx-remote NOT used — @next/mdx default export components:
const REGISTRY: Record<string, React.ComponentType> = {
  "ai-agents": AiAgents.default,
};

const MDX_COMPONENTS = { QA, Callout, Takeaways };

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostMeta(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.description,
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = getPostMeta(slug);
  const Component = REGISTRY[slug];

  if (!post || !Component) notFound();

  const Body = Component;

  return (
    <div className="post-page">
      <main>
        <header className="post-hero">
          <span className="category-pill">{post.category}</span>
          <h1>{post.title}</h1>
          <p className="post-meta">
            <time dateTime={post.date}>{post.displayDate}</time> · {post.readTime}
          </p>
          <div className="hero-illustration" aria-hidden="true">
            <svg viewBox="0 0 640 260" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="40" y="90" width="140" height="80" rx="16" fill="rgba(102,126,234,0.12)" stroke="#667eea" strokeWidth="2"/>
              <text x="110" y="125" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Plan</text>
              <text x="110" y="150" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">set goals, pick steps</text>
              <path d="M188 130 C220 130 230 70 270 70" stroke="#667eea" strokeWidth="2.5" fill="none"/>
              <polygon points="270,65 282,70 270,78" fill="#667eea"/>
              <rect x="290" y="30" width="140" height="80" rx="16" fill="rgba(245,87,108,0.12)" stroke="#f5576c" strokeWidth="2"/>
              <text x="360" y="65" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Act</text>
              <text x="360" y="90" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">call tools, write code</text>
              <path d="M438 70 C480 70 500 130 530 130" stroke="#f093fb" strokeWidth="2.5" fill="none"/>
              <polygon points="530,125 542,130 530,138" fill="#f093fb"/>
              <rect x="460" y="90" width="140" height="80" rx="16" fill="rgba(115,75,162,0.15)" stroke="#764ba2" strokeWidth="2"/>
              <text x="530" y="125" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="600" fontFamily="Inter, sans-serif">Observe</text>
              <text x="530" y="150" textAnchor="middle" fill="#b4b4c8" fontSize="12" fontFamily="Inter, sans-serif">read the result</text>
              <path d="M530 178 C530 230 110 230 110 178" stroke="#667eea" strokeWidth="2" strokeDasharray="6 5" fill="none"/>
              <polygon points="105,186 110,174 118,184" fill="#667eea"/>
              <text x="320" y="248" textAnchor="middle" fill="#b4b4c8" fontSize="13" fontFamily="Inter, sans-serif">repeat until goal met</text>
              <circle cx="360" cy="130" r="28" fill="rgba(10,10,15,0.85)" stroke="#667eea" strokeWidth="2"/>
              <text x="360" y="136" textAnchor="middle" fill="#667eea" fontSize="14" fontWeight="700" fontFamily="Inter, sans-serif">LLM</text>
              <path d="M360 102 V110" stroke="#667eea" strokeWidth="2"/>
              <path d="M360 150 V158" stroke="#667eea" strokeWidth="2"/>
            </svg>
          </div>
        </header>

        <article className="post-content">
          <Body />
          <div className="post-close">
            <Link href="/blogs">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              More articles on the blog
            </Link>
          </div>
        </article>
      </main>

      <footer className="blog-footer">
        <Link href="/">← Back to Codarivu home</Link>
      </footer>
    </div>
  );
}
```

**Fix imports before running:** remove unused `MDXRemote` / `MDXRemoteProps` imports (left as note — final file must NOT import `next-mdx-remote`). Correct import block:

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostMeta, getPostSlugs } from "@/lib/posts";
import * as AiAgents from "@/content/posts/ai-agents.mdx";
```

and drop `const MDX_COMPONENTS` if unused. Keep `REGISTRY` + `QA/Callout/Takeaways` only if MDX file uses those globals via `useMDXComponents` (Next wires `mdx-components.tsx` automatically — registry default export is enough).

- [ ] **Step 3: Create `app/not-found.tsx`**

```tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container">
      <div className="content">
        <p className="tagline">404</p>
        <h1 className="logo">Lost in the void</h1>
        <div className="description">
          <p>This page does not exist — or wandered off the loop.</p>
        </div>
        <div className="cta-container">
          <div className="cta-row">
            <Link href="/" className="cta-button">
              Back home
            </Link>
            <Link href="/blogs" className="cta-button-outline">
              Read Blog
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Build**

Run: `npm run build`
Expected: success; `out/index.html`, `out/blogs/index.html`, `out/blogs/ai-agents/index.html`, `out/404.html` present.

If MDX frontmatter parse errors: confirm remark plugins in `next.config.ts` and `pageExtensions` includes `mdx`.

- [ ] **Step 5: Commit**

```bash
git add app/blogs app/not-found.tsx
git commit -m "feat: blog index, dynamic MDX post route, 404"
```

---

### Task 6: Delete legacy static files + rewrite TEMPLATE.md

**Files:**
- Delete: `index.html`, `index.css`, `blog.css`, `script.js`, `blogs/index.html`, `blogs/ai-agents/index.html` (and empty `blogs/` dirs)
- Rewrite: `TEMPLATE.md`

- [ ] **Step 1: Confirm Next build green before delete**

Run: `npm run build`
Expected: exit 0.

- [ ] **Step 2: Delete legacy**

```powershell
Remove-Item index.html, index.css, blog.css, script.js -Force
Remove-Item -Recurse blogs -Force
```

- [ ] **Step 3: Rewrite `TEMPLATE.md`**

Full file:

````markdown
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
import NewPost from "@/content/posts/<slug>.mdx";
// REGISTRY["<slug>"] = NewPost.default  (or named export per @next/mdx output)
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
slug: "<slug>"            # matches filename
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
````

- [ ] **Step 4: Rebuild + smoke**

```
npm run build
```
Expected: 0; no imports resolving deleted files (`grep -r "index.css\|script.js\|blogs/" app components lib` → no stale refs).

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "refactor: remove legacy static site, rewrite TEMPLATE for MDX"
```

---

### Task 7: End-to-end verification

**Files:** verify only; fix if defects

- [ ] **Step 1: Production build + export**

```
npm run build
```
Expected: exit 0; `out/` contains `index.html`, `blogs/index.html`, `blogs/ai-agents/index.html`, `404.html`.

- [ ] **Step 2: Serve `out/` and walk routes**

```
npx --yes serve -l 8080 out
```

| URL | Pass |
|---|---|
| `/` | 200; site-nav, cta-button-outline, id=tools |
| `/blogs/` | 200; blog-card featured; link to ai-agents |
| `/blogs/ai-agents/` | 200; qa-block ×5; takeaway-card ×4 |
| `/nope/` | 404 page |

Use `Invoke-WebRequest` for status + content markers.

- [ ] **Step 3: Behavior audit**

- Home: Explore scrolls to `#tools`; glow/parallax (manual browser)
- Nav: Blogs active only on `/blogs*`
- Links: no `../` relative leftovers in built HTML (`Select-String out/**/*.html -Pattern 'href="\.\./'` → empty or only intentional)
- Responsive: 375/768 no h-scroll (manual or CSS audit)

- [ ] **Step 4: Fix defects if any; commit**

```bash
git add -A
git commit -m "fix: Next migration verification defects"
```

Skip if clean.

---

## Self-Review (completed)

1. **Spec coverage:** scaffold+export (T1) · layout/font/background/nav/pathname (T2) · home+effects+explore scroll, no ripple (T3) · MDX frontmatter+gray-matter lib+components (T4) · routes+metadata+404+ghosts+time datetime+scene after Q2 in MDX (T5) · legacy delete+TEMPLATE rewrite (T6) · manual E2E (T7) · polish focus-visible in globals (T2). Spec §Out of scope respected.
2. **Placeholder scan:** no TBD; T5 Step 2 includes corrected import block explicitly (no vague “fix imports”).
3. **Type consistency:** `PostMeta` fields match frontmatter keys (`displayDate`, `readTime`, `excerpt`); `QA`/`Callout`/`Takeaways` props match MDX usage; `REGISTRY` keys = slugs; CSS classes unchanged from static site.
