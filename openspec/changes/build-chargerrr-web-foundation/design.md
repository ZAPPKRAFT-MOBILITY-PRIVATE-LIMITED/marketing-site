# Design: staged Chargerrr public foundation

## Product direction

- Purpose: turn an EV infrastructure requirement into a qualified Chargerrr conversation.
- Audience: property owners, RWAs, fleet/logistics operators, enterprises, and partners who need a credible next step rather than a generic brochure.
- Tone: reliable, accessible, intelligent and optimistic; use the approved black/blue/green/cyan/lime/yellow identity without decorative UI noise.
- Memorable detail: make the deployment path visible as a practical sequence from requirement to commissioned infrastructure.
- Primary action: `Get a charging proposal` / `Book a consultation`.
- Secondary action: `Explore EV chargers`.

## Brand guideline alignment

- Source: `docs/brand-guidelines.md`, derived from the supplied `Brand_Guideline_21 (1).pdf`.
- Tagline: `Charge Anywhere. Drive Everywhere.`
- Typography: Exo Black headlines, Exo Bold subheads, Exo Regular body copy. The current local Geist font is a temporary fallback until approved Exo webfont files are supplied.
- Colours: `#96C880`, `#CFD600`, `#F2E500`, `#99D4DF`, `#004899`, `#1D1D1B`.
- Logo: use the approved asset and clear space when supplied. Until then, use a plain text wordmark; do not treat the existing lightning glyph as an official logo.

## Architecture

### P0 routes

| Route | Intent | Primary action | Priority |
|---|---|---|---|
| `/` | EV charging infrastructure installation partner | Proposal | P0 |
| `/solutions/residential` | Charging for apartments/RWAs | Site assessment | P0 |
| `/solutions/commercial` | Commercial charging deployment | Consultation | P0 |
| `/solutions/fleet` | Depot/fleet charging infrastructure | Fleet brief | P0 |
| `/solutions/enterprise` | Multi-site enterprise deployment | Proposal | P0 |
| `/ev-chargers` | Approved charger catalogue entry | Request quote | P0 |
| `/contact` | General business contact | Contact | P0 |
| `/partners` | Partner acquisition | Partner enquiry | P0 |
| `/privacy` | Privacy and consent | — | P0 |

P1 routes (`/ev-chargers/[category]/[slug]`, `/compare`, `/tools/roi-calculator`, `/services/installation`, `/resources/*`, `/locations/[slug]`) are added only when their source data and assumptions are approved.

## Shared contracts before parallel work

- Route/content model: page title, H1, intent, audience, body sections, CTA, related routes, reviewer, source/update date.
- Metadata contract: title, description, canonical, OG image, robots policy, JSON-LD payload.
- Product contract: SKU, brand, category, power, connector, electrical attributes, compatibility, warranty, availability mode, source, verification date.
- Lead contract: lead type, contact, organisation, segment, location, site/use case, requirement, consent, source/UTM, idempotency key, and returned lead ID.
- Analytics contract: non-PII event name and aggregate properties only; never send name, phone, email, address, or free-text notes.
- ERP handoff identifiers: source lead ID, contact/customer ID when assigned, site ID when created, and opportunity/project type; do not duplicate ERP business rules in the public UI.

## Homepage sections

1. Navigation: crawlable links to solutions, chargers, installation, partners, resources, and proposal CTA.
2. Hero: explicit description of planning, procurement, installation coordination, and operations support; no unsupported scale claims.
3. Capabilities: structured service explanations with links, not vague benefit cards.
4. Solutions: residential, commercial, fleet, enterprise.
5. Services/process: requirement → assessment → proposal → execution → handover; distinguish Chargerrr coordination from qualified partner field work.
6. Proposal CTA/form: explain what the customer receives and why the information is needed.
7. Charger catalogue entry: approved products or enquiry mode only.
8. Partners/trust: verified relationships only.
9. FAQ: direct factual answers with sources/assumptions where needed.
10. Footer: legal links, company identity, contact, and crawlable internal links.

## UX and state contract

For every interactive surface, define loading, empty, error, partial, success, permission, keyboard, and reduced-motion behavior. Forms must have labels, inline errors, preserved values, clear consent language, and a safe retry path. The rendered finish gate covers at least `390x844` and `1440x900`.

## Technical decisions

- Prefer the approved Next.js App Router/server-rendered approach already targeted by the repository; do not migrate without an explicit decision.
- Use native HTML/CSS and existing project dependencies before adding a library.
- Keep client components limited to menus, forms, filters, calculator interactions, and other browser state.
- Use reusable metadata and JSON-LD utilities, but render only schema matching visible content.
- Use optimized WebP/AVIF assets and meaningful alt text; do not make key content image-only.
- Use a server boundary for leads. The adapter must fail closed when the backend/CRM contract is unavailable.
