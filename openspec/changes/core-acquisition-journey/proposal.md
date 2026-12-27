# Complete the core acquisition journey

## Why

Connect the localized site brief to a safe enquiry destination without claiming persistence before an approved CRM and privacy contract exists.

## Scope

- Preserve exactly five site-brief availability answers across the localized contact handoff, with no personal data in the URL.
- Keep personal-data submission disabled until the CRM contract and business/legal approvals are supplied.
- Record implementation and verification evidence, including blockers.

## Acceptance criteria

- A valid five-answer site brief reaches the contact page in English or Hindi and is shown for review.
- Invalid, incomplete or extra query values are ignored.
- The contact page and API do not accept, forward or store personal information while approvals are missing.
- Production completion remains blocked until persistence, abuse protection, duplicate/retry behavior, privacy terms and follow-up responsibility are verified.

## Dependencies

- Approved AgenticCRM form slug and field contract, active public form configuration and CRM owner.
- CRM-supported abuse protection and duplicate/retry semantics.
- Approved privacy notice, consent language, retention period, processor details and follow-up owner.
- Safe staging/test route and test data for end-to-end verification.

## Risks and rollback

- The handoff query is limited to five fixed answer codes; no personal details are carried.
- Enquiry capture remains disabled; enabling it before the listed approvals would create unapproved collection and duplicate risk.
- Rollback is limited to the localized brief/contact code and this OpenSpec change; no CRM records are created or modified.
