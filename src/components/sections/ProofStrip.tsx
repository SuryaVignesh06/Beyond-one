import Image from "@/components/ui/SiteImage";
import { approvedClientLogos } from "@/content/projects";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function ProofStrip() {
  const hasLogos = approvedClientLogos.length > 0;

  return (
    <section
      id="studio-intro"
      aria-label={hasLogos ? "Selected clients" : "Studio introduction"}
      className="scroll-mt-8 border-y border-border bg-canvas py-10 md:py-12"
    >
      <Container>
        <Reveal>
          {hasLogos ? (
            <div className="space-y-6">
              <p className="type-meta text-muted">Selected clients</p>
              <ul className="grid grid-cols-2 items-center gap-8 sm:grid-cols-3 md:flex md:flex-wrap md:justify-between">
                {approvedClientLogos.map((logo) => (
                  <li key={logo.name} className="flex items-center">
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      className="h-7 w-auto object-contain opacity-80 grayscale"
                    />
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
              <p className="type-meta inline-flex items-center gap-2.5 font-semibold text-brand md:col-span-3">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-accent"
                />
                <span>Beyond One</span>
              </p>
              <p className="type-lead max-w-[60ch] text-ink md:col-span-9">
                We bring strategy, design and digital execution together, so your
                brand feels coherent everywhere it appears.
              </p>
            </div>
          )}
        </Reveal>
      </Container>
    </section>
  );
}

