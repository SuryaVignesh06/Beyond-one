export type ServiceId = "branding" | "websites" | "digital-marketing";

export type ServiceInterest = ServiceId | "combined" | "not-sure";

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: ServiceId;
  slug: string;
  title: string;
  shortTitle: string;
  href: string;
  tagline: string;
  summary: string;
  detailIntro: string;
  ctaLabel: string;
  highlights: string[];
  deliverables: ServiceDeliverable[];
  problemsAddressed: string[];
  processNotes: string[];
  videoNote?: string;
  faqs: ServiceFAQ[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  services: ServiceId[];
  approved: boolean;
  cover: MediaAsset;
  year?: number;
  industry?: string;
  challenge?: string;
  approach?: string;
  outcomes?: string[];
  reflection?: string;
  gallery?: MediaAsset[];
}

export interface ClientLogo {
  name: string;
  src: string;
  width: number;
  height: number;
  approved: boolean;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  context?: string;
  approved: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
