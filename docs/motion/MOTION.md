# Chargerrr motion system

## Follow-up storyboard and acceptance

The homepage power-flow panel uses the same bilingual supply, charger and EV diagram as the catalogue. Its cable fills as the panel enters the viewport, and each node lights up as the flow reaches it. Scrolling upward reverses the sequence. Browsers without native view timelines and users with reduced motion see the finished connection. Labels, contrast, and page position stay steady. The panel is server-rendered with no added client bundle.

After Solutions, both homepages reuse the site-assessment installation journey. It is a stable five-step timeline: a fine rule connects numbered points on wide screens, and becomes a vertical reading guide on narrower screens. Each step appears once with its existing localized explanation. There is no scroll tracking, sticky panel, duplicate stage navigation, or animation in this section. The server-rendered list stays complete with or without JavaScript, and reduced motion needs no special override. No new dependency or route contract.

| Surface | Motion and interaction | Static or reduced-motion path |
| --- | --- | --- |
| Home hero | Show the campus from first paint. Move one short yellow pulse along its cable. Settle whole copy blocks in sequence, with the primary action usable immediately. | Identical campus, headline and links. |
| Solution and tool cards | A short, one-shot stagger when each card enters the viewport. The arrow and small site glyph respond to intent without shifting the hit area. | All destinations are visible and their focus indicators remain. |
| Charger catalogue | Show the relationship between electrical supply, charger and vehicle with simple SVG symbols and visible labels. | The same three labels and connection lines. |
| Installation journey | Keep one connected, numbered timeline with the localized stage descriptions. Use a horizontal sequence on wide screens and a vertical sequence on narrower screens. | The server-rendered ordered list is identical; no animation or JavaScript is required. |
| Charging calculator | Update values and a shared-scale comparison of charger rating, vehicle limit and effective power. | A stable live region and explicit values. |
| Investment education | Give equal portions equal visual area. The cash-flow example compares revenue and costs on a shared scale and discloses assumptions on demand. | Text values, assumptions and risk notes remain available. |

The homepage is a decision surface. The two tools are task surfaces with immediate feedback and predictable controls. The design cue is a brief, localized charging signal using the existing lime, cyan and blue palette. No scroll listeners run per frame, and the SVG pulse is the only bounded path animation. CSS owns duration and easing. A single intersection observer per enhanced surface owns viewport timing. Stage links use native anchors, while local React state owns assessment answers and calculator inputs.

Acceptance covers 375, 768, 1024 and 1440 px, keyboard and touch, both locales, reduced motion, and a static no-script journey. The assessment asks for an answer before advancing, offers “not sure yet” and shows a reviewable summary. The charging calculator gives actionable feedback for invalid values and shows results when inputs are valid. Financial graphic scales start at zero and use the exact values from the existing example.

## Philosophy

Chargerrr motion should make infrastructure easier to understand. Movement guides attention, shows state or preserves spatial continuity; it is never a substitute for content. The visual character is calm, engineered and energetic in short bursts: a charger comes online, a route card rises into focus and a process line gains emphasis.

## Hierarchy

1. **Brand entrance** — one-time hero reveal for the first impression.
2. **Content reveal** — one-time section and card entry as the visitor reaches content.
3. **State feedback** — button, card, focus, form and calculator result transitions.
4. **Infrastructure explanation** — short energy-flow or process emphasis where it explains a relationship.

No essential information depends on motion.

## Tokens

The current implementation uses CSS custom properties so server-rendered pages do not need a motion runtime:

```css
--motion-ease: cubic-bezier(.22, 1, .36, 1);
--motion-ease-standard: cubic-bezier(.2, .8, .2, 1);
--motion-fast: 160ms;
--motion-base: 240ms;
--motion-reveal: 560ms;
--motion-hero: 760ms;
--motion-stagger: 70ms;
--motion-distance-sm: 10px;
```

Guidelines:

- Micro feedback: 120–200ms.
- Hover and focus: 180–300ms.
- Content reveal: 350–650ms.
- Hero sequence: around one second desktop. On narrow screens the copy step is 45 ms and travel is 5 px.

## Implementation rules

- Use transform for content and comparison fills. The single painted SVG dash belongs only to the existing cable path.
- Use one-time reveals with readable server content before animation and stable focus targets throughout.
- Do not use indefinite animation for decoration. Any energy-flow cue must be short, low contrast and paused for reduced motion.
- Keep interactive controls native: links remain links, buttons remain buttons, and details/summary remains the FAQ primitive.
- Use CSS before JavaScript. Client code is reserved for viewport entry observation and state transitions that cannot be expressed with CSS.

## Responsive behavior

- Desktop places the campus beside the copy and presents installation stages in a connected horizontal timeline.
- Narrow layouts put the stages in a vertical timeline with the same reading order and no pinning.
- Touch devices receive the same pressed/focus treatment as keyboard users; hover is never the only cue.
- Hindi text is not split into per-letter animation. Whole blocks move as units so Devanagari shaping remains intact.

## Accessibility

- `prefers-reduced-motion: reduce` disables transforms, smooth scrolling and long-running animation.
- The fallback is the fully visible server-rendered layout, not a blank waiting state.
- Focus indicators remain visible and are not animated away.
- Motion never hides validation, risk, calculator assumptions or contact-form status.
- Browser QA tests English, Hindi, keyboard focus and reduced motion on the main journeys.

## Performance budget

- No new animation dependency for the current pass.
- No requestAnimationFrame loop for decorative effects.
- No large SVG DOM expansion or expensive filters added.
- The hero SVG remains preloaded. Below-fold SVG diagrams use simple inline geometry and no additional image requests.
- Target lab checks: no new console errors, no measurable layout shift from motion and no horizontal overflow. LCP/INP/CLS claims require real-user data; local checks are reported as lab observations only.

## Ownership and reusable specifications

| Surface | Owner | Technique | Reduced-motion behavior |
| --- | --- | --- | --- |
| Hero copy | Home page and shared CSS | Transform-only CSS stagger | Visible immediately |
| Card entry | `RevealGrid` and `SolutionCard` | One observer per grid and a one-shot CSS keyframe | Fully visible cards and focus |
| Controls and arrows | Shared CSS | Color feedback and a small arrow transform | Immediate state feedback |
| Calculator result | Calculator and `ComparisonBars` | Stable live region, keyed value animation and shared bar scale | Explicit values update immediately |
| Installation journey | `InstallationJourney` | Server-rendered ordered list and CSS timeline rule | Static and fully readable |
| Energy flow | Campus SVG and `ChargingFlow` | Bounded dash in the hero, CSS view timeline on the catalogue | Persistent cable and readable connection |

## Storyboard

1. **Arrive:** the dark infrastructure scene is already visible; copy rises in a small stagger and CTAs follow.
2. **Orient:** the signal strip provides a quiet horizontal pause after the hero.
3. **Choose:** solution cards enter in a short stagger; focus and arrow movement explain that they are destinations.
4. **Understand:** the tool and investment figures stay immediately readable, with motion reserved for result changes and the cable diagram.
5. **Plan:** the site brief leads into one concise five-step timeline; its connected line clarifies sequence without competing with the stage explanations.

## Verification checklist

See the [implementation report](IMPLEMENTATION_REPORT.md) and [Playwright regression suite](../../tests/motion.test.cjs) for executed checks and limitations.
