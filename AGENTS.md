# Beyond One — permanent project rules

> Place this file at the repository root as `AGENTS.md`. These are mandatory instructions for every implementation, refactor, new route, section, component, or design revision. Read `BEYOND_ONE_WEBSITE_BLUEPRINT.md` before starting work that affects site structure or content.

## 1. Mission and non-negotiables

Build the official website for **Beyond One**, a creative studio offering branding, websites and digital marketing, with video as a supporting capability. Speak to established companies, marketing leaders, founders and teams that value thoughtful design and reliable execution. Make it look like an independently designed, art-directed studio site, not a generic agency template.

The reference is https://www.codedale.tech/ and the user-provided full-page screenshot. Borrow broad design principles only: restrained white space, purposeful hierarchy, media-led storytelling, clear service architecture and an intentional path to enquiry. Do not copy its exact composition, text, artwork, icons, client projects, logos, distinctive interaction patterns or branding. Beyond One must be recognizable independently. Use the supplied Beyond One identity and original/approved imagery.

Priority: explicit user requirements and accessibility/security > these persistent rules > blueprint > implementation convenience. Do not silently change approved design tokens, layout patterns, typeface, navigation, public claims, or branding to complete an unrelated task. If a new request conflicts with the design system, explain the conflict and ask before changing the system. Never replace functioning code or unrelated design simply because a generator can.

## 2. Foundation and source of truth

- Use Next.js App Router, React, TypeScript strict mode, Tailwind CSS v4 and native CSS custom properties; use stable mutually compatible versions verified against official docs, tracked in the lockfile.
- Use pnpm, Next.js server components by default, small client islands for interactive controls, next/image, next/font, Lucide only for restrained functional line icons, CSS transitions first and Motion for React only for intentional sequences.
- Accessible primitives (native HTML where enough; Radix for complex dialog/menu if needed). No prebuilt themed template or wholesale component library look. Zod for form validation; server-only email adapter (e.g. Resend) for enquiries. Playwright, axe and ESLint for verification. Vercel is the default deployment target; do not couple the visual layer to it.
- Shared site data in `src/content/` and config in `src/config/site.ts`; shared tokens in `src/app/globals.css` (or a single imported tokens.css). Design primitives in `src/components/ui/`; composed sections in `src/components/sections/`. Never hardcode repeated contact information.
- No redundant frameworks, runtime animation engines, database, CMS, authentication or analytics until the actual feature requires them. Avoid dependencies for trivial logic.
- Never use fake production data. Public email is temporarily **suryavignesh723rk@gmail.com**; keep one config value and reference it everywhere. Never infer phone, physical address, legal entity, social links, client names, metrics, awards, team, availability or testimonials.

## 3. Brand tokens (provisional from supplied logo mockup)

White and near-black are the functional primaries. Green anchors identity; orange punctuates attention. Values are visually estimated from the provided raster reference, not an official brand-standard swatch; approve/refine when original vector art arrives. Set the semantic values once. Use CSS variables in every component; avoid raw hex colors, ad hoc pixel values and unapproved utility palette classes outside the token file.

| Token | HEX | Application |
|---|---|---|
| --color-canvas | #FFFFFF | Default page and main sections |
| --color-surface | #F7F7F4 | Occasional quiet bands, panels |
| --color-text | #161816 | Primary copy, dark CTA |
| --color-text-secondary | #4D5752 | Supporting copy |
| --color-muted | #646B67 | Small secondary labels on white |
| --color-border | #E0E4E0 | Nonessential dividers |
| --color-control-border | #818A83 | Interactive boundaries when needed |
| --color-brand | #07513F | Forest green, hero accent, feature panels |
| --color-brand-deep | #063329 | Deep green, closing CTA, dark surfaces |
| --color-accent | #F47722 | Orange, small marks, emphasis; dark text on orange |
| --color-accent-ink | #A13E10 | Text/link accent on light background if needed |
| --color-on-dark | #FFFFFF | Text on dark green/black |
| --color-on-dark-muted | #D1DED6 | Secondary text on dark |
| --color-focus | #07513F | Focus on white |
| --color-focus-dark | #F6B481 | Focus on dark surfaces |
| --color-error | #B42318 | Validation (semantic exception) |
| --color-success | #07513F | Confirmation |

Approximate surface balance: 75% white/light, 15% dark/green, 10% imagery/accent; orange should remain sparse, not a dominant full-page background. Never use orange as small text on white or white body copy on orange without contrast verification. Gradient use limited to asset/art direction, not an automatic background. Project imagery may retain its original colors. Verify WCAG 2.2 AA contrast for actual pairs (4.5:1 body, 3:1 large text and essential non-text indicators); adjust semantic pair if necessary. Do not use color alone for status, links, or errors.

Logo: user image contains a condensed BEYOND wordmark, orange ONE tab and a green/orange radial mark. Request/use clean transparent SVG or PNG logo supplied by owner; do not type a substitute pretending to be the real mark. Do not put business-card mockup on navigation or crop shadows into a logo. If only mockup is available, use accessible plain “Beyond One” text until clean artwork is supplied. Keep clear space at least 0.5x logo height; preserve proportions, no stretching, filters, or recoloring.

## 4. Typography

- Proposed family: Manrope variable for headings and body (self-host via next/font). Use a licensed file and sensible system fallback. Use a separate condensed display treatment only if an approved brand typeface is supplied; the wordmark is artwork, not the body font.
- Weight: H1 700–800; H2 650–750; H3 600–700; paragraph 400–500; label 600. Do not use all-caps paragraph copy. Use sentence case, short headlines, comfortable reading widths and optical letter spacing.
- Fluid sizes in rem, based on 16px root. Map named text variants to tokens rather than setting typography per section.

| Style | Desktop target | Mobile target | Line height / tracking |
|---|---:|---:|---|
| Hero heading | 72–88px | 40–48px | 1.02–1.08 / -0.055em |
| Section heading | 44–56px | 30–36px | 1.10 / -0.035em |
| Subheading | 26–32px | 22–26px | 1.18 / -0.025em |
| Card title | 21–24px | 20–22px | 1.25 / -0.02em |
| Lead | 18–20px | 17–18px | 1.55 |
| Body | 16–17px | 16px | 1.6 |
| Metadata | 13–14px | 13–14px | 1.45 |
| Button/nav | 14–15px | 15–16px | 1.25 / normal |

Use clamp() for fluid display type; e.g. hero clamp(2.5rem, 5.5vw, 5.5rem). Body max width 62–70ch, hero width <= 18ch (adapt to copy), section intro <= 58ch. Maintain natural line breaks; never force a desktop break on mobile. No text smaller than 13px in normal content. One H1 per route, logical H2/H3 hierarchy, semantic headings separate from visual variants.

## 5. Layout and rhythm

- A 12-column grid desktop (>=1024px), 8 tablet (768–1023px), 4 mobile (<768px); max content width 1248px, outer gutters 64px at >=1440, 48px desktop, 32px tablet, 20px phone; 16px narrow phones. Use fluid widths, not fixed viewport layouts.
- Grid gap 24px desktop, 20 tablet, 16 mobile. Large sections 112–144px vertical whitespace desktop, 80–96 tablet, 56–72 mobile. Related text groups 8/12/16/24px; group-to-grid 32/40/48px.
- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 72, 80, 96, 112, 128, 144. Use these named variables/utilities. Exceptions require a documented optical or technical reason.
- Rounded corners: 8px small controls, 12px media, 16px cards, 24px feature/callout. Pill only for selected small CTAs/filters. Use thin borders rather than dropping heavy shadows everywhere. Shadow tokens: subtle 0 2px 8px rgb(6 51 41 / .05), elevated 0 12px 32px rgb(6 51 41 / .10). Use only when layering is meaningful.
- Each section must have one dominant idea, a consistent left edge and clear spacing. Alternate editorial, media-led, list and grid compositions; do not turn every section into interchangeable rounded cards, centered stacked headings, bento tiles or numbered badges. Do not introduce gratuitous framed containers around text.
- No horizontal overflow, absolute layout for normal content, fixed-height text areas, duplicate mobile/desktop DOM, or overlapping content. Full-bleed images may intentionally extend inside a clipped media wrapper only.
- Main header: visually light white surface, one logo, limited nav, one principal CTA. Sticky optional with compact shadow/border after scroll; avoid distracting frosted glass. Mobile menu is keyboard-operable, dismissible and has focus management. Footer is structured and minimal.

## 6. Art direction and interaction

- Primary visual evidence: real brand identity, website screenshots, campaign work, video stills and approved photography. Design original abstract brand-inspired marks only if needed; green/orange accent shape can echo the approved radial symbol but not masquerade as a logo. No stock laptop-office filler, pseudo-3D blobs, AI gradients, fake editor UI, generic sparkle illustrations, random emoji, or invented company logos. Avoid repetitive identical mockups.
- Use approved project images with strong crop, deliberate ratio and clear responsibility. Prefer 4:3 or 16:10 for case covers; 16:9 video; 3:2 editorial photography. Use consistent padding and object-position per project. Reserve aspect-ratio and intrinsic dimensions; use WebP/AVIF where appropriate, explicit sizes and lazy loading below fold; prioritize only actual LCP image. For meaningful media alt text describes content, decorative art alt empty. No unlicensed downloads.
- Buttons: primary near-black or green fill with white label; secondary clear/white bordered, tertiary underlined link/arrow. One primary per content group. 44px minimum hit area, 12–16px horizontal spacing between small targets. Visible hover/focus, pressed, disabled and loading states; never rely on hover alone. Keep button labels concrete (e.g. Start a project, Explore branding). Avoid animation on disabled controls.
- Link vs button: anchors for navigation and mailto, buttons for actions. All routes, nav, filters, accordions and CTAs must work; no href="#", dummy contact form, inert socials, click-only divs, or hover-only essential information.
- Motion: 150–220ms controls, 240–360ms reveals, 350–500ms larger transitions; easing cubic-bezier(.22,1,.36,1). Fade + 8–16px travel, no large bounced cards, perpetual parallax, forced progress loader or scroll hijacking. Animate transform/opacity, never layout-heavy effects by default. Keep the initial content visible without JS; ensure keyboard/focus and reduced-motion users can access everything. No autoplay audio; video controls and captions/transcripts as applicable.
- Build a mobile-first site, then tablet/wide enhancements. Media never hides core copy. Touch menu, cards and form must be usable on real phones. At 320px make all content fit with no clipping; at ultrawide constrain layout. Ensure zoom to 200% works.
- Every new component must derive its variants, spacing, type, colors, states and motion from shared tokens. Prefer composition; do not fork Button, Section, Card, Container, Heading or Field for one use. Build a new primitive only if no appropriate one exists. Keep CSS scoped.

## 7. Content quality

Businesslike, confident, concise; speak plainly about what we deliver and how. Avoid empty AI phrases ("revolutionary digital journey", "unlock success", "in today's fast-paced world", repeated superlatives), excessive semicolons, decorative tags and repetitive claims. Prefer specific deliverables and short natural sentences. Do not publish an unsupported guarantee, fake company affiliation, fictional case result, invented review, inflated numbers or an artificial scarcity message. Use only user-approved facts. Explicitly marked concept projects may appear only if approved and visually separated from client engagements. Omit unverified modules entirely rather than filling them with false data. Never publish placeholder copy, broken URLs, lorem ipsum, "[TBD]" or template branding.

## 8. Implementation and security

- Type-safe interfaces and data schemas; no any, no suppressed diagnostics, no unnecessary effects, no duplicated magic data. Separate display, business logic and side effects. Server-only secrets. Validate all data on server (including enum, length, format and size); sanitize/escape rendered content; never interpolate raw user HTML.
- Use email provider only from server route handler. Configure recipient via server environment or site config fallback. For provider, verify an owned sender/domain and use visitor email only as Reply-To. Honeypot + production-grade distributed rate limiting or challenge if public traffic demands it; validate origin, meaningful failure codes and no public stack traces. Do not log full form payloads unnecessarily. No secret in NEXT_PUBLIC_. If email is not configured, provide honest direct mailto fallback; never simulate form success. Do not expose admin or insecure endpoints.
- Semantic HTML landmarks, skip link, accessible names, focus visible, correct form labels/helper/errors, aria-expanded only where warranted. Native details/summary or accessible accordion. Dialog/menu keyboard behavior, Esc, focus restoration. Handle empty/loading/error/success and reduced motion. WCAG 2.2 AA target.
- SEO: distinct title/description, canonical URLs only after domain confirmation, Open Graph originals, robots/sitemap, descriptive links, Organization/ProfessionalService structured data using verified facts only. No fake aggregateRating or duplicated SEO claims. Privacy policy must reflect actual data handling.
- Production targets: mobile p75 LCP <=2.5s, INP <=200ms, CLS <=0.1 when field data is available; local Lighthouse mobile target >=90 performance and >=95 accessibility/SEO (not a guarantee; record environment and exceptions). Avoid loading noncritical JS, third-party tags, excessive font weights and unoptimized assets. No autoplay heavy video, giant WebGL, or unnecessary carousel libraries.
- Use minimal analytics only if approved; respect relevant consent and privacy configuration. Do not silently add trackers.

## 9. Mandatory change workflow

1. Inspect existing repository, relevant route, design tokens, primitives, and blueprint. Identify what is already implemented; reuse it.
2. For any requested addition, specify its purpose, placement, component variants, data needs, responsive behavior, and interaction states. Make minimal scoped changes. Do not modify unrelated sections.
3. Implement with semantic structure, shared styles, content config and real interactions. Follow any explicit visual request only within approved brand rules.
4. Run format/lint, typecheck, production build and relevant unit/e2e tests. Preview at 320, 375, 768, 1024, 1440 and 1920px, inspect real screenshots for alignment, wrapping and spacing, check keyboard and reduced-motion. Fix regressions before delivery.
5. Test every changed link, CTA, form path and responsive interaction. Check axe, focus, contrast and console; check image sizing and network/performance. Verify content accuracy and no fake evidence.
6. Report concise changes, exact tests run/results, known blockers and assets/config still needed. Never claim unrun tests or successful delivery that did not happen.

A new component is not complete until it looks native to Beyond One in both light and dark contexts where applicable, is responsive, accessible, functional, and uses shared tokens. Update rules only with the owner's approval.

## References / setup

- User-provided full-page CodeDale screenshot + Beyond One business card logo mockup; reference only, not a clone.
- Website reference: https://www.codedale.tech/
- Antigravity rule discovery: https://antigravity.google/docs/rules/?tab=ide (root AGENTS.md is supported). Check IDE Customizations > Rules to ensure it is loaded.
- Framework: https://nextjs.org/docs/app/getting-started
- CSS: https://tailwindcss.com/docs
- Image optimization: https://nextjs.org/docs/app/getting-started/images
- Accessibility: https://www.w3.org/TR/WCAG22/

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
