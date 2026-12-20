import type { Metadata } from "next";
import { getServiceById } from "@/content/services";
import { createPageMetadata } from "@/lib/seo";
import { ServiceDetailTemplate } from "@/components/sections/ServiceDetailTemplate";

export const metadata: Metadata = createPageMetadata({
  title: "Websites",
  description:
    "Information architecture, responsive UI/UX design, modern frontend development and SEO foundations built as one connected process.",
  path: "/services/websites",
});

export default function WebsitesServicePage() {
  const service = getServiceById("websites");
  return <ServiceDetailTemplate service={service} />;
}
