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
