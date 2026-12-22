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

## Delivery sequence

1. Audit and confirm runtime, backend, assets, deployment, and policies.
2. Establish foundation and design tokens.
3. Build landing page and conversion paths.
4. Add solution and partner pages.
5. Add verified AC/DC catalogue and quote flow.
6. Integrate lead capture.
7. Harden SEO, analytics, release checks, monitoring, and rollback.

## Risks

The repository currently has no implementation to inspect, so API contracts, authentication, assets, catalogue data, and deployment are unknown. Do not invent these boundaries or claims; resolve them before application bootstrap.
