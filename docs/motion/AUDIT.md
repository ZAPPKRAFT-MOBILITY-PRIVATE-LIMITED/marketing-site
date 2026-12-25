# Chargerrr motion and interaction audit

## Follow-up audit before implementation

The worktree already contains the first CSS motion pass documented below. The active runtime is Next.js 16.4.6, React 19.2.8, TypeScript 6.0.3 and Tailwind 4.3.3. No animation, chart, icon or browser testing package is a project dependency. Chrome and Playwright are available on this machine. Reusable assets include the campus SVG, the site icon, the local Geist Latin font, native disclosures and the existing CSS tokens.

Playwright loaded 24 routes across both locales: home, charger catalogue, tools index, charging calculator, site assessment, investments, investment example, partners and the four solution segments. Each returned 200. One nav and one footer nav were visible in each tested page, while two additional navs remained in hidden legacy markup. The nested shells share the same skip target ID. The unprefixed root, catalogue, company, privacy, contact, partners and named solution routes already redirect to English. The localized Hindi footer incorrectly uses the legacy privacy redirect.

| Priority | Finding | Visitor impact |
| --- | --- | --- |
| High | Investment allocation labels show equal amounts while bars show unequal lengths. | The visual tells a different financial story from its labels. |
| High | Site assessment does not store each step's answer and the final summary action has no outcome. | Visitors cannot leave with a usable brief. |
| Medium | Legacy markup duplicates landmarks and skip IDs, Hindi privacy loses locale, and child routes inherit their home canonical and hreflang. | Keyboard navigation, language continuity and search discovery need attention. |
| Medium | Card animations fire at page load, the hero fades from invisible, and the calculator replaces its live region on each result. | Offscreen polish is wasted and important content or announcements can be delayed. |

Baseline production Chrome observations from one fresh context per locale, without throttling or field data:

| Home | Viewport | LCP | CLS | Encoded JavaScript body |
| --- | --- | --- | --- | --- |
| English | 1440 × 900 | 1168 ms | 0 | 144,238 B |
| Hindi | 375 × 900 | 848 ms | 0 | 144,238 B |

The initial screen-width comparison used `innerWidth`, which mobile Chrome can expand when content overflows. The stricter follow-up check against the layout viewport exposed the English mobile header and narrow About/Contact columns. Baseline screenshots are in [artifacts/motion](../../artifacts/motion). INP was not collected by this navigation sample. The earlier Lighthouse run below is historical.

Sequence: phase 1 makes the hero readable from the first paint, corrects the redundant shell, and uses viewport entry to cue the solution destinations. Phase 2 traces the actual campus cable and adds a conceptual supply-to-vehicle diagram. Phase 3 places the five-step story alongside the existing site brief. Phase 4 restores usable assessment answers and summary, improves calculator feedback, and uses the existing fixed investment inputs and cost outputs. Phase 5 checks both locales, keyboard, reduced motion, route integrity and production performance. Rollback is confined to the localized UI, presentation data and regression tests. The lead endpoint, calculation formulas, financial assumptions and existing URLs are outside the change.

## Earlier CSS pass audit

Audit date: 25 December 2026. The review covered the App Router structure, shared CSS, the localized home page, charger catalogue, tools, investments, partners and the newly added contact journey. Browser checks were run against the local Next.js app at desktop and mobile-sized viewports.

## A. Already implemented

- Next.js 16 App Router with strict TypeScript and server-rendered locale routes.
- English and Hindi route families with legacy unprefixed-route redirects.
- One visible localized header and footer; the legacy shell is hidden when a locale shell is present.
- Shared CSS design tokens, responsive layout rules, focus states and a reduced-motion media query.
- CSS hover feedback for buttons, solution cards and directional arrows.
- Static `public/charging-campus.svg` hero illustration.
- Working charger, tools, investment, partner and solution page shells.
- Bilingual contact form with server validation, consent, honeypot, rate limiting and safe 503 behavior until an approved CRM/webhook is configured.
- Existing calculator and site-assessment interactions are preserved.

## B. Missing or weak

### High priority

- No shared motion token document or reusable animation primitives.
- Hero content and illustration appear immediately, with no coordinated but accessible entrance sequence.
- Below-fold content has no progressive reveal, so the first scroll has little visual guidance.
- The installation/process content is static and has no active-stage treatment or mobile interaction cue.

### Medium priority

- Card hover states do not provide a distinct keyboard or touch feedback treatment beyond the browser focus ring.
- Calculator output changes are functional but visually abrupt.
- The static SVG is visually strong but has no restrained energy-flow cue to explain the infrastructure story.
- No automated browser regression coverage exists in the repository.

### Known dependencies and limitations

- No approved Exo font, official C-shaped logo vector or OEM imagery is available locally. Existing Geist fallback and approved-safe illustration are retained.
- No animation, chart or visualization dependency is installed. Adding one is not justified for this pass.
- Contact persistence remains intentionally gated behind approved CRM/webhook configuration.
- Hindi copy and legal/commercial wording still require human review; motion work must not alter those claims.

## C. Visual and UX findings

- The dark infrastructure hero establishes a credible visual direction and uses a 1200px content rail at desktop.
- The home page cards are readable and differentiated, but entrance rhythm and hover affordance can be stronger without adding decorative noise.
- The responsive layouts do not show horizontal overflow in the tested routes. The effective browser harness minimum viewport was approximately 500px, so 320/375px behavior remains a source-level and CSS-review check until a true mobile browser is available.
- The localized shell exposes one visible navigation and footer in the accessibility tree. Hidden legacy DOM remains and is a cleanup opportunity, but it does not currently create duplicate visible landmarks.

## D. Motion opportunities selected

1. CSS-first hero reveal: copy and illustration enter once, with a small delay sequence.
2. One-time section/card reveal using a tiny client-side IntersectionObserver primitive, with visible server content as the fallback.
3. Focus-visible and touch-safe card transitions that preserve the existing grid and content.
4. A calm SVG energy-flow treatment using a dashed path only where it supports the charger story.
5. Result-panel transition in the calculator without changing any financial or charging formulas.
6. Process-stage emphasis using existing semantic process markup rather than adding a pinned scrollytelling system.

## E. Ideas intentionally avoided

- GSAP, Motion, Three.js, Lenis, Lottie and WebGL: no current requirement justifies their bundle or lifecycle cost.
- Scroll hijacking, long pinned scenes, autoplay video, splash screens and continuous decorative motion.
- Letter-by-letter headline animation: it risks Devanagari shaping, accessibility and layout instability.
- Fabricated charger data, performance claims, investment returns, customer logos or completed-installation metrics.

## F. Dependency-aware implementation sequence

1. Add this audit and the motion specification.
2. Add CSS motion tokens and a minimal reveal primitive with reduced-motion handling.
3. Apply the hero, card, process and calculator result treatments using existing markup.
4. Add a low-complexity animated SVG flow only if the existing illustration supports it without obscuring content.
5. Run typecheck, production build, diff checks and browser smoke checks in English and Hindi.
6. Record any unverified true-mobile or field-performance limitations rather than claiming them as measured.

## Acceptance criteria

- All essential content remains visible with JavaScript disabled or reduced motion enabled.
- No new dependency is required for the selected pass.
- No layout property is animated; only opacity and transforms are used.
- English and Hindi routes retain identical functionality and route persistence.
- No console errors, hydration errors or horizontal overflow in the verified local routes.
