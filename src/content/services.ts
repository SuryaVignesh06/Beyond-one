import type { ServiceId, ServiceItem } from "@/types/content";

export const services: ServiceItem[] = [
  {
    id: "branding",
    slug: "branding",
    title: "Branding",
    shortTitle: "Branding",
    href: "/services/branding",
    tagline: "Give your business an identity that feels unmistakably yours.",
    summary:
      "We shape positioning, visual identity and design systems that stay consistent across every customer touchpoint.",
    detailIntro:
      "A strong identity gives every team member and every channel a clear visual standard. We build practical brand systems rooted in your business direction, not passing trends.",
    ctaLabel: "Explore branding",
    highlights: [
      "Strategy & positioning",
      "Visual identity",
      "Design systems",
      "Brand collateral",
    ],
    deliverables: [
      {
        title: "Discovery & positioning",
        description:
          "Audit existing materials, clarify audience needs and agree on a focused creative direction before visual work starts.",
      },
      {
        title: "Logo & identity design",
        description:
          "Primary mark, wordmark lockups, clear-space rules and practical variations prepared for digital and print use.",
      },
      {
        title: "Typography & color system",
        description:
          "Paired type hierarchy, accessible color tokens and surface guidance built to scale across decks, web and campaigns.",
      },
      {
        title: "Brand guidelines",
        description:
          "A clear reference document covering usage, tone basics, layout rhythm and common mistakes to avoid.",
      },
      {
        title: "Collateral assets",
        description:
          "Templates and launch-ready assets such as stationery, presentation frames or social profile kits agreed in scope.",
      },
    ],
    problemsAddressed: [
      "An identity that no longer reflects the quality of your work or current direction.",
      "Inconsistent visuals across decks, social channels, documents and your website.",
      "New product or company launches that need a cohesive starting system from day one.",
    ],
    processNotes: [
      "We begin by reviewing what already works and what creates friction for your audience.",
      "Direction concepts are presented with real-world application contexts, not isolated marks on white.",
      "Final files are organized by format and color space so your team can use them immediately.",
    ],
    videoNote:
      "Short brand motion snippets or identity reveals can be discussed as a supporting deliverable when helpful.",
    faqs: [
      {
        question:
          "Can you refresh an existing brand without starting from zero?",
        answer:
          "Yes. Share what you want to preserve and what needs to evolve so the scope can focus on refining the system rather than replacing everything.",
      },
      {
        question: "What file formats are included at handover?",
        answer:
          "Final approved identity files are delivered in standard vector and web-ready raster formats, organized alongside your usage guidelines.",
      },
    ],
  },
  {
    id: "websites",
    slug: "websites",
    title: "Websites",
    shortTitle: "Websites",
    href: "/services/websites",
    tagline: "Create a digital home that looks considered and works reliably.",
    summary:
      "From structure and interface design through responsive development and launch, we build fast, accessible websites.",
    detailIntro:
      "Your website is often where a prospective client decides whether to reach out. We connect clear information architecture, art-directed design and dependable engineering into one build.",
    ctaLabel: "Explore websites",
    highlights: [
      "UX & information architecture",
      "Responsive UI design",
      "Frontend development",
      "SEO & accessibility foundations",
    ],
    deliverables: [
      {
        title: "Information architecture",
        description:
          "A clear sitemap, page hierarchy and content flow designed to answer visitor questions quickly.",
      },
      {
        title: "UI/UX & responsive design",
        description:
          "Interface layouts tailored for phone, tablet and desktop with deliberate typography and comfortable reading widths.",
      },
      {
        title: "Modern web development",
        description:
          "Clean, maintainable frontend code built for speed, reliable navigation and straightforward content updates.",
      },
      {
        title: "Accessibility & SEO foundations",
        description:
          "Semantic HTML, keyboard support, readable contrast, metadata, structured links and image optimization built in from the start.",
      },
      {
        title: "Launch & handover",
        description:
          "Pre-launch checks across viewports and devices, deployment support and clear documentation for managing the site.",
      },
    ],
    problemsAddressed: [
      "A dated or cluttered site that makes it hard for visitors to understand what you offer.",
      "Slow, fragile layouts that break on mobile screens or lack clear enquiry paths.",
      "A disconnect between your refreshed brand identity and how your company looks online.",
    ],
    processNotes: [
      "Structure and key messaging are aligned before detailed visual screens are produced.",
      "Design and engineering work side by side so spacing, motion and performance translate cleanly to the browser.",
      "Every page is checked on mobile, tablet and desktop viewports prior to launch.",
    ],
    videoNote:
      "Product walkthroughs, hero reels or embedded video sections can be integrated with captions and performance-first loading.",
    faqs: [
      {
        question: "Do you handle both design and development?",
        answer:
          "Yes. We design and build websites as one connected process, so the final site matches the approved visual direction and technical standards.",
      },
      {
        question: "Can the site align with an identity we already have?",
        answer:
          "Yes. If you already have brand guidelines, we translate them thoughtfully into responsive web typography, tokens and components.",
      },
    ],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    title: "Digital marketing",
    shortTitle: "Digital marketing",
    href: "/services/digital-marketing",
    tagline:
      "Reach the right people with stronger creative and a clearer plan.",
    summary:
      "We pair practical channel planning with campaign creative so your brand shows up consistently where your audience pays attention.",
    detailIntro:
      "Effective marketing feels connected to the brand behind it. We align messaging, campaign assets and channel planning so every piece reinforces the same story.",
    ctaLabel: "Explore digital marketing",
    highlights: [
      "Channel & audience strategy",
      "Campaign creative",
      "Social content planning",
      "Performance review",
    ],
    deliverables: [
      {
        title: "Channel & audience strategy",
        description:
          "Prioritize the platforms, messages and content formats that match your goals and available capacity.",
      },
      {
        title: "Campaign creative",
        description:
          "Cohesive visual sets and copy directions built to stay recognizable across feeds, landing pages and ads.",
      },
      {
        title: "Social content planning",
        description:
          "Structured content calendars, recurring series concepts and brand-aligned templates for consistent publishing.",
      },
      {
        title: "Video & content coordination",
        description:
          "Direction, scripting briefs and creative alignment for supporting short-form or campaign video assets.",
      },
      {
        title: "Performance review",
        description:
          "Plain-language reviews of what resonated and practical recommendations for refining the next cycle.",
      },
    ],
    problemsAddressed: [
      "Sporadic posts or campaigns that lack a clear message or consistent visual identity.",
      "Disconnected efforts between website pages, social channels and paid creative.",
      "Teams that need structured creative direction rather than one-off graphics.",
    ],
    processNotes: [
      "We ground campaign plans in your actual positioning and website destination so traffic arrives somewhere coherent.",
      "Creative formats are designed as adaptable systems rather than fragile single-use assets.",
      "Scope is tailored around the channels and cadence your team can genuinely sustain.",
    ],
    videoNote:
      "Video is available as a supporting creative capability within campaigns and social content scopes.",
    faqs: [
      {
        question: "Can we engage Beyond One for a single campaign?",
        answer:
          "Yes. Share the campaign goal, timing and channels so we can scope a focused creative and planning engagement.",
      },
      {
        question: "Is video production included?",
        answer:
          "Video can be included as a supporting element within a project scope. Let us know what you need so we can confirm deliverables upfront.",
      },
    ],
  },
];

export function getServiceById(id: ServiceId): ServiceItem {
  const found = services.find((item) => item.id === id);
  if (!found) {
    throw new Error(`Unknown service id: ${id}`);
  }
  return found;
}

export const serviceChapters = [
  {
    service: "branding",
    headline: "Give them a way to recognise you.",
    copy: "Start with what makes your business different. We turn that idea into a look people can spot on a shelf or in a feed.",
  },
  {
    service: "websites",
    headline: "Give them a place to explore.",
    copy: "When someone looks you up, your site should answer their first questions and make the next step obvious.",
  },
  {
    service: "digital-marketing",
    headline: "Give them a reason to reach out.",
    copy: "A short film can show how a product works. A well-timed post can bring someone back to ask about it.",
  },
] as const;

export const servicePrints = [
  {
    service: "branding",
    label: "Brand strategy",
    index: 0,
    artwork: "wall-1",
    detail: "reel-3",
  },
  {
    service: "branding",
    label: "Logo design",
    index: 1,
    artwork: "branding",
    detail: "mark",
  },
  {
    service: "branding",
    label: "Visual identity",
    index: 2,
    artwork: "reel-8",
    detail: "palette",
  },
  {
    service: "websites",
    label: "UI & UX design",
    index: 1,
    artwork: "websites",
    detail: "site",
  },
  {
    service: "websites",
    label: "Web development",
    index: 2,
    artwork: "reel-5",
    detail: "code",
  },
  {
    service: "websites",
    label: "Search optimisation",
    index: 3,
    artwork: "wall-7",
    detail: "search",
  },
  {
    service: "digital-marketing",
    label: "Campaign creative",
    index: 1,
    artwork: "wall-4",
    detail: "digital-marketing",
  },
  {
    service: "digital-marketing",
    label: "Social media",
    index: 2,
    artwork: "reel-2",
    detail: "feed",
  },
  {
    service: "digital-marketing",
    label: "Video content",
    index: 3,
    artwork: "coral",
    detail: "play",
  },
] as const;

export function deliverableId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
