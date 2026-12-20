# Beyond One — Official website product, design & engineering blueprint

**Version:** 1.0 • 20 December 2026  
**Owner/brand:** Beyond One — Branding Studio  
**Working contact:** suryavignesh723rk@gmail.com (temporary; centralize in config)  
**Build target:** Fast, responsive, distinctive, trustworthy agency website.  
**Companion:** `AGENTS.md` is the persistent mandatory UI and engineering rulebook.

## 1. Build brief

Act as a senior creative director, brand strategist, UX designer, full-stack developer and QA engineer. Design and implement a polished original official website, not merely a screenshot, component showcase or generic landing page. Every route, component and interaction must follow AGENTS.md. The visual experience should communicate the clarity and polished finish of a top independent studio.

Beyond One works across branding, website design/development, digital marketing and video. The studio aims to serve organizations of different sizes, including established companies and enterprise marketing teams. Do not imply that any specific large company is already a client. Site goals in priority order:

1. Present the studio and its services clearly to a serious prospective client.
2. Demonstrate the quality of work using approved case studies, not invented evidence.
3. Establish a distinctive identity built around the supplied logo.
4. Convert relevant visitors into informed project enquiries via a functional contact flow.
5. Create a maintainable foundation that accepts new work, offerings, pages and content without breaking the visual language.

Primary visitors: brand managers, marketing directors, business owners, founders, procurement/decision-making teams. Questions to answer quickly: What does Beyond One do? How can it help our organization? What work can I see? How do engagements work? How do I start a conversation?

Not in scope for launch: client login, ecommerce, internal CRM, booking integration, newsletter, blog, complex CMS, multilingual site, price calculators, AI chat widget. Add only after business requirement and verified content.

## 2. Reference audit — CodeDale

Sources: live text at https://www.codedale.tech/ and user-provided full-page screenshot (20 Dec 2026). The live page exposes hero messaging, a booking action, project/testimonial links and footer navigation. The screenshot supplies the fuller visual structure below. These are observations, not a claim to have extracted its proprietary CSS, exact fonts, internal breakpoints or source code.

| Observed visual/content pattern | Why it works | Beyond One interpretation |
|---|---|---|
| Light compact header, small wordmark, concise links, dark CTA | Easy orientation, minimal competition with hero | Original left-logo / right-nav layout; CTA in forest green |
| Prominent centered hero and short lead, side testimonial snippets and credibility row | Strong initial message, fast route to action | Editorial left-aligned hero with one orange accent and an original large media composition; no floating testimonials or invented proof |
| Wide project imagery close to the top | Shows what the studio actually makes | Feature one cohesive approved image or art-directed studio asset; add a selected-work section |
| Client/logo strip | Rapid social proof | Conditional approved partner row only; otherwise omit |
| Set of challenge cards | Frames the visitor's needs rather than listing products alone | Three short outcomes in an editorial text row; avoid replicating card arrangement |
| Six illustrated benefits and grouped tiles | Scannable capabilities, visual consistency | Three distinct service chapters, tangible deliverables and genuine asset imagery |
| Multi-step getting-started section | Reduces uncertainty about engagement | Four-step horizontal/vertical process built around clear project outputs |
| Service grid with illustrated thumbnails | Shows breadth | Three primary service pages with video/content as supporting work |
| Two-column portfolio project grid | Demonstrates relevant quality | Asymmetric editorial pair of case covers with metadata and case study links, then consistent work archive |
| Comparison matrix | Makes differentiation tangible | Replace competitor comparison with honest "What working with us looks like" statement; no unsupported claims about rivals |
| Achievement cards | Evidence for claims | Conditional metrics/testimonials only with approval and supporting evidence |
| FAQ area | Handles objections before contacting | Native accessible single-column FAQ with 5–7 concise answers |
| Dark closing invitation and structured footer | Strong conversion endpoint, clear navigation | Deep green original callout with email and warm CTA, lightweight footer |

Transferable rules: consistent rhythm, quiet background, high contrast, intentionally constrained reading width, proof-oriented photography, repeated CTA hierarchy, consistent spacing and soft corners. Avoid recreating the reference's specific hero, imagery, compositions, testimonial placements, icons, card layouts, copy, or project branding. Its blue-centric technology aesthetic is not Beyond One's visual identity.

## 3. Brand direction and visual concept

The supplied mockup has a white canvas, forest green textured side, dark green wordmark, black text and orange ONE accent. Adopt the visually estimated palette:

| Role | Value | Usage |
|---|---|---|
| Primary white | #FFFFFF | Default site background |
| Primary ink | #161816 | Headings and text |
| Forest green | #07513F | Identity, buttons and active signals |
| Deep forest | #063329 | CTA band, dark editorial sections |
| Orange | #F47722 | Selected graphic marks, emphasis, dark-on-orange accents |
| Quiet off-white | #F7F7F4 | Subtle section variation |

All exact semantic colors, typography, spacing and interactions are in AGENTS.md. These approximated colors are intentionally provisional pending official vector artwork. Manrope variable is the proposed type; retain actual logo artwork independently. Use visual assets with balanced exposure, generous margins and meaningful editorial crops. The site should feel like a design studio's portfolio: intelligent, spacious, precise, approachable, not like startup SaaS software. One visual emphasis per section; avoid random colored cards or gradient-heavy hero.

**Draft positioning line:** "Make your brand impossible to overlook."  
**Draft supporting line:** "Beyond One is a creative studio for brands ready to move forward. We create identities, websites and digital campaigns that work together."  
**Draft CTAs:** "Start a project" / "Explore our services" / "View selected work".  
**Original brand-card line:** "We will make it for you." Consider retaining in brand story or contact area if owner approves; do not force it across all sections.

Voice: direct, warm, precise, confident, grounded. The wordmark and brand name must be spelled Beyond One, not Beyond Us, Beyond1 or Codedale. Copy below is proposed baseline, not verified company history.

## 4. Sitemap and navigation

| Route | Purpose | Main CTA |
|---|---|---|
| / | Introduce studio, service scope, approved work, process, FAQ | Start a project |
| /services | Service overview and selection | Discuss your needs |
| /services/branding | Strategy, identity, design systems | Discuss branding |
| /services/websites | Web design, development and launch | Discuss a website |
| /services/digital-marketing | Strategy, creative and channel execution | Discuss marketing |
| /work | Approved portfolio index | Discuss a similar project |
| /work/[slug] | Approved case-study detail; static generation | Start a project |
| /about | Studio approach and verified facts | Meet / contact the studio |
| /contact | Project enquiry and contact alternatives | Send enquiry |
| /privacy | Actual data-handling policy | Contact studio |

Add /services/video only if owner confirms a full standalone video offering. Do not generate legal pages with fictitious registration or compliance facts. Draft /privacy must be approved before public form launch. No dead-end page: each route leads to at least one useful next action. If no approved case studies, omit Work nav and homepage work proof from production until real assets are available; keep code and routes available for later activation, avoid empty indexed pages.

Navigation: logo links home; Services, Work (conditional), About, Contact; principal button Start a project. Contact links /contact. Keep navigation to these items; don't introduce mega-menu unless content volume warrants it. Mobile menu uses same routes and CTA; active current page indication, accessible focus, Escape dismiss. Anchored deep links only when valid; service CTA preselects service on contact using safe query enum.

## 5. Homepage — section-by-section build plan

At 1440px max container ~1248, 12-col grid, shared spacing and gutters; at phone stack logically. Never position content by using reference screenshot coordinates. Header/footer are shared across routes.

### 01 — Header
- White, simple horizontal header about 72–80px tall desktop, 64–72 mobile.
- Small real logo left, routes right, distinct green button at end. Wordmark link accessible name “Beyond One home”.
- Header is quiet; border appears only if needed for sticky state. No unsolicited announcement bar. On mobile logo + button/menu as space permits; avoid cramping three controls. Menu opens a clean panel with focus management and closes on navigation.

### 02 — Hero: the brand proposition
- **H1** "Make your brand impossible to overlook." (draft).
- Supporting line from section 3, 1–2 concise sentences. CTA green “Start a project”; secondary textual link “Explore our services”. If portfolio is available use “View selected work” as secondary.
- Desktop split: 7/5 or 6/6 editorial text/media rather than centered reference hero. Text leads and remains clear; image area is a single art-directed composition with logo-inspired geometry or approved collage showing design outputs. Orange accent at one deliberate focal point; do not render random stock interface screenshots. Hero type 72–88px wide, 40–48px mobile.
- Media 4:3 or 5:4, aspect ratio reserved. Use one original still image; optional subtle reveal, no forced carousel or animated background. If no approved project visuals, use original abstract studio-owned artwork, not fake project imagery. Mobile sequence copy, CTA, visual. Ensure proposition and action visible early.
- No fabricated review count, fake people, unapproved client names, “limited slots”, or flashy loading gate.

### 03 — Trust / introduction (conditional proof)
- If genuine logo permissions and relationships are confirmed: 4–6 monochrome logos in a balanced line with “Selected clients” or owner-approved accurate label. Provide names as alt; on phones use wrapping grid, not fast marquee.
- If not: short studio introduction instead, e.g. “We bring strategy, design and digital execution together, so your brand feels coherent everywhere it appears.” Do not add false client affiliations or generic logo wall.
- Use whitespace and understated divider rather than another bordered panel.

### 04 — Services: what we do
- H2 “Everything your brand needs to move forward.”
- Intro “From the way your brand looks to the way it reaches people, we connect the work that matters.”
- Three chapters sized consistently, but visually differentiated with real imagery (identity work, responsive website designs, campaign layout) or original artwork with honest service category labels. Use numbered headings only if they convey real order (services do not).
- Branding: “Give your business an identity that feels unmistakably yours.” Deliverables: strategy, identity, visual system, collateral. CTA Explore branding.
- Websites: “Create a digital home that looks considered and works reliably.” Deliverables: UX/UI, responsive design, development, SEO foundations. CTA Explore websites.
- Digital marketing: “Reach the right people with stronger creative and a clearer plan.” Deliverables: strategy, social content, campaign creative, reporting. CTA Explore digital marketing.
- Video as complementary creative capability in relevant service copy; only offer specific production packages after confirmation.
- On desktop use three-column content blocks or original editorial list with thumbnails, not a generic repetitive icon-card set. On phones each service follows image, heading, brief description, link in a clear stack.

### 05 — Selected work (conditional)
- H2 “Work that speaks for itself.” Supporting copy optional and factual.
- Showcase 2–4 approved projects, prominent media in one editorial pair (larger lead and supporting case), with readable project titles, service tags and short descriptions. Later rows consistent within grid. All cover art clickable via accessible link; avoid nested links and gratuitous overlay buttons. On mobile single column.
- CTA View all work. Each project detail receives slug, title, summary, approved cover/alt, year (optional), scope, challenge, approach, outcomes (only evidence-backed), gallery and next project.
- If no approved work, omit section and navigation in production. Do not create client logos, screenshots or results to impersonate reality. For internal preview, mock content can appear only in non-production fixture route or explicitly labeled owner-approved concepts.

### 06 — Why Beyond One / working relationship
- H2 “Good work starts with a clear direction.”
- Create a light editorial split: left a simple statement of intended approach; right three concise principles with direct text rather than a competition matrix.
  - “One coherent direction” — strategy, visual identity, site and campaigns align.
  - “Design with a purpose” — deliberate creative decisions tied to audience and goals.
  - “A clear working process” — define scope, share progress and review together.
- Do not claim guaranteed conversion, fixed response time or dedicated team structure until confirmed. Avoid empty “best quality” badges. Support with a genuine studio process asset if available; otherwise typography, white space and thin rules suffice.

### 07 — Our process
- H2 “From conversation to launch.”
- Four meaningful ordered stages, with outputs (numbers justified as sequence):
  1. Discover — learn business, audience, existing assets, goals; agreed discovery summary.
  2. Define — align scope, creative direction, schedule and deliverables; approved project brief.
  3. Create — develop design/campaign/site, share iterations and apply feedback; review-ready work.
  4. Deliver — approve, hand over or launch, confirm next steps; organized final assets and documentation as applicable.
- Desktop horizontal 4 steps with a subtle baseline or 2x2 if copy requires; mobile vertical flow. No fake chat mockup or gimmicky timeline. CTA “Tell us about your project”.

### 08 — Studio preview
- H2 “A creative studio built around the whole picture.”
- Short brand story: “Beyond One brings branding, websites and marketing into the same conversation. Our aim is to make each touchpoint feel like part of one brand, not disconnected pieces of work.”
- Use approved identity mockup, real studio imagery or original brand pattern. Do not invent team bios, office photos or founding history. Link “About Beyond One”.

### 09 — Results / collaborations (conditionally rendered)
- Publish only permissioned testimonial(s) with accurate attribution and evidence-backed outcomes referenced to real work. Clear context and time period for metrics. No placeholder stars, anonymous fabricated reviews, awards, large-company names or counters.
- If absent, omit without leaving white gap. Do not add a dummy “achievements” block.

### 10 — FAQs
- H2 “A few things you might want to know.”
- Single-column accessible accordion; disclosure label and icon aligned, active answer readable. No fake chat styling.
- Proposed Q&A (owner should verify operational claims):
  - “What services does Beyond One offer?” — Branding, websites and digital marketing, with video/content considered as part of a project.
  - “Can you work with an existing brand?” — Tell us what is already in place and what you want to improve, so the project can be scoped around it.
  - “Can we combine services?” — We can discuss a combined scope for identity, web and marketing in the initial conversation.
  - “How is a project priced?” — Pricing depends on scope, requirements and deliverables; an estimate is discussed after understanding the brief.
  - “How long will a project take?” — Timing depends on requirements, feedback and scope; set a realistic schedule before work begins.
  - “What should we prepare?” — Share your goals, existing brand assets, references and any launch deadline you have in mind.
  - “How do we get started?” — Send the studio a short project enquiry through Contact or email.
- Accessible keyboard disclosure state; no forced opening; anchor IDs optional. Do not promise response SLAs.

### 11 — Closing CTA
- Deep forest section contained in a spacious original layout with clear contrast; not a copy of the reference footer. H2 “Let's make something that matters.” Short line “Tell us what you're working on. We'll explore where Beyond One can help.”
- Primary high-contrast white button “Start a project” and visible mailto link to temporary email; text links on dark need contrast. Optional orange accent mark, subtle brand texture only if original/approved. No fake scarcity or looping CTA.

### 12 — Footer
- White background or continuation of dark CTA only if consistent; prefer light for clear contrast. Logo, short studio descriptor, links to live routes, service links, email, privacy. Social links appear only if URL verified by owner. No newsletter until consent + service configured. Copyright dynamic year, Beyond One. Use no unverified company registration details.

## 6. Secondary page specifications

### Services hub
H1 “Creative services, connected by one direction.” Intro, three distinct service summaries with respective approved images/outputs and deep links, integrated engagement callout, FAQ subset if useful. Avoid repeating the full homepage verbatim.

### Individual services
Common template: H1 service name and audience-oriented outcome, concise description, approved service image, deliverables (4–6 clear rows), typical problems addressed, relevant process adaptations, conditional relevant case links, realistic FAQ and final contact CTA with preselected service. Do not promise results, deliverables or packages that the studio cannot support.

| Route | Proposed deliverables to approve |
|---|---|
| Branding | Discovery, positioning, logo/identity design, type and color system, guidelines, collateral assets |
| Websites | Information architecture, UI/UX, responsive web design, development, accessibility/SEO foundations, handoff |
| Digital marketing | Channel/audience strategy, campaign creative, social content planning, performance review, video/content coordination |

### Work archive and detail
A clean gallery rather than dense dashboard. Filter by service only if there are enough cases; use URL query state, wrapping accessible controls, “All” default and clear empty-filter message. No fake filtering. Cards contain title, one image, scope and optional industry/year. Case page: contextual title, cover, overview, problem, design approach, execution, approved image gallery, results if supported, reflection, next case and inquiry CTA. Image caption when meaningful. Related projects derived from shared data. Use a real 404 for nonexistent/unpublished slugs and do not index draft cases.

### About
H1 “A creative studio for the bigger picture.” Studio philosophy, three core capabilities, approach and values, conditional genuine team / credentials, closing contact CTA. Use supplied identity mockup as illustrative brand asset if suitable, not a false office photo. If owner provides founders, bios, location and founding date, verify before adding. Keep story concise.

### Contact
H1 “Tell us about your project.” Split desktop: left a short invitation and direct email; right form. Mobile stack. No invented location/hours/phone.
- Required: full name (2–100 chars), email (valid <=254), service interest (enum including Not sure), project description (10–2000 chars).
- Optional: company (<=120), website (http/https URL <=300), budget (optional owner-approved bands or Prefer to discuss), timeline (<=120 text). Do not require phone or budget unless owner requests.
- Privacy notice/link and explicit consent only to the extent necessary for actual processing; no prechecked marketing opt-in.
- Submit button “Send enquiry”; idle, validation, submitting, failure, rate-limited, and success states. Keep values on error, field-level plus accessible summary, focus first invalid input, role=status for result. Disable duplicate submit while sending. Show success only after server provider accepts; honest message: “Your enquiry has been sent.” Avoid guaranteed reply time.
- Direct email contact always available: suryavignesh723rk@gmail.com. Config fallback if form cannot deliver; never collect personal data merely to discard it. Gmail recipient is not the sending identity. Verify a sender address/domain and provider configuration before enabling production form.

## 7. Reusable component inventory

| Component | Variants / contract |
|---|---|
| Container, Section | Width default/narrow/wide; surface light/quiet/dark; spacing tokens only |
| Heading, SectionIntro | Visual variants independent of semantic element; text, lead optional; no redundant labels |
| Button, TextLink | Primary/secondary/tertiary; native button or link; hover/focus/disabled/loading |
| Header, MobileNav, Footer | Shared site config; responsive menu; verified links |
| MediaFrame | Ratio, source, alt, sizes, optional caption; original media loading policy |
| ServicePreview | Service data; image optional; semantic heading/link |
| WorkCard, WorkGrid | Typed approved projects; consistent crop and metadata; no nested interactive targets |
| ProcessSteps | Ordered data; responsive step sequence |
| ProofStrip, Testimonial | Conditional verified data; render null if unavailable |
| FAQAccordion | Native details/summary or accessible single-open accordion; no JS dependency for text |
| CTASection | Heading, description, single primary action, optional direct-contact link |
| Field, Select, Textarea, FormStatus | Label, help, error, required and disabled semantics |
| ContactForm | Schema, service preselection, synchronous client feedback and actual server submission |

For any future component, first identify purpose and fit, reuse tokens and primitives; document variant/props, meaningful states and responsive behavior, then test it within a real page. Do not make one-off custom palettes or new typography scales.

## 8. Tech stack and architecture

Recommended stack for a long-lived professional marketing site rather than overengineering.

| Layer | Selection | Rationale |
|---|---|---|
| UI framework | Next.js App Router + React + TypeScript strict | Server-rendered/static SEO, route structure, types |
| Styling | Tailwind CSS v4 + CSS custom properties | Custom art direction, consistent tokens, minimal runtime |
| Accessible controls | Native HTML; Radix only as required | Keyboard and assistive-tech behavior, unstyled primitives |
| Fonts and media | next/font, next/image, original assets | Layout stability, responsive formats and optimized loading |
| Interaction | CSS transitions; Motion for React only when needed | Smooth controlled motion, small JS |
| Icons | Lucide | Few consistent functional icons |
| Content | TypeScript typed local data or MDX only if later needed | Versioned, low complexity; expand to CMS after editorial demand |
| Forms | React local form/native + Zod on server | Validation and useful states; avoid dependency for simple form |
| Email | Resend server-side adapter (or equivalent approved provider) | Real contact delivery, configurable verified sender |
| Hosting | Vercel preview + production | Native Next deployment, env isolation, easy previews |
| QA | ESLint, TypeScript, Playwright, axe, Lighthouse | Functional, a11y and visual quality gates |
| Versioning | Git + pnpm lockfile | Reproducible installs and reviewable changes |

Use current stable compatible versions; do not invent exact versions or mix deprecated routing conventions. Consult current docs before setup. Node LTS supported by chosen Next version, packageManager field set to selected pnpm version. Avoid JS-heavy client SPA, generic dashboard kits, Firebase/database without an actual requirement. Next server route needed only for enquiry. Keep marketing pages static/pre-rendered as much as practical.

Suggested generation in an empty repo: run interactive or supported create-next-app CLI with TypeScript, ESLint, Tailwind, App Router, src directory, pnpm and @/* aliases; ensure existing AGENTS.md and blueprint are preserved (scaffold in temp directory if needed). Review generated files; install only used dependencies and pin lockfile. Do not overwrite an existing repo; inspect first.

### Suggested directory layout

```text
beyond-one/
├── AGENTS.md
├── BEYOND_ONE_WEBSITE_BLUEPRINT.md
├── public/
│   ├── brand/
│   ├── work/
│   └── studio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx
│   │   ├── services/
│   │   │   ├── page.tsx
│   │   │   ├── branding/page.tsx
│   │   │   ├── websites/page.tsx
│   │   │   └── digital-marketing/page.tsx
│   │   ├── work/page.tsx
│   │   ├── work/[slug]/page.tsx
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── privacy/page.tsx
│   │   ├── api/enquiry/route.ts
│   │   ├── not-found.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/{ui,layout,sections,forms}/
│   ├── config/site.ts
│   ├── content/{services,projects,faqs,studio}.ts
│   ├── lib/{enquiry-schema,email,seo}.ts
│   └── types/content.ts
├── tests/{unit,e2e}/
├── .env.example
├── .gitignore
├── package.json
└── pnpm-lock.yaml
```

Avoid directory placeholder files or unnecessary abstractions. Domain, routes, contact identity and verified socials centralized in site.ts. Service/project metadata owned by shared schemas, not duplicated within pages. Sample shape (no fabricated project records):

```ts
export const site = {
  name: "Beyond One",
  email: "suryavignesh723rk@gmail.com",
  description: "A creative studio for branding, websites and digital marketing.",
  // domain and socials only when verified; no invented values
} as const;
type ServiceId = "branding" | "websites" | "digital-marketing";
type Project = {
  slug: string; title: string; summary: string;
  services: ServiceId[]; approved: boolean;
  cover: { src: string; alt: string; width: number; height: number };
  challenge?: string; approach?: string; outcomes?: string[];
  gallery?: { src: string; alt: string; width: number; height: number }[];
  year?: number;
};
```

Filter projects by approved before presenting publicly. Prepare feature gates for work, testimonials and clients with no empty sections. Provide meaningful route metadata. Use site URL config only after owner approves final domain.

### Contact delivery contract
POST /api/enquiry accepts only documented fields, server validates Zod schema, request size and origin, honeypot/rate limit. Return 200/202 with success only on provider accepted response; 400 invalid input, 429 limited, 503 delivery unavailable, 500 unexpected with safe message. Store no data unless genuine business requirement and privacy review. Add integration tests with mocked provider; test real configuration independently in controlled preview.
```dotenv
# .env.example — blank secrets, not committed real credentials
SITE_URL=
RESEND_API_KEY=
ENQUIRY_FROM=
ENQUIRY_TO=suryavignesh723rk@gmail.com
```
Never send from visitor's unverified email; Reply-To is validated visitor email. Owner must set up verified sender domain and API key. Rate limiter/challenge must suit serverless deployment, not merely in-memory production claims. If not configured, direct email visibly available and form replaced by honest mailto route; no fake submission success.

### SEO & discoverability
Set titles and unique descriptions per service/route, social preview original to Beyond One, sitemap only published pages, robots rules for private preview and production. Descriptive URLs, canonical HTTPS domain once provided, Organization/ProfessionalService schema using actual name/contact/services only. Do not include unsupported rating, physical address or logo URL before valid. Use clear visible labels and media alt. Record Lighthouse locally; measure real-user metrics after launch if consent and analytics approved.

## 9. Delivery sequence for Antigravity

1. **Discovery & inventory**: read both files; inspect repo, images, current dependencies; list unresolved content and actual brand assets. Do not invent missing facts.
2. **Foundation**: scaffold or adapt project, implement tokens, typography, shared primitives, semantic shell, base SEO/config. Verify 320px/1440px early. Build one service card and CTA as representative test.
3. **Home**: create header, hero, service overview, conditional proof/work, process, about, FAQ, CTA and footer; ordered per section 5. Review desktop and mobile screenshots, fix balance before multiplying patterns.
4. **Pages**: build services hub/detail, about, contact, approved work pages and privacy draft. Ensure nav and context links resolve. Implement conditional sections using typed content.
5. **Contact**: server schema/provider integration, validation states, truthful email fallback, security controls and tests. Never send test emails to arbitrary parties without authorization; preview test address with owner.
6. **QA**: run build, lint, typecheck, accessibility tests, responsive screenshots, contrast, keyboard, reduced motion, performance, all links and form states; fix problems. Verify favicon, metadata, broken asset paths, route 404 and no hydration/console errors.
7. **Release**: provide preview, list content and configuration blockers, apply approved original assets, verify privacy and contact delivery. Deploy only to authorized account/domain. Document env vars and how content updates work.

## 10. Acceptance checklist
- [ ] Brand consistently white/ink/forest/orange; no copied CodeDale assets or design; official Beyond One logo used from approved clean source, or clearly plain text interim.
- [ ] Home proposition clear in first viewport; page rhythm, original media, CTA hierarchy and alignment intentional, not generic AI template.
- [ ] All routes match sitemap or are intentionally gated; nav, service CTA, filters, FAQ, mobile menu and form work; no placeholder or dummy interactions.
- [ ] Every visible claim, testimonial, client logo, project and metric approved; unsupported data absent.
- [ ] No clipping/scroll overflow at 320/375/768/1024/1440/1920, 200% zoom, portrait/landscape; headings wrap safely; no accidental blank gaps.
- [ ] Keyboard flow, visible focus, contrast, semantic headings, labels, accessible menu and disclosure, reduced motion; axe checks and manual review.
- [ ] Images optimized, sizes/dimensions correct; no CLS from images, no unexpected layout shifts; performance measured with environment noted.
- [ ] Typecheck, lint, build, e2e tests pass. Test real and invalid contact flow, rate-limited and unavailable states; no fabricated success. Direct email correct.
- [ ] No exposed secrets, spam controls and privacy notice reflect actual operation; no unapproved trackers or third-party integrations.
- [ ] Publish only after clean assets, ownership, privacy, approved content and sender configuration are ready. Clearly report remaining blockers.

## 11. Content/assets required from owner (not blockers for local visual prototype)

1. Clean vector/transparent logo, favicon mark and approved color swatches; current supplied business-card image is a brand reference and can be used as an approved illustrative image, not header logo.
2. Approved portfolio images, project names, descriptions/roles and client permissions; real testimonials and metrics if available.
3. Confirm company profile, team, location if desired, exact deliverables/capabilities, and whether video is a standalone offering.
4. Final business email/domain (currently temporary Gmail), verified social URLs, optional business phone.
5. Contact sender domain/API credentials (secret manager only), privacy/data retention decisions, authorized deployment target.

Use asset registry with source, usage rights, alt text, dimensions and publication approval. Store supplied images under public/brand and design-reference input outside public runtime assets if repository needs it. Never use CodeDale imagery as content. Do not ask for all inputs before building an honest preview: gate unapproved modules and flag readiness.

## 12. Antigravity handoff

Use **two Markdown files**, not a YAML-only config. Google Antigravity supports root AGENTS.md as a persistent workspace rule (see official documentation below).

1. Place AGENTS.md and BEYOND_ONE_WEBSITE_BLUEPRINT.md in the root of the repo. Add supplied logo/reference images for the agent to inspect, clearly labeling reference vs publishable art.
2. Open project in Antigravity. Check agent panel > Customizations > Rules; verify project AGENTS.md is loaded. Keep blueprint beside it; it is a project-specific product spec, not a second competing global rule.
3. Send this initial task:

> Read AGENTS.md and BEYOND_ONE_WEBSITE_BLUEPRINT.md in full. Inspect the repository and supplied Beyond One identity assets. Build the official Beyond One website from the blueprint, preserving the project rules for all current and future components. Use the CodeDale reference only for general design principles; create an original Beyond One visual direction. Use real approved assets and data only; hide missing proof modules. First establish tokens and shared primitives, then implement the homepage and all applicable routes, wire actual contact behaviour or honest fallback, and run the specified visual, functional, accessibility and performance checks. Show a working preview and report exact tests and remaining production blockers. Do not add unrelated features or alter the approved design system.

For future requests: “Read the workspace rules, implement [specific component] using existing tokens/primitives, maintain the surrounding design, test mobile/desktop and report the changes.” Retain both files under source control and edit only with owner approval when scope/design changes.

## References

- Reference website: https://www.codedale.tech/ (public page text inspected; full visual structure interpreted from user's screenshot).
- Brand source: user-provided Beyond One business card mockup, orange/green/white/black visual identity, user-provided temporary contact email.
- Antigravity rules: https://antigravity.google/docs/rules/?tab=ide
- Antigravity IDE setup: https://codelabs.developers.google.com/getting-started-agy-ide
- Next.js: https://nextjs.org/docs/app/getting-started
- Next image: https://nextjs.org/docs/app/getting-started/images
- Tailwind: https://tailwindcss.com/docs
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Motion: https://motion.dev/docs/react
- Resend: https://resend.com/docs
- Playwright: https://playwright.dev/docs/intro

The proposed copy, tech stack, layout, palette values and process are recommendations for Beyond One, not extracted proprietary CodeDale specifications or verified facts about Beyond One's operations. Owner approval is required for public commercial claims and final brand assets.
