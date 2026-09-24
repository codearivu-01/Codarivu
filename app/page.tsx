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
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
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
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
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
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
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
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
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
