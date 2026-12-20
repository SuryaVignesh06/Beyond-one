import Image from "@/components/ui/SiteImage";
import type { ServiceId } from "@/types/content";

const SERVICE_MEDIA: Record<ServiceId, { src: string; alt: string }> = {
  branding: {
    src: "/studio/service-branding.jpg",
    alt: "Overhead flat-lay of forest-green paper swatches, grid notebook, matte black pen, and warm orange color chip on warm stone surface",
  },
  websites: {
    src: "/studio/service-websites.jpg",
    alt: "Minimalist aluminum laptop on a travertine desk displaying a clean architectural grid layout in white, forest green, and orange",
  },
  "digital-marketing": {
    src: "/studio/service-marketing.jpg",
    alt: "Curated creative moodboard on an off-white studio wall with forest-green geometric prints, sunlit photography, and an orange graphic accent",
  },
};

interface ServiceArtworkProps {
  serviceId: ServiceId;
  className?: string;
}

export function ServiceArtwork({ serviceId, className = "" }: ServiceArtworkProps) {
  const media = SERVICE_MEDIA[serviceId];

  return (
    <div
      className={`media-zoom relative aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-media)] border border-border bg-surface ${className}`.trim()}
    >
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1248px) 33vw, 400px"
        className="object-cover"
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

