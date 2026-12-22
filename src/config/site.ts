import { hasApprovedProjects } from "@/content/projects";

export const site = {
  name: "Beyond One",
  tagline: "Creative Studio",
  email: "suryavignesh723rk@gmail.com",
  description:
    "Beyond One is a creative studio for brands ready to move forward. We create identities, websites and digital campaigns that work together.",
  url: process.env.SITE_URL
    ? process.env.SITE_URL.replace(/\/$/, "")
    : undefined,
  socials: [] as { label: string; href: string }[],
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export function getPrimaryNav(): NavItem[] {
  const items: NavItem[] = [{ label: "Services", href: "/services" }];
  if (hasApprovedProjects) {
    items.push({ label: "Work", href: "/work" });
  }
  items.push(
    { label: "About", href: "/about" },
    { label: "Process", href: "/#process" },
    { label: "FAQs", href: "/#faq" },
    { label: "Contact", href: "/contact" },
  );
  return items;
}

export function getFooterLinks() {
  const studioLinks: NavItem[] = [{ label: "Home", href: "/" }];
  if (hasApprovedProjects) {
    studioLinks.push({ label: "Work", href: "/work" });
  }
  studioLinks.push(
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy", href: "/privacy" },
  );

  return {
    studio: studioLinks,
    services: [
      { label: "All services", href: "/services" },
      { label: "Branding", href: "/services/branding" },
      { label: "Websites", href: "/services/websites" },
      { label: "Digital marketing", href: "/services/digital-marketing" },
    ],
  };
}
