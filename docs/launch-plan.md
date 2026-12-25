# Chargerrr launch plan

## Launch definition

Launch means a public, fast, accessible and search-readable website that explains Chargerrr accurately, routes the right business visitor to a safe next step, and publishes no unverified claim. It does not mean ERP operations, live station discovery, OCPP/session billing, DISCOM automation or B2C checkout.

## Product experience

The site should feel like an infrastructure partner, not a brochure: a visitor identifies their site context, understands the questions that matter, sees a transparent deployment path, and knows exactly what can happen next.

## Delivery sequence

### 1. Foundation — current

- Next.js App Router, strict TypeScript and Tailwind CSS.
- Shared layout, responsive styles, route shells, sitemap and robots.
- Product and design governance in `PRODUCT.md` and `DESIGN.md`.
- No false lead success, unsupported catalogue data or unapproved claims.

### 2. Brand and content approval

Approve the logo, colour tokens, imagery, company description, service scope, legal identity, service geography, approved partner/OEM data and the claims register. Replace all provisional status copy only when the underlying capability exists.

### 3. Conversion contract

Confirm the CRM/API owner and schema for proposal, consultation, contact, investor-interest and partner enquiries. Define server validation, consent, retention, rate limiting, duplicate protection, failure handling, lead ID response and non-PII analytics events before adding a form.

### 4. Core public journeys

- Homepage: understand, choose a context, start a safe next step.
- Solution pages: residential, commercial, fleet and enterprise.
- Catalogue: verified products or explicit enquiry mode.
- Installation/process: explain scope and responsibilities without promising delivery.
- Partners: approved partner requirements and application path.
- Investor: approved company and diligence information only.
- Contact and legal: working contact route, privacy, consent and terms.

### 5. SEO and trust

Give every indexable route a unique title, description, canonical, Open Graph preview, semantic heading structure, internal links and applicable structured data. Add only verified Organization, WebSite, BreadcrumbList, Service or Product schema. Keep incomplete pages noindexed until their content and conversion path are real.

### 6. Quality and release

Test 375px, 768px, 1024px and 1440px layouts; keyboard flows; reduced motion; contrast; forms; broken links; unknown routes; metadata; sitemap; robots; schema correspondence; and production build. Use Lighthouse for lab diagnostics and collect field Core Web Vitals after launch.

## Launch gates

1. Founder approves business facts, claims, imagery and design direction.
2. Legal owner approves privacy, consent and retention.
3. CRM owner approves lead contract and persistence behavior.
4. Product owner approves catalogue source and commercial wording.
5. Engineering verifies build, typecheck, browser journeys and rollback.
6. Marketing verifies search titles, descriptions, internal links and launch copy.

## 2027 quality bar

The website should remain fast on mid-range mobile devices, readable without a pointer, useful without JavaScript-dependent content, transparent about uncertainty, visually distinctive without decorative noise, and maintainable as verified products and services are added. The durable advantage is clarity and trust, not a temporary visual trend.

## Recommended next implementation slice

Approve the current visual direction, then add the real proposal journey only after the CRM/privacy contract is supplied. In parallel, replace the current route-shell copy with approved solution content and add a verified catalogue data source. Do not add pricing, ROI tools, testimonials, logos or investor metrics before their source and reviewer are recorded.
