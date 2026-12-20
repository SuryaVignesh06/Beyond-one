import type { Metadata } from "next";
import { getServiceById } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

export const metadata: Metadata = createPageMetadata({
  title: "Branding",
  description:
    "Strategy, visual identity, typography, color systems and brand guidelines built to stay consistent everywhere your business appears.",
  path: "/services/branding",
});

export default function BrandingServicePage() {
  const service = getServiceById("branding");
  return <ServiceDetailTemplate service={service} />;
}
