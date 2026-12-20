import type { Metadata } from "next";
import { site } from "@/config/site";
import { createPageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Notice",
  description:
    "How Beyond One handles information submitted through project enquiries.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <Section surface="canvas" spacing="hero" ariaLabelledBy="privacy-heading">
      <Container size="narrow">
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="type-meta font-semibold text-brand">Draft notice</p>
            <Heading as="h1" variant="section" id="privacy-heading" className="text-ink">
              Privacy Notice
            </Heading>
            <p className="type-body text-muted">
              This draft describes how the Beyond One website currently handles
              project enquiry data. Final legal details should be reviewed by the
              studio owner prior to public form launch.
            </p>
          </div>

          <div className="space-y-8 border-t border-border pt-8">
            <section className="space-y-3">
              <Heading as="h2" variant="subheading">
                What information you share
              </Heading>
              <p className="type-body text-ink-secondary">
                When you contact {site.name} via the enquiry form or direct
                email, you may provide your name, email address, service
                interest, project description and optional details such as your
                company name, website URL, budget range or target timeline.
              </p>
            </section>

            <section className="space-y-3">
              <Heading as="h2" variant="subheading">
                How it is used
              </Heading>
              <p className="type-body text-ink-secondary">
                Enquiry details are used solely to read your request, respond to
                you and discuss a potential project. We do not add enquiry
                contacts to marketing newsletters, and we do not sell or share
                your enquiry details with unrelated third parties.
              </p>
            </section>

            <section className="space-y-3">
              <Heading as="h2" variant="subheading">
                How enquiries are transmitted
              </Heading>
              <p className="type-body text-ink-secondary">
                When server email delivery is enabled, form submissions are
                validated and relayed directly to the studio inbox via our
                configured email delivery provider without being stored in a
                site database. When server delivery is not configured, enquiries
                are directed to our email address via your own email client.
              </p>
            </section>

            <section className="space-y-3">
              <Heading as="h2" variant="subheading">
                Cookies and analytics
              </Heading>
              <p className="type-body text-ink-secondary">
                This website does not load advertising trackers, third-party
                analytics scripts or non-essential cookies.
              </p>
            </section>

            <section className="space-y-3">
              <Heading as="h2" variant="subheading">
                Questions or deletion requests
              </Heading>
              <p className="type-body text-ink-secondary">
                If you would like to ask about or delete an enquiry you sent,
                email{" "}
                <a
                  href={`mailto:${site.email}`}
                  className="font-semibold text-ink underline decoration-control-border underline-offset-4 hover:text-brand hover:decoration-brand"
                >
                  {site.email}
                </a>
                .
              </p>
            </section>
          </div>

          <div className="border-t border-border pt-6">
            <TextLink href="/contact">Back to Contact</TextLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
