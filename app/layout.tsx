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
  openGraph: {
    type: "website",
    siteName: "Codarivu",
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
