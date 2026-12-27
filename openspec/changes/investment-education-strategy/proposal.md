# Improve investment education and project strategy

## Why

The current investment page teaches an arbitrary equal allocation and the calculator presents a fixed example as cash available to distribute. It does not explain a project selection strategy, distinguish infrastructure counts from operating demand, or disclose all material omitted costs. Visitors need a clear, evidence-led explanation of the opportunity and its risks before seeing example economics.

## Scope

- Refine the homepage investment teaser, `/[locale]/investments`, and `/[locale]/investments/calculator` in English and Hindi.
- Replace equal-allocation framing with a demand-led project selection strategy, project economics, risks, and diligence questions. Keep national market figures off the page until their source is independently accessible and verified.
- Correct the example energy calculation and label all illustrative inputs and omitted costs.
- Update the section map, content approval register, and this active OpenSpec change.
- No investment offer, return estimate, investor eligibility claim, company project metric, new lead form, or new dependency.

## Acceptance criteria

- A first-time reader can distinguish the limits of national charging counts, local utilization, project demand, company deployments, and investment returns.
- Strategy copy describes a conservative project selection and capital staging framework without implying that projects or outcomes already exist.
- The page explains demand evidence, site/power feasibility, full project costs, operating responsibility, downside risks, and diligence.
- The English and Hindi pages present equivalent facts and caveats. Do not publish a national market number until its dated primary source can be independently verified and reviewed.
- The example calculator states its teaching assumptions, calculates energy from rated power × available hours × utilization, and does not label residual cash as distributable or as an investor return.
- Existing routes, server rendering, navigation and risk disclosures remain intact.

## Dependencies and decisions

- Public company strategy language is a founder-level positioning decision and remains recorded for founder review.
- Hindi copy needs qualified native-language review; legal and financial language needs qualified review before any investment solicitation.
- The current contact route is not used as an investor-conversion CTA because the approved investor enquiry/CRM contract is not established.

## Risks and rollback

Readers may mistake example arithmetic for investment evidence. Keep its assumptions, exclusions and illustrative-only note beside the result. Add no national count until the primary source can be checked. Roll back the localized content, calculator formula and associated styles together; there is no data migration.
