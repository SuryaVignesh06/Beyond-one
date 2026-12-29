import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { approvedProjects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) {
    return [];
  }
  const canonicalPath = (path: string) => process.env.NEXT_PUBLIC_BASE_PATH !== undefined ? `${path.replace(/\/$/, "")}/` : path;
  
  const staticRoutes = [
    "",
    "/services",
    "/services/branding",
    "/services/websites",
    "/services/digital-marketing",
    "/about",
    "/contact",
    "/privacy",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${site.url}${canonicalPath(route)}`,
    changeFrequency: route === "" ? "monthly" : "yearly",
    priority: route === "" ? 1 : 0.8,
  }));

  if (approvedProjects.length > 0) {
    entries.push({
      url: `${site.url}${canonicalPath("/work")}`,
      changeFrequency: "monthly",
      priority: 0.8,
    });
    for (const project of approvedProjects) {
      entries.push({
        url: `${site.url}${canonicalPath(`/work/${project.slug}`)}`,
        changeFrequency: "yearly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
export const dynamic = "force-static";
