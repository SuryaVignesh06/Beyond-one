import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/Button";
import { StudioPreviewArtwork } from "@/components/ui/Artwork";
import { Reveal } from "@/components/ui/Reveal";

export function StudioPreviewSection() {
  return (
    <Section surface="surface" ariaLabelledBy="studio-preview-heading">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <StudioPreviewArtwork />
          </Reveal>

          <Reveal delay={110} className="order-1 space-y-5 lg:order-2 lg:col-span-6 lg:pl-6">
            <Heading as="h2" variant="section" id="studio-preview-heading">
              A creative studio built around the whole picture.
            </Heading>
            <p className="type-lead max-w-[50ch] text-ink-secondary">
              Beyond One brings branding, websites and marketing into the same
              conversation. Our aim is to make each touchpoint feel like part of
              one brand, not disconnected pieces of work.
            </p>
            <div className="pt-1">
              <TextLink href="/about">About Beyond One</TextLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
