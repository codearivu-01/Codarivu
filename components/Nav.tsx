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
