# Chargerrr product foundation

## Product boundary

Chargerrr is the public EV charging infrastructure website for Zappkraft Mobility Private Limited. The MVP helps Indian commercial decision-makers understand charging options, evaluate fit, and begin a qualified business conversation. It is not an ERP, OCPP/session-billing system, DISCOM automation tool, SaaS billing product, or B2C checkout.

## Product promise

Make the path from an EV charging requirement to a clear, reviewable next step easier. The website should explain the problem space, show what information is needed, establish trust without unsupported claims, and route qualified enquiries to an approved business process.

## Approved brand framing

- Tagline: `Charge Anywhere. Drive Everywhere.`
- Brand values: Reliability, Sustainability, Inclusivity, Affordability, User-Centric Design, Innovation and Accessibility.
- Public voice: direct, practical, optimistic and specific. Use the brand’s accessibility and affordability intent without claiming coverage, prices or outcomes that are not approved.
- The brand guideline PDF is recorded in `docs/brand-guidelines.md`; its colours and typography take precedence over earlier provisional design notes.

## Target customers

| Segment | Problems | Requirements | Buying motivations | Objections | Decision information | Conversion |
|---|---|---|---|---|---|---|
| Commercial property owners | Unclear site fit, electrical planning, user experience and operating responsibilities | Site assessment, charger options, installation scope, responsibilities, support model | Better tenant/visitor service, credible deployment path, lower decision risk | Cost, disruption, power availability, ongoing ownership | Site type, location, parking/use pattern, available load, expected users, approvals | Request a proposal or schedule a consultation |
| Fleet and logistics operators | Depot uptime, route readiness, charging capacity and operational disruption | Duty-cycle assessment, load planning, charger suitability, phased deployment and support boundaries | Operational reliability and predictable rollout | Downtime, grid capacity, vehicle compatibility, maintenance | Fleet size/type, routes, dwell time, shift pattern, site load and expansion plan | Submit site/fleet details |
| EV infrastructure investors | Limited visibility into opportunity, execution model and evidence | Approved company story, market thesis, operating model, risk boundaries and diligence materials | Credible infrastructure opportunity and professional counterpart | Unverified traction, unclear economics, regulatory or execution risk | Legal entity, approved metrics, model, market evidence, use of funds and diligence contact | Submit investor interest |
| EPC, electrical and installation partners | Unclear roles, qualification process and project expectations | Scope, qualification criteria, geography, safety/quality expectations and commercial process | Qualified opportunities and clear collaboration | Payment, role ambiguity, volume promises, liability and coverage | Partner capability, certifications if verified, service area, capacity, references and responsibilities | Apply as an installation/distribution partner |

All claims, figures, logos, specifications, prices, certifications, service coverage and testimonials require founder approval before publication.

## Business goals

- Generate qualified EV charging installation enquiries.
- Build trust with commercial customers through clear, factual explanations.
- Attract charging infrastructure investors without publishing unapproved financial claims.
- Establish installation and distribution partnerships.
- Present charging solutions and decision inputs clearly.
- Position Chargerrr as a professional EV infrastructure company.

## Conversion goals

1. Request a proposal.
2. Schedule a consultation.
3. Submit site details.
4. Explore charging solutions.
5. Submit investor interest.
6. Apply as an installation or distribution partner.

## Required pages

| Page | Objective and audience | Content required | Primary action | MVP acceptance |
|---|---|---|---|---|
| Homepage | Orient all audiences and establish credibility | Clear offer, audiences, solution paths, process, verified trust, FAQ and next step | Request proposal | One clear H1, factual explanation, crawlable links, responsive and accessible CTAs |
| Charger catalogue | Help buyers explore approved charger options | Approved products only: model, category, verified specifications, compatibility, availability mode, source and review date | Request quote or consultation | No invented products/specs/prices; enquiry mode if commerce is not approved |
| Installation and solutions | Explain how deployments are assessed and delivered | Residential, commercial, fleet and enterprise contexts; scope, responsibilities, process and constraints | Submit site details | Each segment has a useful explanation and appropriate CTA |
| Investor page | Give approved investors a credible starting point | Approved company story, opportunity framing, diligence path and contact boundaries | Submit investor interest | No ROI, traction, market-size or funding claims without approval |
| Lead enquiry forms | Qualify and route business intent safely | Contact, organisation, segment, city/location, site/use case, requirements, consent and source | Submit proposal/consultation/partner interest | Server validation, consent, rate limiting, idempotency, persistence before success, safe failure |
| Contact page | Provide approved general business contact | Approved contact channel, response expectations, privacy notice and alternatives | Contact Chargerrr | No placeholder contact that implies availability; no collection before contract approval |
| Privacy and legal pages | Explain data and legal terms | Approved privacy, consent, retention, processors, terms and applicable notices | Review policy | Published before lead capture or analytics; legal copy requires approval |

## MVP versus future

### MVP

- Homepage and four solution contexts.
- Approved charger catalogue in enquiry mode if product/commercial data is not ready.
- Proposal, consultation, contact and partner-intent pathways behind an approved server/CRM contract.
- Investor interest pathway only when approved company and diligence content exists.
- Privacy/legal pages, metadata, canonical URLs, sitemap, robots, accessible semantics and non-PII analytics events after consent approval.

### Future enhancements

- Product detail and comparison routes.
- Location or service-area pages backed by approved coverage data.
- Resources and educational content with source/update governance.
- ROI or capacity tools using explicit assumptions and reviewable calculations.
- Authenticated customer/partner portals, ERP handoff views and operational workflows.
- B2C checkout, live station discovery, OCPP/OCPI and session billing remain outside this repository unless product scope changes explicitly.

## Content governance

Unverified information must be marked `Founder approval required` in planning and must not be presented as a fact in public UI. Never invent pricing, ROI guarantees, customer testimonials, installation numbers, partnerships, certifications, charger specifications or business achievements.

## Approval gates

Before implementation: approve brand assets, claims, product source, contact/CRM contract, privacy/consent language, deployment origin and legal owner. Before launch: verify forms persist safely, audit every indexable route, run responsive/accessibility/performance checks, and document rollback.
