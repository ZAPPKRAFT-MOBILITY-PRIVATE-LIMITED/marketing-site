# Complete the core acquisition journey

## Why

The homepage already introduces Chargerrr and its audiences, but the audience routes are generic and the site assessment ends without a next action. Connect the existing pieces so a visitor can understand the offer, find guidance for their situation, prepare a short brief, and review it on the contact page.

## Scope

- Localized homepage hero and audience-choice section.
- Localized residential, commercial, fleet and enterprise solution pages.
- Site-assessment summary and localized contact-page handoff.
- A final, reviewable checklist for this journey.

## Acceptance criteria

- The homepage says what the primary action does and what it does not do; every audience link reaches the intended route.
- Each solution route gives audience-specific planning questions and one useful next step, in English and Hindi.
- Completing the site brief offers a direct path to contact; its five answers appear in a localized, read-only summary.
- Handoff query values are limited to the expected answer codes and count. No personal data is placed in the URL.
- Personal-data fields remain unavailable while legal/privacy and CRM approvals are pending; `/api/contact` returns 503 without reading or forwarding a body.
- Key routes render without horizontal overflow at 375px, 768px, 1024px and 1440px; keyboard focus and labels remain usable.

## Dependencies

- Existing localized routes and content model.
- Approved lead-system endpoint remains an external business dependency; this change does not invent or configure one.
- Privacy, consent, retention, processor and follow-up approvals remain external business dependencies.

## Risks and rollback

- Query-string answers could be stale or malformed; accept only the fixed five `known`/`unsure` codes and otherwise omit the prefill.
- English and Hindi content could drift; keep paired content together and check both locales.
- Rollback is limited to the listed pages/components/content and this OpenSpec change; no database or lead-system data is changed.
