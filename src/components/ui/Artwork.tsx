import { StudioMockup } from "./StudioMockup";
import Image from "@/components/ui/SiteImage";
import type { ServiceId } from "@/types/content";

interface ServiceArtworkProps {
  serviceId: ServiceId;
  className?: string;
}

export function ServiceArtwork({
  serviceId,
  className = "",
}: ServiceArtworkProps) {
  return (
    <div className={className}>
      <StudioMockup
        visual={
          serviceId === "branding"
            ? "identity"
            : serviceId === "websites"
              ? "web"
              : "campaign"
        }
      />
    </div>
  );
}

export function StudioPreviewArtwork() {
  return (
    <div className="media-zoom relative aspect-[3/2] w-full overflow-hidden rounded-[var(--radius-feature)] border border-border bg-surface">
      <Image
        src="/studio/studio-interior.jpg"
        alt="Sunlit minimalist architectural creative studio with warm oak drafting table, rolled sketches, forest-green ceramic vessels, and terracotta book"
        fill
        sizes="(max-width: 1024px) 100vw, 600px"
        className="object-cover"
      />
    </div>
  );
}

export function ShowcaseBannerArtwork() {
  return (
    <div className="media-zoom relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-feature)] border border-border bg-surface shadow-elevated">
      <Image
        src="/studio/studio-showcase.jpg"
        alt="Editorial branding flat-lay featuring forest-green cotton stationery, embossed cream cards, linen-bound brand book, brass ruler, ceramic cup, and warm orange ribbon"
        fill
        sizes="(max-width: 1248px) 100vw, 1248px"
        className="object-cover"
      />
    </div>
  );
}
