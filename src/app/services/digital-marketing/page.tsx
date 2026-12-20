import type { Metadata } from "next";
import { getServiceById } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

export const metadata: Metadata = createPageMetadata({
  title: "Digital marketing",
  description:
    "Channel strategy, campaign creative, social content planning and supporting video coordination aligned to your brand.",
  path: "/services/digital-marketing",
});

export default function DigitalMarketingServicePage() {
  const service = getServiceById("digital-marketing");
  return <ServiceDetailTemplate service={service} />;
}
