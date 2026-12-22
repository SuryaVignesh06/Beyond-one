export const BRAND = {
  name: "Beyond One",
  logoSrc: "/brand/beyond-one-logo.png",
  illustrationSrc: "/brand/illustration.webp",
  logoWidth: 261,
  logoHeight: 137,
  nav: [
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Process", href: "/#process" },
    { label: "FAQ", href: "/#faq" },
  ],
  secondaryAction: { label: "Contact", href: "/contact" },
  cta: { label: "Start a project", href: "/contact" },
  headline: ["Make your brand", "impossible to overlook"] as const,
  subtext:
    "Identities, websites and digital campaigns built to move your business forward.",
  heroButton: { label: "Explore our services", href: "/services" },
} as const;
