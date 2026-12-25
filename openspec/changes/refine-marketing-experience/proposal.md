# Refine the Chargerrr marketing experience

## Why

The existing homepage introduces four audiences but obscures the EV charging offer behind abstract copy. Its strongest actions lead to pages that cannot yet accept enquiries or display approved products. The site needs a more confident, coherent presentation and useful, crawlable explanations without inventing an operational capability or implying that a contact channel is live.

## Scope and dependency

This focused change depends on and refines the in-progress `build-chargerrr-web-foundation` change, especially its existing public web, search, accessibility and claims requirements. It does not replace, archive, or mark that foundation complete. Improve `/`, shared navigation/footer where needed, and the metadata/crawl assets of existing indexable routes. Preserve all existing route URLs, deliberate `noindex` on unapproved placeholder pages, and contact/privacy boundaries. Enquiry capture, commercial claims and product catalogue completion remain in the foundation change and require their existing approvals.

## Acceptance criteria

- Homepage immediately identifies Chargerrr, the EV charging infrastructure context, intended audiences, and the presently available next step; CTA labels match destinations and their actual availability.
- A purposeful, responsive design system improves hierarchy, typography, spacing, image treatment and interactions at 390×844 and 1440×900, with no horizontal overflow or obscured content.
- Content is factual, concise, server-rendered, structured with one H1 and logical headings, and includes useful, visible answers only where supported. No fabricated service commitments, metrics, products, prices, geography, or partner claims.
- Indexable pages have route-specific metadata and canonical URLs; social previews, robots, sitemap, internal links, image optimization and accurate schema are checked. `llms.txt` is optional and accurately links only eligible, useful content if maintained; it is not a Google ranking mechanism.
- Keyboard navigation, focus, contrast, reduced motion and touch behavior are checked, with an automated accessibility audit where available. Test headings, route links, canonical/robots/sitemap agreement, visible schema correspondence and invalid/unknown routes.
- Record reproducible mobile and desktop Lighthouse performance, accessibility and SEO results, conditions and limitations; target performance ≥90, accessibility ≥95 and SEO ≥95. Measure rather than claim field Core Web Vitals (p75 LCP ≤2.5s, INP ≤200ms, CLS ≤0.1) without field data. Validate JSON-LD syntax and applicable rich result eligibility, documenting unavailable validators.

## Risks and rollback

Unapproved contact details, delivery responsibilities, catalogue content, origin and brand assets constrain conversion and schema. Keep placeholders noindexed and do not enable lead capture or misstate availability. Shared styles may affect all routes; inspect representative pages and preserve their behavior. Roll back the change's components, content and metadata together; no data migration or lead persistence is involved.
