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
    title: "Tell us what’s changing",
    description:
      "Share your idea, who you want to reach and what you’d like them to do. We’ll turn that conversation into a brief.",
    output: "A creative brief",
  },
  {
    number: "02",
    title: "Shape the plan together",
    description:
      "We map out the work, costs and review dates. You can adjust the scope before you sign off.",
    output: "An agreed project plan",
  },
  {
    number: "03",
    title: "Refine the work and launch",
    description:
      "Review designs as they take shape. Once you’re happy, we launch together and walk your team through the final files.",
    output: "Launch assets and handover",
  },
];
