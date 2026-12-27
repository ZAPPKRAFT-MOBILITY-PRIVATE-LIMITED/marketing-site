# Core acquisition journey design

## Journey

1. Visitor completes the five-question site brief.
2. The summary links to the localized contact page using repeated `assessment` query values, each exactly `known` or `unsure`.
3. The server accepts only exactly five allowed values and renders localized labels. Personal information is never placed in the URL.
4. Until destination and legal/business approvals exist, contact capture stays unavailable and `/api/contact` returns 503 without reading or forwarding a body.

## Current CRM evidence

The sibling AgenticCRM repository has `GET /public/forms/:slug` and `POST /public/forms/:slug/submit`. A valid submission creates a `FormSubmission` row with status `RECEIVED` before returning `submissionId` and status. The API form slug, active public form, fields, captcha policy and operational owner are not supplied. The service rate limit is best-effort per-IP, no idempotency key exists in the form submission contract, and the public controller does not enforce `requireCaptcha`. This does not establish the requested production abuse and retry guarantees.

## Evidence target

Verify both locales, malformed query handling, direct API failure, no data forwarding, keyboard access and responsive layout. Do not claim durable enquiry success until a safe CRM staging submission can be inspected by its approved owner.
