import type { Metadata } from "next";
import { site } from "@/config/site";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const fullTitle = title === site.name ? `${site.name} — ${site.tagline}` : `${title} | ${site.name}`;
  const canonicalUrl = site.url ? `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH !== undefined ? `${path.replace(/\/$/, "")}/` : path}` : undefined;

  return {
    title: fullTitle,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
    openGraph: {
      title: fullTitle,
      description,
      siteName: site.name,
      type: "website",
      locale: "en",
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    description: site.description,
    email: site.email,
    ...(site.url ? { url: site.url } : {}),
    areaServed: "Worldwide",
    serviceType: ["Branding", "Website Design and Development", "Digital Marketing"],
  };
}
