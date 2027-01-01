import type { Metadata } from "next";
import Link from "next/link";
import AgeGate from "@/components/AgeGate";
import "./globals.css";

export const metadata: Metadata = {
  // Prototype with sample data only: keep out of search indexes until real,
  // verified listings are published. Remove this when launching for real.
  robots: { index: false, follow: false },
  title: "Japan Adult Venue Guide for Foreigners (Prototype)",
  description:
    "English-first guide to adult entertainment venues in Japan: which venues accept foreign customers, English support, ID requirements and prices — with verification dates and sources.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AgeGate />
        <header className="site-header">
          <Link href="/" className="logo">Japan Venue Guide <span>外国人向け風俗情報</span></Link>
          <nav>
            <Link href="/#cities">Cities</Link>
            <Link href="/#categories">Categories</Link>
            <Link href="/#venues">Venues</Link>
            <Link href="/guide">First-time guide</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <p>18+ only. Prototype — sample listings only; no real venue is listed or endorsed yet.</p>
          <p className="muted">Always confirm foreigner acceptance, total price and ID requirements with the venue&apos;s official source before visiting.</p>
        </footer>
      </body>
    </html>
  );
}
