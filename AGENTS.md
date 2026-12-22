# Chargerrr website repository instructions

## Product boundary

Chargerrr is the public website for Zappkraft Mobility Private Limited. The first release is a conversion-focused EV infrastructure site for India: B2B charging proposals, solution pages, approved charger catalogue content, partner enquiries, and contact capture.

Do not build an ERP, OCPP/session billing, DISCOM automation, or SaaS billing in this repository. Preserve any existing backend, authentication, routes, and brand assets when they are introduced.

## Engineering standards

- Prefer server-rendered/server components; add client code only for browser interaction.
- Keep feature code organized by business capability with shared UI and infrastructure kept separate.
- Validate all public input on the server, rate-limit lead endpoints, require consent, and never put PII in analytics events.
- Do not publish unverified metrics, partner logos, charger specifications, prices, or claims.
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

This is a documentation-first workspace with no application framework or dependencies installed. Next.js App Router and strict TypeScript are the intended direction; confirm the deployment target and existing API/CRM contract before bootstrapping the application.
