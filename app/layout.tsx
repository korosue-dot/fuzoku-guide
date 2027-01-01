import type { Metadata } from "next";
import AgeGate from "@/components/AgeGate";
import { SiteFooter, SiteHeader } from "@/components/Chrome";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "Japan Adult Venue Guide for Foreigners",
  description:
    "English-first guide to adult entertainment venues in Japan: which venues accept foreign customers, English support, ID requirements and prices — with verification dates and sources.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <I18nProvider>
          <AgeGate />
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </I18nProvider>
      </body>
    </html>
  );
}
