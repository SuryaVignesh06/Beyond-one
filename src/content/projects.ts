import type { ClientLogo, Project, Testimonial } from "@/types/content";

/**
 * Approved portfolio projects.
 * Leave empty until real, owner-approved case studies and rights-cleared imagery are supplied.
 * When entries with `approved: true` are added, Work navigation, homepage showcase,
 * and /work routes activate automatically.
 */
export const projects: Project[] = [];

export const approvedProjects: Project[] = projects.filter((project) => project.approved);

export const hasApprovedProjects = approvedProjects.length > 0;

export function getApprovedProjectBySlug(slug: string): Project | undefined {
  return approvedProjects.find((project) => project.slug === slug);
}

/**
 * Approved client logos.
 * Only populate with permissioned relationships and clean logo assets.
 */
export const clientLogos: ClientLogo[] = [];

export const approvedClientLogos: ClientLogo[] = clientLogos.filter((logo) => logo.approved);

/**
 * Approved testimonials.
 * Only populate with permissioned quotes, real attribution, and accurate context.
 */
export const testimonials: Testimonial[] = [];

export const approvedTestimonials: Testimonial[] = testimonials.filter((item) => item.approved);
