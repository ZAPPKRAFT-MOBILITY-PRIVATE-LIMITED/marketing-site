# Final checklist — core acquisition journey

## Slice 1: Homepage orientation — complete
- [x] Hero explains the service, primary action and assessment limit in plain words.
- [x] Four customer audience links reach their own localized routes; partner path is separate.
- [x] Charger link remains an exploration path.

## Slice 2: Audience guidance — complete
- [x] Residential page covers shared parking, access and site management.
- [x] Commercial page covers users, parking time and available power.
- [x] Fleet page covers vehicles, routes, shifts and depot parking time.
- [x] Enterprise page covers multiple sites, local differences and responsibilities.
- [x] Each page links to the site brief and has English/Hindi content.

## Slice 3: Assessment-to-contact handoff — complete in the app
- [x] Summary has a direct link to the contact page.
- [x] Five answers appear in a localized, read-only summary.
- [x] Invalid handoff values are ignored; no personal data is put in the URL.
- [x] Personal-data fields are absent and `/api/contact` returns 503 without reading or forwarding its request body.
- [ ] Approved lead destination, privacy terms and follow-up owner are confirmed; real lead persistence is not verified.
- [x] Privacy page wording matches the no-form state.

## Final checks
- [x] Typecheck and production build pass with a temporary localhost origin.
- [x] English and Hindi homepage and audience routes render; journey links point to the expected paths.
- [x] Homepage checked at 375px, 768px, 1024px and 1440px; all eight audience routes checked at 375px without horizontal overflow.
- [x] Assessment validation focus, keyboard Tab movement and visible labels were checked.
- [x] Mobile Lighthouse on the Hindi homepage: Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100 (54 passed, 0 failed).
- [ ] Confirm the real approved lead destination and privacy handling before enabling or relying on enquiry capture.

Browser observations are recorded in `evidence/browser-observations.json`; the structured design evidence record is `evidence/evidence.json`.
