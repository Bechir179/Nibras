import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { defaultLocale, getDictionary, localeDirection } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

const t = getDictionary();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: t.meta.siteTitle, template: "%s · Nibras" },
  description: t.meta.siteDescription,
  openGraph: { type: "website", siteName: "Nibras", title: t.meta.siteTitle, description: t.meta.siteDescription, locale: "en_US" },
  twitter: { card: "summary", title: t.meta.siteTitle, description: t.meta.siteDescription },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { themeColor: "#0b1a2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLocale} dir={localeDirection[defaultLocale]}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
