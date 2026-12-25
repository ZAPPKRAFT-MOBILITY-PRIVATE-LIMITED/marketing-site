# Chargerrr website requirements

## Goal

Generate qualified commercial leads and establish trust in Chargerrr as an EV charging infrastructure aggregation, procurement, installation, and project-management partner in India.

## Release 1 scope

- Responsive homepage using the approved tagline “Charge Anywhere. Drive Everywhere.” and a factual EV infrastructure explanation.
- Primary paths to explore a solution context and, once the approved contract exists, request a charging proposal or explore verified EV chargers.
- Solution content for residential societies, commercial/public charging, fleets, and enterprises.
- Five-step process: requirements, assessment, proposal, installation, go live.
- About, contact, partner enquiry, legal/privacy pages, and a charger catalogue route.
- B2B proposal intake collecting contact details, site type, city, capacity, available load, notes, product interest, and consent.
- Approved OEM/partner section using only verified logos and claims.
- SEO metadata, canonical URLs, sitemap, robots, structured data where supported, accessible semantics, and conversion events without PII.

## Functional acceptance criteria

1. Homepage renders the hero, two primary CTAs, four solution cards, proposal entry, process, partner section, and footer on mobile and desktop.
2. Every primary CTA resolves to a working proposal or catalogue flow.
3. Valid enquiries are server-validated and persisted to the approved backend/CRM before success is shown, with a unique lead ID.
4. Invalid or failed submissions retain entered values and show clear errors without false success.
5. Public lead endpoints have validation, rate limiting, access controls, consent handling, and duplicate-submission protection.
6. Catalogue items show only verified AC/DC specs and approved pricing or request-quote status. Checkout stays disabled until commercial, payment, shipping, and policy decisions are approved.
7. Release checks cover responsive journeys, accessibility, forms, existing routes, metadata, HTTPS, sitemap, monitoring, and rollback.

## Non-functional targets

- Mobile-first, keyboard accessible, and WCAG 2.2 AA intent for key journeys.
- p75 LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 when field data is available.
- Lighthouse SEO ≥ 95, accessibility ≥ 95, and performance ≥ 90 as release goals, measured rather than assumed.
- No PII in analytics; secrets remain server-side.

## Brand requirements

- Use the approved Chargerrr palette, Exo typography when webfont assets are supplied, tagline, mission and values documented in `docs/brand-guidelines.md`.
- Keep the current plain-text wordmark temporary until the approved logo asset is added; never publish the invented lightning mark as the official logo.

## Explicitly out of scope

Full ERP, OCPP or live charging-session billing, automated DISCOM approvals, SaaS billing, and B2C checkout before policy approval.

## Open decisions before implementation

- Confirm whether an existing backend/API/CRM exists and its lead schema.
- Confirm approved brand tokens, logo, imagery, OEM catalogue, prices, partner permissions, and claims.
- Confirm privacy/legal copy, analytics consent provider, deployment target, domain ownership, and release owner.
