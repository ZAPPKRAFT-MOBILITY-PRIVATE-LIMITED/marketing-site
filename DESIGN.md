# Chargerrr design foundation

Status: brand-aligned foundation; the supplied Chargerrr Brand Guidelines PDF is the source of truth for identity decisions.

## Direction

Chargerrr should feel reliable, accessible, intelligent and built for Indian roads: a technically mature infrastructure partner with an energetic, optimistic signal system. The visual language should support a serious B2B decision without becoming a generic green SaaS template or an automotive showroom.

Principles:

- Explain infrastructure clearly before decorating it.
- Use hierarchy, proportion and whitespace to create confidence.
- Make the deployment path visible and practical.
- Use the approved tagline, mission and values as framing; never use invented social proof.
- Prefer a small number of strong components over a catalogue of cards.
- Treat mobile as a primary reading and conversion experience.

Apple, Stripe and Linear are quality references for clarity and craft only. Do not copy their branding, layouts or visual identity. The Chargerrr Brand Guidelines PDF takes precedence.

## Colors

| Role | Token | HEX | Use |
|---|---|---|---|
| Black | `--color-black` | `#1D1D1B` | Primary text and authority surfaces |
| Blue | `--color-blue` | `#004899` | Strong text, links and deep brand surfaces |
| Green | `--color-green` | `#96C880` | Environmental surfaces and supporting accents |
| Lime | `--color-lime` | `#CFD600` | Action signal and selected states; verify contrast per context |
| Yellow | `--color-yellow` | `#F2E500` | High-energy signal and illustration accent |
| Cyan | `--color-cyan` | `#99D4DF` | Light information surfaces and infrastructure atmosphere |
| Paper | `--color-paper` | `#F7F9F5` | Primary light page background |
| White | `--color-white` | `#FFFFFF` | Cards, form surfaces and inverse text contexts |
| Muted | `--color-muted` | `#52606B` | Supporting copy; test contrast before use for small text |
| Line | `--color-line` | `#D8E1E4` | Borders, dividers and table rules |
| Error | `--color-error` | `#B42318` | Validation and failure states |
| Success | `--color-success` | `#147A4B` | Confirmed states; pair with text, not colour alone |

Use black and blue for authority, green and cyan for calm supporting surfaces, and lime/yellow for deliberate signals. Any final token must pass WCAG 2.2 AA contrast testing.

## Typography

- Primary family: self-hosted Exo variable font from the public Chargerrr site, licensed under SIL OFL. Hindi text falls back when a glyph is not present in the Latin subset.
- Display/headings: Exo Black, with weight 800–900 and tight but readable tracking.
- Subheads: Exo Bold, weight 700.
- Body: Exo Regular, weight 400, `1.5–1.65` line-height.
- Labels/eyebrows: 600–700, uppercase only when short, with generous tracking.
- Captions: 400–500, minimum readable size and never the only source of meaning.

Responsive type scale:

| Role | Mobile | Desktop | Line-height |
|---|---:|---:|---:|
| Display | `clamp(2.75rem, 10vw, 4rem)` | `clamp(4rem, 7vw, 7rem)` | 0.96–1.05 |
| H1 | `2.75rem–4rem` | `4rem–6rem` | 0.98–1.05 |
| H2 | `2rem–2.75rem` | `3rem–4rem` | 1.05–1.12 |
| H3 | `1.35rem–1.75rem` | `1.5rem–2rem` | 1.15–1.25 |
| Body | `1rem–1.125rem` | `1.0625rem–1.25rem` | 1.5–1.65 |
| Label | `0.75rem–0.875rem` | `0.75rem–0.875rem` | 1.3 |

Do not use scale alone to signal hierarchy; combine typography with spacing, alignment and content structure.

## Layout and spacing

- Base spacing unit: 4px; use a small token set: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128.
- Container: `min(100% - 2rem, 1200px)` on small screens; up to `1280px` for large layouts.
- Reading measure: keep long text near 60–72 characters per line.
- Section padding: 64–96px mobile, 96–144px desktop, adjusted to content density.
- Grid: 4 columns mobile conceptually through stacked flow; 8 columns tablet; 12 columns desktop.
- Use left alignment for technical/business content. Centre only short, intentional statements.
- At 1440px, use generous outer margins and a clear content rail; do not fill space with decorative modules.

Breakpoints and behavior:

| Width | Behavior |
|---:|---|
| 375px | Single column, compact navigation, full-width primary actions, no horizontal overflow |
| 768px | Two-column opportunities, tablet navigation spacing, readable form grouping |
| 1024px | Desktop navigation and split hero/content layouts where hierarchy supports it |
| 1440px | Wider content rail, larger type and deliberate negative space; preserve reading measure |

## Components

- Navigation: semantic `<nav>`, crawlable links, clear active/focus states, compact mobile menu, persistent proposal CTA only when its destination is real.
- Hero: one specific H1, one supporting explanation, one primary action and one secondary action. Use imagery to clarify infrastructure, never as a text substitute.
- Buttons: 44px minimum target, strong primary contrast, visible focus ring, clear verb labels, disabled/loading/error states where applicable.
- Charger cards: show only approved product data; prioritize model/category/power/connector/availability and a source or review date. Never imply price or compatibility without evidence.
- Specification tables: real table semantics, grouped headings, mobile overflow handled deliberately, units included and unknown values explicit.
- Investment sections: explain the next diligence step, not projected returns or unsupported traction.
- Lead forms: labels always visible, grouped fields, consent adjacent to the action, inline errors associated with inputs, preserved values on failure, success only after persistence.
- Process timeline: five clear steps—requirements, assessment, proposal, installation, go live—while distinguishing Chargerrr coordination from partner field work.
- FAQ: native disclosure behavior where suitable, concise factual answers, no FAQ schema unless the visible content qualifies and is approved.
- Trust indicators: verified legal identity, approved relationships or evidence only; placeholders should be honest and not look like testimonials.
- Footer: legal links, company identity, crawlable internal links and approved contact route.
- States: define loading, empty, success, error, partial and unavailable states before interactive implementation.

## Assets

- Use approved charger photography/renders and infrastructure imagery only.
- Prefer real, contextually relevant site imagery over generic stock. Do not publish unapproved OEM logos or product renders.
- Icons should be simple, consistent and paired with text where meaning matters.
- Logo lockup: use the public site's transparent C mark with the Exo Black `Chargerrr` wordmark. Header uses a 36px mark, 20px wordmark and 10px gap; footer uses a 40px mark. Use the dark mark on light surfaces and the live site's invert treatment with light text on dark surfaces. Keep the mark's internal transparent clear space.
- Illustrations should be restrained, geometric and infrastructural rather than playful.
- Target aspect ratios: hero 16:9 or wide 3:2; card media 4:3; product image 1:1; OG image 1.91:1.
- Use `next/image` or the project’s approved equivalent, responsive sizes, modern formats and meaningful alt text. Decorative images must be empty-alt and not carry essential content.

## Motion

Motion is a future layer, not part of this foundation pass. Default to 160–240ms for small state changes and 240–400ms for section transitions, using standard ease-out curves. Avoid scroll-jacking, autoplay video, layout-shifting effects and animation that delays content. Honor `prefers-reduced-motion: reduce` by removing non-essential motion and preserve usable focus/reading order.

## Quality gates

Every future page must be reviewed at 375px, 768px, 1024px and 1440px; keyboard tested; checked for WCAG 2.2 AA contrast/focus intent; verified for no horizontal overflow; and compared against approved content and claims. Visual critique must identify severity and business impact before fixes are applied.
