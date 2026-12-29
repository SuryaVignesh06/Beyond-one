import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { parseServiceInterest } from "@/lib/enquiry-schema";
import { getEmailConfigStatus } from "@/lib/email";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/forms/ContactForm";
import { PagesContact } from "./PagesContact";
import styles from "./ContactPage.module.css";

export const metadata: Metadata = createPageMetadata({
  title: "Contact",
  description:
    "Tell Beyond One about your branding, website or digital marketing project.",
  path: "/contact",
});

interface ContactPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function ContactFormContainer({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const initialService = parseServiceInterest(params.service);
  const emailStatus = getEmailConfigStatus();

  return (
    <ContactForm
      initialService={initialService}
      emailConfigured={emailStatus.configured}
      fallbackEmail={site.email}
    />
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.3 8.22 13.38 9.19 12.92 9.93V8.5H9.55C9.59 9.47 9.55 19.5 9.55 19.5H12.92V13.36C12.92 13.02 12.95 12.69 13.05 12.45C13.32 11.78 13.94 11.09 14.97 11.09C16.32 11.09 16.86 12.12 16.86 13.63V19.5H20.23L20.44 13.02Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4.5 w-4.5" aria-hidden="true">
      <path d="M20.5 11.5A8.5 8.5 0 0 1 7.8 18.9L3.5 20l1.2-4.1A8.5 8.5 0 1 1 20.5 11.5Z" />
      <path d="M9.4 9.1c.2-.4.5-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .2 0 .5-.4.7-.6.3-1.6.4-2.8-.2-1.8-.8-3.4-2.4-4.2-4.2-.6-1.2-.5-2.2-.2-2.8Z" />
    </svg>
  );
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const socialSlots = [
    { label: "Instagram", Icon: InstagramIcon },
    { label: "LinkedIn", Icon: LinkedInIcon },
    { label: "WhatsApp", Icon: WhatsAppIcon },
  ];

  return (
    <Section
      surface="canvas"
      spacing="compact"
      ariaLabelledBy="contact-heading"
      className={styles.band}
    >
      <Container className="relative z-10">
        <div className="mx-auto grid max-w-[60rem] grid-cols-1 items-start gap-10 py-6 lg:grid-cols-12 lg:gap-12">
          <Reveal variant="up" className="space-y-6 lg:col-span-5 lg:pt-2">
            <div className="space-y-2.5">
              <p className="type-meta font-medium text-ink-secondary">
                Start a conversation
              </p>
              <Heading
                as="h1"
                variant="section"
                id="contact-heading"
                className="text-ink"
              >
                Let’s Collaborate
              </Heading>
              <p className="max-w-[34ch] text-[0.96875rem] leading-relaxed text-ink-secondary">
                Reach out and let’s explore how we can bring your ideas to life.
              </p>
            </div>

            <div className="space-y-1.5">
              <a
                href={`mailto:${site.email}`}
                className="inline-block break-all text-[clamp(1.1rem,1.8vw,1.375rem)] font-semibold tracking-[-0.025em] text-ink transition-colors hover:text-[var(--paper-green)]"
              >
                {site.email}
              </a>
              <p className="max-w-[32ch] text-[0.875rem] leading-relaxed text-ink-secondary">
                Reach out via email or share a short brief here.
              </p>
            </div>

            {/* Social channel icons (connected automatically once owner adds verified links in site.ts) */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socialSlots.map(({ label, Icon }) => {
                const match = site.socials.find(
                  (s) => s.label.toLowerCase() === label.toLowerCase(),
                );
                if (match) {
                  return (
                    <a
                      key={label}
                      href={match.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-border bg-white px-3.5 text-[0.8125rem] font-semibold text-ink transition-colors hover:border-[var(--paper-green)] hover:text-[var(--paper-green)]"
                    >
                      <Icon />
                      <span>{label}</span>
                    </a>
                  );
                }
                return (
                  <span
                    key={label}
                    aria-label={`${label} (coming soon)`}
                    title={`Add your ${label} link in src/config/site.ts`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-dashed border-ink/20 bg-white/60 px-3 text-[0.78rem] font-medium text-ink-secondary"
                  >
                    <Icon />
                    <span>{label}</span>
                  </span>
                );
              })}
            </div>
          </Reveal>

          <Reveal variant="up" delay={90} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="min-h-[320px] rounded-[1.5rem] bg-surface p-6 text-ink-secondary">
                  Loading enquiry form…
                </div>
              }
            >
              {process.env.NEXT_PUBLIC_BASE_PATH !== undefined ? (
                <PagesContact email={site.email} />
              ) : (
                <ContactFormContainer searchParams={searchParams} />
              )}
            </Suspense>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
