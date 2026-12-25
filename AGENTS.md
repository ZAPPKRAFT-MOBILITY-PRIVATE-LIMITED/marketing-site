# Chargerrr website repository instructions

## Product boundary

Chargerrr is the public website for Zappkraft Mobility Private Limited. The first release is a conversion-focused EV infrastructure site for India: B2B charging proposals, solution pages, approved charger catalogue content, partner enquiries, and contact capture.

Do not build an ERP, OCPP/session billing, DISCOM automation, or SaaS billing in this repository. Preserve any existing backend, authentication, routes, and brand assets when they are introduced.

## Engineering standards

- Prefer server-rendered/server components; add client code only for browser interaction.
- Keep feature code organized by business capability with shared UI and infrastructure kept separate.
- Validate all public input on the server, rate-limit lead endpoints, require consent, and never put PII in analytics events.
- Do not publish unverified metrics, partner logos, charger specifications, prices, or claims.
- Treat `docs/brand-guidelines.md` and the supplied Brand Guidelines PDF as the identity source of truth; do not invent or redraw the logo.
- Build accessible keyboard flows with semantic HTML, visible focus states, and WCAG 2.2 AA intent for key journeys.
- Use strict TypeScript and small, independently testable changes.
- Introduce dependencies only when a real requirement justifies them.

## Delivery workflow

Use ECC skills selectively, Ponytail mode for the smallest complete change, and OpenSpec for durable feature proposals/specifications:

Requirements → OpenSpec proposal/spec → architecture → design → implementation → tests → review → deployment → monitoring.

## Working rules

- Use the installed ECC skill that matches the task; do not duplicate ECC skills inside this repository.
- Keep OpenSpec changes focused and sequence them by dependency. Reconcile existing capabilities before adding new ones.
- Keep active proposals and their artifacts under `openspec/changes/`; archive completed and accepted changes, and update `openspec/specs/` with the resulting current requirements. Avoid duplicate summaries of the same change.
- Use Ponytail mode to avoid speculative abstractions, dependencies, configuration, and documentation.
- Before substantial work, record acceptance criteria, affected routes/contracts, dependencies, risks, and rollback.
- Afterward run the relevant lint, type, unit, browser, accessibility, and production-build checks.

## Current repository state

The repository now contains a Next.js App Router implementation with strict TypeScript, Tailwind CSS v4, server-rendered route shells, and uncommitted user work. Preserve existing functionality and uncommitted changes. Confirm the deployment target, approved content, and existing API/CRM contract before expanding the application.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Skill orchestration

Use only the skill relevant to the current task. Read its complete `SKILL.md` before applying it; do not invoke every skill indiscriminately.

| Capability | Required skill or available equivalent | Use when |
|---|---|---|
| Creative direction, composition, hierarchy | `frontend-design` (if installed); otherwise `ecc:frontend-design-direction` | Establishing or revising visual direction and page composition |
| Design system, typography, colour, responsive specs | `ui-ux-pro-max` (if installed) | Defining detailed interface and component specifications |
| React/Next.js architecture and performance | `vercel-react-best-practices` (installed at `/Users/ashishverma/.agents/skills/vercel-react-best-practices`); otherwise `ecc:react-performance` and `ecc:nextjs-turbopack` | Implementing or reviewing React and Next.js code |
| Visual critique and refinement | `impeccable` (installed globally under `/Users/ashishverma/.agents/skills/impeccable`) | Auditing and refining an existing visual implementation |
| Accessibility, usability and interface compliance | `web-design-guidelines` (installed at `/Users/ashishverma/.agents/skills/web-design-guidelines`); otherwise `ecc:frontend-a11y` | Reviewing interaction quality, semantics and WCAG intent |
| Browser verification | Playwright CLI, when available; otherwise `ecc:browser-qa` | Responsive checks, screenshots, keyboard flows and functional journeys |
| Performance, accessibility and SEO measurement | Lighthouse CLI, when available | Release audits; treat results as lab measurements, not field Core Web Vitals |

Do not install missing skills or dependencies without explicit approval. Do not execute unverified third-party scripts.

## Engineering standards

- Use strict TypeScript and preserve existing repository conventions where they are sound.
- Prefer React Server Components and server rendering; use Client Components only for required browser interaction.
- Minimize client-side JavaScript and use reusable, composable components without speculative abstractions.
- Separate presentation, business logic and data access. Keep public lead validation and persistence behind a server boundary.
- Preserve existing routes, functionality, APIs, secrets and uncommitted user changes.
- Run formatting, linting, type checking, tests and a production build before declaring implementation complete.
- Never expose secrets, credentials or personally identifiable information in analytics events.

## Design standards

- `DESIGN.md` is the visual source of truth and `PRODUCT.md` is the product/content source of truth.
- Keep typography, spacing, colour, component states and responsive behavior consistent.
- Avoid generic SaaS templates, excessive cards, unnecessary gradients and decorative clutter.
- Use intentional whitespace, clear hierarchy and business credibility over novelty.
- Design for 375px, 768px, 1024px and 1440px widths, with mobile and desktop behavior explicitly checked.
- For a substantial visual or motion change, agree on a reference or storyboard and what visitors should visibly experience on desktop and mobile before implementing. Use Ponytail to limit implementation complexity, not the approved visual goal.

## Accessibility standards

Target WCAG 2.2 AA intent: semantic HTML, keyboard navigation, visible focus, labelled forms, associated validation errors, sufficient contrast, meaningful alt text, accessible interactive controls, reduced-motion support and no unnecessary horizontal overflow.

## Performance standards

Target p75 Core Web Vitals of LCP <= 2.5s, INP <= 200ms and CLS <= 0.1 when real-user data is available. Use image optimization, efficient font loading, lazy loading where appropriate, code splitting and server rendering. Lighthouse is a diagnostic lab signal, not proof of field performance.

## SEO standards

- Use server-rendered or statically generated public content where appropriate.
- Give each indexable page a unique title, description, canonical URL, Open Graph metadata and semantic heading hierarchy.
- Maintain descriptive URLs, internal linking, sitemap and robots.txt.
- Emit structured data only for visible content and verified business information.

## Audit and approval rules

- Report audit findings before editing, categorized by severity and business impact.
- Explain proposed changes and wait for approval before applying audit fixes.
- Make no unrelated changes. Do not commit, push or deploy without explicit approval.
- Do not proceed to the next development stage without approval.

## Reporting standards

Every task handoff must report skills used, decisions made, files created/modified and why, commands executed, test results, known issues, local verification instructions and the recommended next action.

For visual handoffs, verify the exact preview URL serves the latest build and retire stale previews started for the task. Link to the start of the interaction and include a short recording for motion changes. Passing browser assertions verifies behavior, not that the visual direction matches the approved reference.
