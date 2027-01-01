import type { Metadata } from "next";
import AgeGate from "@/components/AgeGate";
import { SiteFooter, SiteHeader } from "@/components/Chrome";
import { I18nProvider } from "@/lib/i18n";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Which venues accept foreign customers?`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "Japan adult venues foreigners",
    "foreigner friendly soapland Japan",
    "delivery health foreigners Japan",
    "Japan fuzoku guide English",
    "Tokyo Osaka Nagoya Fukuoka adult entertainment foreigners",
    "外国人 風俗 ガイド",
    "foreigner acceptance Japan venues",
  ],
  authors: [{ name: "guide.rxr.jp" }],
  creator: "guide.rxr.jp",
  publisher: "guide.rxr.jp",
  category: "adult entertainment guide",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
    locale: "en_US",
    alternateLocale: ["ja_JP", "zh_CN", "hi_IN", "vi_VN"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  other: {
    rating: "adult",
    "RTA-5042-1996-1400-1577-RTA": "RTA-5042-1996-1400-1577-RTA",
  },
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
