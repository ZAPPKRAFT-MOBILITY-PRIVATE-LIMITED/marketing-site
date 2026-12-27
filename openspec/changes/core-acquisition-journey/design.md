# Core acquisition journey design

## Direction

- **Visitor job:** understand whether Chargerrr can help, find the relevant site context, and prepare a useful first conversation.
- **Audience:** Indian property decision-makers, fleet operators and enterprise teams, including visitors new to EV charging.
- **Tone:** practical, plain and honest. Explain abbreviations when they are needed; do not claim delivery capabilities, products or outcomes that are not approved.
- **Visual approach:** retain the existing Chargerrr brand and component styles. Improve content order and route usefulness without introducing a new visual system or decorative components.
- **Primary action:** prepare a site brief. **Secondary action:** explore illustrative charger categories.

## Journey

1. Homepage identifies the service and sets expectations for the short site brief.
2. Visitor picks a residential, commercial, fleet or enterprise route.
3. The route explains the questions that matter for that situation and links to the brief.
4. The brief asks whether five categories of information are available, then shows a summary.
5. The visitor continues to the contact page; it shows the five answers as a read-only summary.
6. The page explains that personal enquiry collection is unavailable until the privacy and CRM contract is approved.

## Handoff contract

- Query parameter: repeated `assessment` values, each exactly `known` or `unsure`.
- Expected count: five values, in the existing assessment step order.
- No name, email, phone, organisation, location, or free text is carried in the URL.
- The contact page localizes the human-readable labels server-side and displays the answers without a personal-data form.
- Invalid, incomplete, or oversized values produce no prefill.
- `/api/contact` returns 503 without reading or forwarding a request body.

## Evidence targets

- Routes: `/en`, `/hi`, `/en/solutions/{residential,commercial,fleet,enterprise}`, corresponding Hindi routes, `/[locale]/tools/site-assessment`, and `/[locale]/contact`.
- Viewports: 375px, 768px, 1024px and 1440px.
- States: assessment summary, contact-page handoff, disabled enquiry endpoint, keyboard focus and reduced-motion behavior.
