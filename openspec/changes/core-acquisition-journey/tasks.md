# Core acquisition journey checklist

## Safe site-brief handoff
- [x] The completed brief links to the localized contact page.
- [x] Exactly five `known`/`unsure` values are carried; no personal data is put in the URL.
- [x] Contact page validates the full answer count/codes and renders a localized summary only for valid input.
- [x] The contact page does not render personal-data fields while the delivery/privacy contract is pending.
- [x] `/api/contact` fails closed with 503 and does not read or forward request data.

## Production enquiry delivery — BLOCKED
- [ ] Confirm active public CRM form slug, exact required/optional field keys, field limits and source mapping.
- [ ] Confirm a CRM owner and a safe staging route; verify one saved submission by inspecting its durable CRM record. No test submissions have been sent.
- [ ] Approve abuse controls, captcha enforcement and shared rate-limit ownership. Current CRM form uses best-effort per-IP counting; its public controller does not enforce `requireCaptcha`.
- [ ] Approve duplicate and retry behavior. Current CRM public form contract has no idempotency key; a transport timeout can leave persistence outcome ambiguous.
- [ ] Legal/business approval: privacy notice, purpose, consent wording, retention period, processor details and follow-up responsibility.
- [ ] Once approvals land, implement the confirmed adapter, restore the approved form journey, and verify persistence and failure preservation in staging.

## Verification
- [x] Typecheck and production build pass on this branch.
- [x] Existing Playwright suite passes 11 checks with one optional capture test skipped; includes English/Hindi brief handoff, malformed query values and disabled API response.
- [x] Existing Playwright route/layout checks cover both locales at 375px, 768px, 1024px and 1440px; keyboard and reduced-motion journeys pass.
- [ ] Record staging persistence evidence after a safe test route is supplied.

Slice status: **BLOCKED**. The no-PII handoff is implemented and locally verified; enquiry submission and real persistence are not.
