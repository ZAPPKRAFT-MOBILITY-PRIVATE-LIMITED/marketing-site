# Build Chargerrr web foundation and P0 acquisition surface

## Why

The ERP BRD defines Chargerrr as an EV infrastructure operating system, but the current delivery stage is the public acquisition layer. The website must explain the business clearly, earn qualified enquiries, and establish the SEO/GEO and integration boundaries needed for the later project lifecycle.

## Outcome

Deliver a responsive, accessible, search-first public website foundation with:

- A deliberate white, lime-green, and dark-green Chargerrr visual direction.
- A crawlable homepage explaining what Chargerrr does and who it serves.
- Dedicated P0 solution routes and a basic charger catalogue entry point.
- A secure proposal/consultation lead flow with consent and a stable backend/CRM contract.
- Reusable metadata, canonical, sitemap, robots, breadcrumb, and JSON-LD foundations.
- A documented handoff from website lead to the future ERP lifecycle.

## BRD Traceability

- ERP BRD sections 1–5: positioning, hybrid managed/referral model, customer acquisition, and lifecycle.
- ERP BRD FR-01 and FR-02: lead capture and customer/site boundary.
- ERP BRD sections 10–12: notifications, auditability, and future integration boundaries.
- SEO/GEO architecture prompt: P0 homepage, solution pages, proposal form, basic catalogue, technical SEO, and conversion events.

## Scope

### P0 — build first

- Repository/stack and deployment decision.
- SEO/GEO route, content, metadata, structured-data, analytics, and design contracts.
- Shared accessible design system.
- Homepage and navigation.
- Proposal/consultation lead capture.
- Solution pages for residential, commercial, fleet, and enterprise.
- Basic `/ev-chargers` catalogue landing page using only approved product data.
- Release checks for responsive behavior, accessibility, crawlability, lead failure states, and no-PII analytics.

### P1 — after P0 is accepted

- Structured product detail pages and comparison.
- ROI calculator with approved assumptions and visible methodology.
- Installation service page, cost guides, verified locations, and approved FAQs.

### P2 — after evidence exists

- Case studies, knowledge centre expansion, research content, and broader location coverage.

### Explicit non-goals for this change

- ERP modules, project operations, DISCOM tracking, procurement, finance, admin dashboards, partner portals, or SaaS billing.
- Public station discovery, live availability, OCPP/OCPI operations, or charging-session billing.
- Checkout or pricing claims before commercial, payment, shipping, tax, warranty, and approved catalogue decisions exist.

## Acceptance Criteria

- Public pages are server-rendered or statically generated where the chosen stack supports it.
- Each indexable route has unique title, description, canonical URL, heading structure, internal links, and appropriate JSON-LD.
- Homepage communicates the customer problem, Chargerrr's role, service scope, target segments, process, and primary conversion action in crawlable HTML.
- Proposal submission is server-validated, consent-aware, rate-limited/spam-protected, failure-safe, and connected only to a confirmed backend/CRM contract.
- Form errors retain entered values; success is shown only after persistence succeeds; the lead identifier is returned without exposing PII to analytics.
- Solution and catalogue content contains no unverified metrics, partner logos, product specifications, certifications, prices, or ROI promises.
- Keyboard navigation, visible focus, labels, contrast, reduced motion, mobile layout, loading/error/success states, sitemap, robots, and broken-link checks pass.
- A versioned lead payload maps cleanly to the later ERP entities: lead, contact/customer, site, opportunity/project type, and source.

## Dependencies and Risks

- Dependencies: approved brand assets/copy, deployment target, backend/CRM lead endpoint, privacy/legal text, analytics consent, approved product data, and release owner.
- Risk: missing external contracts can block persistence or force rework; use a typed adapter boundary and do not invent a live integration.
- Risk: SEO/GEO expansion can delay lead generation; ship P0 only and defer P1/P2 content until evidence exists.

## Rollback

Each phase is independently deployable. Revert the phase's routes/components and disable its navigation links without changing ERP data. Keep the lead contract backward-compatible and preserve submitted records during rollback.
