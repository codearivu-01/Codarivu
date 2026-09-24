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
  metadataBase: new URL("https://codarivu.com"),
  title: {
    default: "Codarivu — Beyond 0s and 1s",
    template: "%s | Codarivu",
  },
  description:
    "Explore the cutting edge of AI, technology, and digital innovation. Dive into curated articles, insights, and resources that decode complex concepts.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "Codarivu",
    title: "Codarivu — Beyond 0s and 1s",
    description:
      "Explore the cutting edge of AI, technology, and digital innovation. Dive into curated articles, insights, and resources that decode complex concepts.",
    url: "/",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Codarivu — Beyond 0s and 1s",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codarivu — Beyond 0s and 1s",
    description:
      "Explore the cutting edge of AI, technology, and digital innovation. Dive into curated articles, insights, and resources that decode complex concepts.",
    images: ["/og.png"],
  },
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
