import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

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
