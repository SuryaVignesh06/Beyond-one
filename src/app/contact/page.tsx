import type { Metadata } from "next";
import { PagesContact } from "./PagesContact";
import { Suspense } from "react";
import { site } from "@/config/site";
import { parseServiceInterest } from "@/lib/enquiry-schema";
import { getEmailConfigStatus } from "@/lib/email";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { ContactForm } from "@/components/forms/ContactForm";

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

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <Section surface="canvas" spacing="hero" ariaLabelledBy="contact-heading">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-6 lg:col-span-5">
            <p className="type-meta font-semibold text-brand">Contact</p>
            <Heading as="h1" variant="hero" id="contact-heading" className="text-ink">
              Tell us about your project.
            </Heading>
            <p className="type-lead max-w-[44ch] text-ink-secondary">
              Share your goals, existing assets and what you want to build. We
              will explore where Beyond One can help.
            </p>

            <div className="space-y-2 border-t border-border pt-6">
              <p className="type-meta font-semibold text-muted">Direct email</p>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-[44px] items-center text-[1.0625rem] font-semibold text-ink underline decoration-control-border underline-offset-4 transition-colors hover:text-brand hover:decoration-brand"
              >
                {site.email}
              </a>
            </div>

            <div className="space-y-2 border-t border-border pt-6 text-[0.9375rem] text-ink-secondary">
              <p className="font-semibold text-ink">Helpful details to include</p>
              <ul className="space-y-1.5">
                <li>What you are launching, refreshing or improving</li>
                <li>Any existing brand guidelines or website links</li>
                <li>Target timing or launch windows you have in mind</li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="min-h-[420px] rounded-[var(--radius-card)] border border-border bg-surface p-8 text-ink-secondary">
                  Loading enquiry form…
                </div>
              }
            >
              {process.env.NEXT_PUBLIC_BASE_PATH ? <PagesContact email={site.email}/> : <ContactFormContainer searchParams={searchParams} />}
            </Suspense>
          </div>
        </div>
      </Container>
    </Section>
  );
}

