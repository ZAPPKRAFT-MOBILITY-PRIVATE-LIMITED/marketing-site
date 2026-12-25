# Motion implementation report

## Installation journey refinement

Replaced the sticky, scroll-tracked site diagram and duplicate stage links with one stable five-step timeline. Wide layouts use a connected horizontal rule; layouts below 1100px use a vertical rule. Existing English and Hindi stage copy remains unchanged. The component is server rendered and no longer adds client state, scroll observation, or motion to this section.

Verified the rendered section in Chrome at 1440, 1024, and 768 CSS pixels, plus a narrow viewport where Chrome enforced 500px. Checked five stages, localized Hindi copy, and no document-width overflow. `npx tsc --noEmit`, `node --check tests/motion.test.cjs`, and `git diff --check` passed. The full Playwright suite could not launch Chrome in this environment (macOS Chrome process aborted during startup). Production build compiled, then stopped because the approved `NEXT_PUBLIC_SITE_URL` is unset; no canonical origin was guessed.

## Homepage installation walkthrough

Both localized homepages now include the existing installation journey after Solutions. The shared component shows a layered site plan that changes from a marked parking bay to an installed, active charger. One viewport reading line keeps the active stage consistent in both directions. The desktop panel remains visible through the last stage; mobile and short screens retain natural scrolling. Reduced motion removes the layer transitions, and the five descriptions and anchor links remain usable without JavaScript.

At initial implementation, production build, typecheck, Impeccable's manual detector, and 11 Chrome regression tests passed (optional performance capture skipped). The section has since been simplified; the current verification is recorded above.

Local preview: run the production build and start instructions below with port 3174, then open `/en` or `/hi` and scroll past Solutions. Run the same browser suite with `MOTION_BASE_URL=http://127.0.0.1:3174`. No new dependencies, routes, or deployment changes. Safari, Firefox, and physical-device performance were not tested.

## Homepage scroll graphic

The homepage now reuses the existing charger catalogue diagram immediately after the hero principles strip. A native CSS scroll timeline fills the connection between site power, the charger and the vehicle. The nodes light up in sequence and reverse with scroll direction. English and Hindi labels stay visible, and the completed connection is the default for reduced motion and browsers without CSS scroll timelines. The page keeps its normal scroll behavior and the component stays server-rendered.

The production build, strict typecheck and 10 Playwright regression tests passed, with the optional timing sample skipped on this run. A focused Playwright run captured and verified the sequence on English desktop and Hindi mobile in both motion settings. The Impeccable detector returned no findings on the changed UI files. Captures show [desktop mid-scroll](../../artifacts/motion/power-flow-en-no-preference-midway.png), [mobile completion](../../artifacts/motion/power-flow-hi-complete.png) and [the mobile reduced-motion view](../../artifacts/motion/power-flow-hi-reduce-midway.png). These are local Chrome checks.

Impeccable now recognizes the existing Colors and Components sections in DESIGN.md. Project settings were enabled and the detector was run manually. The approval reviewer blocked the separate user-wide Codex hook install because it affects other projects without explicit authorization. Product-record migration still needs confirmed answers. The optional design-map compaction was previewed and did not modify the documentation.

## Completed follow-up

The revised frontend preserves the localized route families, Next.js App Router, charging and finance formulas, and contact API. The first CSS pass is recorded below for context. This pass adds the audit and motion specification, installation story, bilingual educational graphics and browser regression coverage without new project dependencies.

| Phase | What shipped and where | Accessibility, responsive behavior and cost |
| --- | --- | --- |
| 0 | Recorded the route inventory, baseline, storyboard, constraints and rollback plan. | Verified both locales before app edits and documented the limitations of the original overflow check. |
| 1 | Added whole-block hero choreography, scroll-timed solution cards, native FAQ feedback and a single actual navigation shell. Fixed locale-aware privacy links and child-page canonical, hreflang and Open Graph metadata. | Hero copy is readable from the first paint. Mobile art begins below the actions. Cards use native links with keyboard and touch feedback. Reduced motion skips the hero and card movement. The grids use one observer each. |
| 2 | Traced one finite signal along the existing campus cable. The charger catalogue explains site supply, charging equipment and the vehicle with reusable SVG icons and captions. | The cable and diagram meaning survive reduced motion. The campus remains a single preloaded SVG. The bounded dash paints one small path, and the catalogue draws its connecting line with a transform where view timelines are supported. |
| 3 | Added the five-stage installation journey below the site brief, from requirements to going live. The later refinement replaces the sticky diagram with a connected, static timeline. | The ordered stage descriptions stay visible without scroll tracking, stage links, or client JavaScript. |
| 4 | Added charging input validation, a persistent status region and a shared-scale power comparison. Restored assessment answer retention and summary. Displayed equal investment allocations and a fixed, shared-scale cash example with expandable assumptions. | All numbers have readable labels and the public financial disclosures remain visible. The charging calculator rounds total minutes before splitting into hours and minutes. Assessment answers stay in memory for the current visit. The investment disclosures use native HTML and the investment routes add no client widget. |
| 5 | Ran the production build, type check, Playwright, before/after captures, two Lighthouse audits and a Chrome navigation trace. | Found and corrected narrow header and information-page overflow, signal-number contrast and Hindi hero artwork behind text. |

## Final verification

- All 10 Playwright tests passed against the production build. They loaded 15 routes per locale at 375, 768, 1024 and 1440 CSS pixels. Checks covered resource errors, console and hydration errors, layout viewport overflow, locale navigation, same-page alternates, skip links, keyboard and touch behavior, calculator updates and invalid input, assessment answers and summary, installation stage tracking, static stage links, reduced motion, investment disclosures and mocked contact failure. The SVG test confirmed one cable pulse in normal motion and no pulse in reduced motion.
- Lighthouse reported Accessibility, Best Practices, SEO and Agentic Browsing at 100 for English desktop and Hindi mobile, with 52 passing audits and zero failures in each run. These scores cover the tested home pages.
- Chrome’s independent unthrottled English navigation trace measured 351 ms LCP and 0 CLS. A navigation trace does not establish INP. Static inspection found no continuous decorative animation or per-frame JavaScript. The single SVG dash can repaint while active, and its individual paint cost was not isolated.
- The final stylesheet uses 44px installation stage, assessment and mobile menu targets. The assessment supports an explicit unknown answer. A failed contact response preserves entered values. Live CRM delivery was outside the test.

| Local production home sample | Before LCP | After LCP | Before → after CLS | Encoded JavaScript bodies |
| --- | --- | --- | --- | --- |
| English, 1440 × 900 | 1168 ms | 176–316 ms | 0 → 0 | 144,238 → 148,430 B |
| Hindi, 375 × 900 | 848 ms | 120–228 ms | 0 → 0 | 144,238 → 148,243 B |

The comparison uses one unthrottled local Chrome observation per locale before and three after, captures around 1.2 seconds after navigation, and sums encoded script response bodies observed in that window. It includes prefetched scripts and is a lab observation. Neither INP nor p75 field Core Web Vitals was established. Before/after, installation and FAQ captures are listed in the [rendered evidence record](../../artifacts/motion/evidence.json).

The Impeccable capture measured the English FAQ answer entrance at 240 ms in normal motion and zero animation time in reduced motion. Inline review of the matching filmstrips confirmed the closed question stays in place and the opened answer is readable throughout. The detector marked the native details expansion as a start jump because the section grows immediately, and it labeled the newly shown paragraph as a replay because that paragraph is already present in the collapsed DOM. The filmstrips show the answer first appearing after activation and the footer moving to make room. Native disclosure opens and closes immediately, preserving the expected document reflow and keyboard behavior. This review covers that interaction only.

## Files and local verification

- `src/app/[locale]`, `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/lib/localized-metadata.ts` own localized routing, semantic shell, updated visual surfaces and metadata.
- `src/app/globals.css`, `public/charging-campus.svg` and `src/components/locale` own shared motion, the charging signal, SVG, story and tool components.
- `src/lib/{infrastructure-content,investment-content,tool-content}.ts` own new bilingual copy and reuse the original fixed investment inputs.
- [Audit](AUDIT.md), [motion system](MOTION.md) and the [OpenSpec refinement](../../openspec/changes/refine-marketing-experience/specs/marketing-experience/spec.md) record the requirements and decisions. [Browser suite](../../tests/motion.test.cjs) runs against an existing local production server.

```sh
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3173 npm run build
NEXT_PUBLIC_SITE_URL=http://127.0.0.1:3173 npm run start -- --hostname 127.0.0.1 --port 3173
# In a second terminal, with Playwright available to Node and Chrome installed:
node --test tests/motion.test.cjs
npm run typecheck
git diff --check
```

If Playwright is installed outside the project, set `NODE_PATH` to the directory containing that package. Set `MOTION_ARTIFACTS` to an existing output directory to run the optional screenshots and local measurement. A different browser channel can be set through `PLAYWRIGHT_CHANNEL`. The repository has no lint script.

## Skills and release checks

Used Impeccable and ECC Frontend Design Direction to select the cue and review rendered layouts, Vercel React Best Practices to keep the interactive boundaries small, Web Design Guidelines to review navigation and controls, and installed Playwright to run the saved tests. ECC's Motion Foundations principles on reduced motion and tokens were applied through the existing CSS. Its React animation runtime was unnecessary. The workspace's `atlas` skill controls the ChatGPT Atlas app and is unrelated to the requested Frontend Atlas.

These installed-skill gaps have verified upstream repositories. The commands are optional and were not run.

```sh
npx skills add anthropics/skills --skill frontend-design
npx skills add nextlevelbuilder/ui-ux-pro-max-skill
npx skills add greensock/gsap-skills
```

No verified official repository was identified for the exact labels Motion Director / site-motion-excellence-director, web-motion-auditor or Frontend Atlas / GOATED UI. Local substitutes were used for their requested responsibilities.

Before public release, native Hindi editorial review, physical-device and Safari and Firefox checks, and an approved CRM delivery verification remain open. The server-rendered Hindi wrapper declares `hi-IN` for the full localized interface. The shared root's document-level language is updated on hydration. The fixed investment example is educational and remains subject to existing review and disclosures. No deployment was performed.

## Earlier CSS pass

Date: 25 December 2026

## Completed and tested

- Added the motion audit and system specification in `docs/motion/AUDIT.md` and `docs/motion/MOTION.md`.
- Added shared CSS motion tokens for easing, duration and reveal distance.
- Added a one-time hero image and copy entrance using opacity and transform only.
- Added restrained section, solution-card, catalogue-card, tool-panel, information-layout and contact-form reveals.
- Added focus-visible and touch-safe solution-card feedback.
- Added process-step hover/focus emphasis without changing the semantic process order.
- Added calculator result transitions by remounting only the result panel when its existing computed values change. Calculation inputs and formula are unchanged.
- Added a reduced-motion override that removes all new animation and transition behavior while keeping content visible.
- Corrected small-label contrast issues found by Lighthouse.
- Added a localhost metadata base for development so canonical and hreflang links are valid in local browser audits. The production `NEXT_PUBLIC_SITE_URL` requirement remains enforced.

## Browser verification

- `/en`: rendered at 1440px with no console errors and no horizontal overflow.
- `/hi`: correct `hi-IN` document language, Hindi content present, no horizontal overflow at the available mobile viewport.
- `/en/ev-chargers`, `/hi/ev-chargers`, `/en/tools/site-assessment`, `/hi/investments`, `/en/partners`, `/en/contact`: loaded successfully with no observed horizontal overflow at the browser harness viewport.
- Calculator: changing charger power updated the rendered result panel while preserving the expected output for the existing assumptions.
- Reduced motion: emulated on mobile; hero and result animations computed to `none`, with content still visible.
- Desktop shell: one visible localized header navigation and one visible footer navigation. Legacy shell nodes remain hidden by the existing compatibility CSS.
- Lighthouse navigation audit on `/en` at desktop: Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100; 49 audits passed, 0 failed.

## Commands

```text
npm run typecheck
NEXT_PUBLIC_SITE_URL=http://localhost:3000 npm run build
git diff --check
```

All three passed after the final change.

## Not implemented in this pass

- No GSAP, Motion, Three.js, Lottie, WebGL or other animation dependency was added; the existing CSS system was sufficient.
- No long pinned scrollytelling scene or new technical SVG was added because the current content did not require a new dependency or a new approved technical claim. Existing process content receives restrained interaction feedback.
- No Playwright package or committed Playwright suite was added because Playwright is not installed in the repository and adding an unapproved dependency would violate project constraints. Browser QA was performed with the available Chrome DevTools automation instead.

## Remaining risks and approvals

- The browser harness enforces a minimum viewport wider than a requested 320/375px in this environment. True-device testing at those exact widths remains open.
- Field Core Web Vitals are not measured; Lighthouse is a local lab signal only.
- Official logo/vector, Exo font, OEM imagery, CRM endpoint/secret, native Hindi review and legal/commercial approval remain external dependencies.
