import Image from "@/components/ui/SiteImage";
import { BRAND } from "@/lib/brand";
import Link from "next/link";
import { getFooterLinks, site } from "@/config/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const { studio, services } = getFooterLinks();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-surface text-ink">
      <Container>
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12 md:gap-8 md:py-16">
          <div className="space-y-4 md:col-span-5">
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="inline-flex min-h-[44px] items-center rounded-control"
            >
              <Image
                src={BRAND.logoSrc}
                width={BRAND.logoWidth}
                height={BRAND.logoHeight}
                sizes="128px"
                alt={site.name}
                className="h-auto w-32"
              />
            </Link>
            <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-ink-secondary">
              A creative studio for branding, websites and digital marketing.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-h-[44px] items-center text-[0.9375rem] font-semibold text-ink underline decoration-control-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
            >
              {site.email}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-2 lg:pl-16">
            <div>
              <h2 className="text-[0.875rem] font-semibold text-ink">Studio</h2>
              <ul className="mt-4 space-y-1">
                {studio.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-[0.9375rem] text-ink-secondary transition-colors hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[0.875rem] font-semibold text-ink">
                Services
              </h2>
              <ul className="mt-4 space-y-1">
                {services.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center text-[0.9375rem] text-ink-secondary transition-colors hover:text-brand"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-border py-6 text-[0.875rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <p>Branding, websites &amp; digital marketing.</p>
        </div>
      </Container>
    </footer>
  );
}

