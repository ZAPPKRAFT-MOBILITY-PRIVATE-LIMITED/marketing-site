## ADDED Requirements

### Requirement: Guide visitors from the homepage to audience-relevant planning
The localized homepage SHALL explain its primary next step and provide working paths to audience-specific guidance without unverified claims.

#### Scenario: Visitor chooses an audience
- **WHEN** a visitor selects residential, commercial, fleet or enterprise guidance
- **THEN** the destination explains relevant planning questions and offers a clear next step

### Requirement: Preserve a site brief when moving to contact
The localized assessment SHALL allow a visitor to carry its five availability answers to the contact page without placing personal data in the URL.

#### Scenario: Visitor completes the site brief
- **WHEN** the visitor chooses to continue from the summary to contact
- **THEN** all five answers appear in a read-only summary in the current locale

#### Scenario: Assessment values are malformed
- **WHEN** query values do not contain exactly five allowed answer codes
- **THEN** the contact page does not render a brief summary

### Requirement: Be truthful about enquiry delivery
While privacy and CRM approvals are pending, the site SHALL not render fields for personal enquiry data, and the contact API SHALL return an unavailable response without reading or forwarding submitted data.

#### Scenario: Enquiry approvals are pending
- **WHEN** a visitor reaches the contact page or calls the contact API
- **THEN** the page contains no personal-data fields and the API returns 503 without reading or forwarding the request body
