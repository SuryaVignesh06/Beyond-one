import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { getPrimaryNav, site } from "@/config/site";
import { buildOrganizationJsonLd, createPageMetadata } from "@/lib/seo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-studio",
  display: "swap",
  weight: "variable",
});

export const metadata: Metadata = createPageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = getPrimaryNav();
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" data-scroll-behavior="smooth" className={sans.variable}>
      <body id="top" className="flex min-h-screen flex-col bg-canvas text-ink">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Header siteName={site.name} navItems={navItems} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
