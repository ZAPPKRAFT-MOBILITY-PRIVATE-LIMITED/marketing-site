## ADDED Requirements

### Requirement: Follow the approved Chargerrr brand system

The public website SHALL use the approved Chargerrr brand guidance recorded in `docs/brand-guidelines.md` and SHALL NOT invent logo, typography, colour, partner, product, or company claims.

#### Scenario: A public page renders brand identity

- **WHEN** a visitor views an indexable public route
- **THEN** the page uses the approved Chargerrr palette and tagline where relevant, preserves logo clear-space rules, uses Exo when approved webfont assets are available, and falls back without misrepresenting an unapproved logo asset

#### Scenario: A brand asset is unavailable

- **WHEN** the approved vector logo or Exo webfont is not present in the repository
- **THEN** the site uses a clearly temporary text wordmark/local font fallback and does not publish the invented lightning glyph as the official logo

### Requirement: Establish a staged public web foundation

The website SHALL provide a server-rendered or statically generated, mobile-first, accessible public foundation for Chargerrr's ERP product without implementing ERP operations in the marketing-site repository.

#### Scenario: Visitor lands on the homepage

- **WHEN** a visitor opens `/`
- **THEN** the page clearly explains what Chargerrr does, who it serves, the deployment path, and the next actions to request a proposal or explore chargers

#### Scenario: Visitor navigates the public site

- **WHEN** a visitor uses the primary navigation or footer
- **THEN** every P0 destination is a crawlable link with a meaningful label, valid response, responsive layout, and visible keyboard focus

#### Scenario: Unsupported platform capability is requested

- **WHEN** a feature concerns ERP operations, live station discovery, OCPP/OCPI operations, charging sessions, DISCOM automation, or SaaS billing
- **THEN** the feature is deferred to the ERP/lifecycle stream and no implementation is added to the P0 public foundation

### Requirement: Make indexable content understandable to search and generative systems

Every indexable P0 page SHALL expose factual, reviewable content in HTML and have unique metadata, canonical URL, internal links, and applicable structured data.

#### Scenario: Search crawler requests a P0 route

- **WHEN** a crawler requests the homepage, solution, catalogue, contact, or partner route
- **THEN** it receives indexable content with a unique title/description, semantic headings, canonical URL, appropriate robots policy, and links to related pages

#### Scenario: Structured data is emitted

- **WHEN** a page emits JSON-LD
- **THEN** the schema matches visible content and approved facts; no unsupported price, metric, partner, certification, compatibility, or ROI claim is emitted

#### Scenario: GEO content is written

- **WHEN** a page answers an EV infrastructure question
- **THEN** it gives a direct factual answer followed by assumptions, scope, source/update information, and a relevant conversion path where those facts are approved

### Requirement: Capture qualified leads safely

The website SHALL submit proposal, consultation, contact, and partner enquiries through a server boundary with validation, consent, spam/rate protection, idempotency, and a confirmed persistence adapter.

#### Scenario: Valid proposal is submitted

- **WHEN** the visitor submits valid required fields and consent
- **THEN** the server validates and persists the lead, returns a lead identifier, shows success only after persistence, and records no PII in analytics

#### Scenario: Invalid or failed submission occurs

- **WHEN** validation fails or the backend/CRM is unavailable
- **THEN** entered values are retained, specific recovery guidance is shown, no false success is displayed, and the failure is logged without exposing secrets or unnecessary personal data

#### Scenario: Duplicate submission is retried

- **WHEN** the same idempotency key is submitted again
- **THEN** the system does not create a duplicate lead and returns the existing result or a safe retry response

### Requirement: Preserve the future ERP lifecycle boundary

Public lead data SHALL be shaped so it can hand off to the ERP without duplicating ERP workflow rules.

#### Scenario: A qualified web lead is handed off

- **WHEN** the approved integration creates an ERP record
- **THEN** the handoff preserves source lead ID, contact/customer identity when assigned, site identity when created, segment, project type, consent basis, and attribution

#### Scenario: Managed and referral paths diverge later

- **WHEN** an ERP workflow classifies a project as managed or referral-only
- **THEN** the public site remains a lead/origin surface and does not misrepresent referral value as Chargerrr project revenue

### Requirement: Meet conversion and accessibility quality gates

P0 public journeys SHALL be verified on mobile and desktop with keyboard access, visible focus, readable contrast, semantic forms, stable responsive layout, and explicit loading/error/success states.

#### Scenario: Visitor uses keyboard or assistive technology

- **WHEN** the visitor navigates the header, CTA, form, errors, and success state without a pointer
- **THEN** focus order is logical, controls are labelled, errors are associated with fields, and the next safe action is clear

#### Scenario: Release candidate is evaluated

- **WHEN** the P0 release checks run
- **THEN** broken links, missing/duplicate metadata, canonical URLs, sitemap, robots, structured data, crawlable HTML, responsive behavior, and lead failure paths are checked before approval
