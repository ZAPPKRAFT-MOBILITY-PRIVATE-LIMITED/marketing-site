# Architecture baseline

## Decision

Use a feature-based modular monolith in Next.js App Router with strict TypeScript. Keep presentation, application orchestration, business rules, data access, and infrastructure boundaries visible without introducing microservices.

## Target shape

```text
app/                  routes, metadata, server actions/route handlers
features/             landing, solutions, catalogue, leads, proposals
components/           shared accessible UI primitives
lib/                  validation, analytics, SEO, API clients
infrastructure/       backend/CRM adapters and runtime integrations
public/               approved brand assets and static SEO files
tests/                unit, integration, and browser journeys
```

Server components are the default. Client components are limited to forms, menus, filters, and other browser interactions. Public forms call a server boundary that validates with the eventual approved schema before reaching the CRM/backend adapter.

## Cloudflare deployment plan

### Target architecture

- Run the Next.js App Router site as one Cloudflare Worker using vinext and Workers Static Assets. Keep the current routes and server-side contact endpoint in the app Worker; do not add a permanent proxy hop.
- Use Workers Builds connected to this GitHub repository for CI/CD. Build and deploy `main` to production only after the `workers.dev` preview and release checks pass; enable branch previews with preview-specific settings and no production CRM, email, or data bindings.
- Put the public domain directly on the accepted app Worker. First inspect the existing `chargerrr-proxy` Worker and its custom-domain route in the Cloudflare account. If that Worker must remain, prefer a same-account service binding; keep HTTP proxying only if the account setup requires it.
- Keep the CRM as lead system of record. Validate consent, payloads, rate limits, and an idempotency key at the server boundary; persist the lead to CRM before enqueueing acknowledgement delivery. Do not add a second lead database until ownership and retention are approved.
- Use Cloudflare Email Service for the transactional acknowledgement if its beta status and delivery requirements are acceptable. Email Sending is available on Free and Paid, but Free is limited to verified destination addresses; arbitrary visitor addresses require Workers Paid. Otherwise use the approved external transactional sender. Use a Queue for retryable acknowledgement delivery and track terminal delivery failures.
- Use a hosted headless CMS for SEO-managed content and generate public pages at build time. Add a signed publish webhook/rebuild only if editors need content changes without a code push. Do not build a custom CMS on D1.
- The CRM, CMS, approved lead schema, consent/retention rules, sender domain, and account bindings are not confirmed in this repository. The lead route must stay fail-closed until these contracts are approved.

### Compatibility and release sequence

1. Inspect the Cloudflare account’s `chargerrr-proxy` Worker, custom-domain routes, current origin, DNS records, and any existing Git build connection. Do not change the route during this audit.
2. Run `npx vinext check` against the pinned Next.js 16.4.6 app and review the current vinext compatibility dashboard. Specifically exercise locale routes, `next/font/local`, static generation, metadata/sitemap, and `/api/contact` before adopting the adapter. Cloudflare currently recommends vinext for Next.js; use OpenNext only if a required compatibility gap blocks vinext.
3. Add vinext non-destructively, preserving the existing `next dev`/`next build` workflow while adding Worker build and local-runtime preview commands. Keep dependencies pinned and review generated config before committing it.
4. Connect Workers Builds to a dedicated staging Worker first. Run typecheck, production build, route/form/consent checks, browser accessibility checks, and a lead/email sandbox journey there. Protect previews from indexing and keep their bindings isolated from production.
5. Confirm CRM and CMS contracts, sender-domain verification, secrets, and retention policy. Store credentials as Worker secrets/build secrets; never commit them. Keep PII out of analytics and logs.
6. After founder acceptance, connect the production Worker and `www.chargerrr.com`/apex hostnames as intended. Move the custom-domain route from the old Lovable proxy to the app Worker, preserving mail DNS. Smoke-check locale pages, assets, metadata, contact failure/success paths, acknowledgement delivery, and logs.
7. Keep the former proxy upstream and previous Worker deployment available for rollback. If checks fail, restore the original proxy route/upstream; a code rollback alone does not restore changes made in CRM/email resources.

### Release acceptance and rollback

- The production build and typecheck pass under the Worker adapter; all public routes and static assets work at the production origin.
- A test lead with consent is accepted once by the CRM, duplicate submissions are idempotent, and the acknowledgement is delivered or visibly queued for retry without exposing PII in analytics.
- SEO pages render approved CMS content, and the sitemap/canonical origin match the accepted production hostname.
- The old Lovable destination remains recoverable until post-cutover checks are complete. Roll back the hostname route first if public behavior or lead delivery fails.

## Delivery sequence

1. Audit and confirm runtime, backend, assets, deployment, and policies.
2. Establish foundation and design tokens.
3. Build landing page and conversion paths.
4. Add solution and partner pages.
5. Add verified AC/DC catalogue and quote flow.
6. Integrate lead capture.
7. Harden SEO, analytics, release checks, monitoring, and rollback.

## Cost and cutover

Current published Workers pricing lists Free at 100,000 requests per day and a 10 ms CPU limit. Workers Paid starts at $5 USD/month and includes 10 million requests and 30 million CPU milliseconds monthly, with usage-based overages. Budget Paid for SSR/API production and arbitrary-recipient acknowledgement email. CMS and CRM costs depend on selected vendors; queue/email usage and limits should be checked at vendor selection. Static assets can remain on Workers Static Assets. Keep the existing public route on the old proxy until preview and production acceptance, then cut it over to the app Worker. Planning does not deploy or change DNS.

## Risks

The proxy configuration and Cloudflare account settings are not present in this checkout, and the local `cf` CLI is unavailable. The current proxy route, Worker Builds state, and DNS records therefore remain unverified. The app also has no confirmed CRM, CMS, email sender, approved lead schema, or privacy/retention rules. Resolve these before enabling lead capture or public cutover.
