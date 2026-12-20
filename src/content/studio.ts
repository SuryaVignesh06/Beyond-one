import type { PrincipleItem, ProcessStep } from "@/types/content";

export const studioPrinciples: PrincipleItem[] = [
  {
    title: "One coherent direction",
    description:
      "Strategy, visual identity, website and campaigns are shaped together so nothing feels disconnected.",
  },
  {
    title: "Design with a purpose",
    description:
      "Every layout, type choice and creative decision is tied to your audience and business goals.",
  },
  {
    title: "A clear working process",
    description:
      "We define scope upfront, share work in progress and review iterations together before launch.",
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Learn your business, audience, existing assets and goals so everyone shares the same starting point.",
    output: "Agreed discovery summary",
  },
  {
    number: "02",
    title: "Define",
    description:
      "Align scope, creative direction, schedule and deliverables before production begins.",
    output: "Approved project brief",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Develop your identity, site or campaign in clear stages, sharing iterations and applying feedback.",
    output: "Review-ready work",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "Finalize, hand over or launch, and confirm practical next steps for your team.",
    output: "Organized final assets & handover",
  },
];
