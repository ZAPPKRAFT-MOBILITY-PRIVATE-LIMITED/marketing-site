# Audit and design

## Baseline observed

Source and local rendered desktop text were inspected. The app uses Next.js 16 App Router, server-rendered pages, a local font, an SVG hero, shared header/footer, and a client-side intersection reveal. The homepage uses a large overlaid headline, four asymmetric cards, a process timeline and two status-led CTAs. At 1440×900 the hero action starts around y=627; a long page (~3300px to footer) provides limited specific information for its length. The headline “Make your next charging site clear” and repeated “conversation” language under-explain the subject; large, mostly empty cards and repeated pending-status messages dilute the visual and content hierarchy. The campus illustration is contextual but remains an illustration; confirm the crop and readable overlay at mobile and desktop. Do not replace it with unapproved product or site photography.

Existing strengths: responsive breakpoints, local font, semantic main/nav, skip link, focus styles and reduced-motion CSS, solution links, conditional Organization/Breadcrumb JSON-LD, robots and sitemap. Risks to check: reveal hides offscreen content after hydration and introduces client JS; generic “Solutions” goes straight to residential; contrast, mobile menu, overlay and touch behavior need actual measurement. The contact and catalogue buttons imply an action that cannot happen yet. The homepage metadata is generic; solution pages have descriptions and canonicals but their OG inheritance needs inspection. `/contact`, `/ev-chargers`, `/partners`, `/about` and `/privacy` are intentionally noindex; sitemap contains only `/` and four solution pages. No OG image, Twitter card, FAQ, or llms.txt was found. No baseline Lighthouse, formal accessibility, mobile screenshot, field performance or schema validator results have been measured.

## Design contract

- Audience and job: Indian residential, commercial, fleet and enterprise site decision-makers need to understand the site's subject and find relevant guidance.
- Direction: brand-aligned infrastructure editorial — black/blue authority, green/cyan supporting surfaces, lime/yellow signal accents, clear Exo-led typographic rhythm, generous but intentional spacing, fewer decorative containers, precise alignment and practical language. Keep the contextual charging image as the memorable visual until approved brand imagery is supplied.
- Homepage order: direct hero and truthful next step; site audiences with descriptive internal links; concise explanation of what a site owner should consider; a process qualified by approved facts; useful FAQ when answers can be supported; honest catalogue/contact status with no implied live enquiry.
- Components: reuse `PageShell`, shared navigation and footer, tokens and `next/image` where fit; simplify `Reveal` if it harms visibility or performance. Verify shared styling on home, a solution route and one placeholder. Avoid new dependencies for decoration.
- Interaction: links and native menu retain keyboard operation, visible focus and reduced-motion behavior. There is no form, data submission, loading, error, success or permission state in scope; placeholders explain what is unavailable and the safe next action. If an interactive state is introduced, specify and test it.
- Viewports: 390×844 and 1440×900, plus a narrow 320px overflow check. Preserve meaningful content at 200% zoom. Capture local rendered evidence for the design skill finish gate.

## Search and content plan

Use one primary intent per indexable URL and factual page-specific titles/descriptions, self-canonicals and social metadata; avoid routing all child canonicals to `/`. Generate a lightweight, locally served social image when approved brand content permits. Keep `noindex, follow` on unfinished pages and exclude them from sitemap; add eligible routes only when their content and indexability change. Robots must point to the sitemap only with the approved origin. Preserve fail-closed production origin behavior. Ensure every relevant internal link points to a real route with descriptive text.

Use Organization and BreadcrumbList schema only for verified visible entities and navigation; serialize safely and validate. Add FAQPage markup only if content and eligibility justify it; visible FAQ content alone is acceptable and does not guarantee a rich result. `llms.txt` is optional, should be concise and updated with eligible URLs, and is not a substitute for HTML or search indexing.

Core Web Vitals: reserve image dimensions, optimize the actual LCP asset, avoid unnecessary client JS, verify layout stability and measure on the built app. Lab Lighthouse is not field p75; document both limits and device/network conditions.

## Research and evidence

Reference review: VoltRoute uses an explicit charging-directory headline, dense navigation and grouped entry points. ChargeJet uses a dark, image-led hero, high-contrast calls to action and audience-specific solutions. Their network data, products, partners and service claims do not establish facts about Chargerrr. The revised direction uses the approved Chargerrr palette and tagline, a high-contrast infrastructure hero, compact audience cards and an honest contact-status link; it retains the existing illustrative asset pending approved imagery.

Implementation follow-up: the landing page now leads with the site as the planning unit, offers four audience guides, adds three planning principles, shows the five-step deployment path, and answers contact/catalogue availability directly. Shared scroll reveal was removed so content cannot disappear after hydration. No approved charger photo or product claim was introduced.

Brand follow-up: the supplied Brand Guidelines PDF is recorded in `docs/brand-guidelines.md`; the temporary text wordmark remains until the approved vector logo and Exo webfont assets are supplied.

Google's [AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) recommends foundational search practices, accessible valuable content, and technical eligibility; it says structured data and AI text files are not required for its generative search and Google ignores llms.txt. Google's [structured data policies](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) require markup to represent visible content. Design patterns here are derived from the local `frontend-design-direction` skill and the observed site: a clear first viewport, domain-specific imagery, restrained palette, coherent typography and usable responsive controls. External competitor search failed due to service quota; this is not a verified competitor benchmark.

## Release dependencies

Approved canonical origin, real contact channel and privacy/lead contract, service scope, product information and brand assets remain external decisions. The design cannot solve conversion blockage without them. No deployment or collection is authorized by this proposal.
