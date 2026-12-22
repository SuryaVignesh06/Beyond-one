import { Reveal } from "@/components/ui/Reveal";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import { getFooterLinks, site } from "@/config/site";
import { Container } from "@/components/ui/Container";
import styles from "./Footer.module.css";

export function Footer() {
  const { studio, services } = getFooterLinks();
  return (
    <footer className={styles.footer}>
      <Container size="wide">
        <div className={styles.watermark} data-name={site.name} aria-hidden />
        <Reveal className={styles.layout}>
          <div className={styles.identity}>
            <Link href="/" aria-label={site.name + " home"}>
              <Image
                src={BRAND.logoSrc}
                className="studio-mark"
                unoptimized
                width={BRAND.logoWidth}
                height={BRAND.logoHeight}
                alt={site.name}
              />
            </Link>
            <p>Branding, websites and digital marketing.</p>
          </div>
          {[
            { name: "Studio", items: studio },
            { name: "Services", items: services },
          ].map(({ name, items }) => (
            <nav key={name} aria-label={"Footer " + name}>
              <h2 className="type-meta">{name}</h2>
              <ul>
                {items.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href}>{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className={styles.connect}>
            <h2>Get in touch</h2>
            <p>Have a project in mind? Tell us about it.</p>
            <Link href="/contact">
              Start a project <ArrowUpRight aria-hidden size={18} />
            </Link>
            <a href={"mailto:" + site.email}>{site.email}</a>
            {site.socials.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
                <ArrowUpRight size={16} aria-hidden />
              </a>
            ))}
          </div>
        </Reveal>
        <div className={`type-meta ${styles.base}`}>
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <a href="#top">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
