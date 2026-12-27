## MODIFIED Requirements

### Requirement: Preserve a site brief when moving to contact
The localized site assessment SHALL carry only its five fixed availability answers to the contact page, and the contact page SHALL use them only when exactly five allowed values are present.

#### Scenario: Visitor completes the site brief
- **WHEN** the visitor continues from the completed summary
- **THEN** all five answers appear in localized form on the contact page and no personal information is placed in the URL

#### Scenario: Assessment values are malformed
- **WHEN** query values do not contain exactly five `known` or `unsure` values
- **THEN** the contact page does not render a brief prefill

### Requirement: Be truthful about enquiry delivery
The site SHALL not collect or forward personal enquiry data until the destination and privacy handling are approved, and SHALL show success only after durable persistence is confirmed.

#### Scenario: Enquiry destination is not approved
- **WHEN** a visitor reaches contact or calls the enquiry API before approval
- **THEN** the page explains that delivery is unavailable and the API returns an unavailable response without reading or forwarding form data

#### Scenario: CRM persistence is confirmed
- **WHEN** the approved integration receives a safe submission and confirms durable persistence
- **THEN** the site may show success with the returned reference
