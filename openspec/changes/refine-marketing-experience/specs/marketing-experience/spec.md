## ADDED Requirements

### Requirement: Present a clear and usable public experience
The site SHALL communicate its EV infrastructure context, relevant audiences and available next steps through a responsive, accessible, visually coherent interface using only approved claims.

#### Scenario: Visitor enters the homepage
- **WHEN** a visitor opens the homepage at desktop or mobile size
- **THEN** they can identify the subject, audiences and a truthful next step without horizontal overflow or obscured essential content

#### Scenario: An enquiry channel is unavailable
- **WHEN** contact or product information is still pending approval
- **THEN** the page labels its destination accurately and does not imply a working form, approved product or service commitment

#### Scenario: Visitor navigates without a pointer
- **WHEN** the visitor uses keyboard navigation or reduced-motion preferences
- **THEN** controls remain operable, focus is visible, content remains available and motion preferences are respected

### Requirement: Publish crawlable and consistent search signals
Indexable pages SHALL provide unique intent-aligned metadata, semantic content, self-consistent canonical URLs and links, and structured data supported by visible verified facts.

#### Scenario: Search crawler requests an indexable route
- **WHEN** an indexable page is fetched as HTML
- **THEN** it contains a descriptive title, description, canonical, one H1, coherent heading hierarchy and useful internal links

#### Scenario: Placeholder remains unapproved
- **WHEN** a page is deliberately marked noindex pending approval
- **THEN** it remains noindex and is omitted from the sitemap until its publishing status changes

#### Scenario: Structured data or social metadata is emitted
- **WHEN** search or social metadata is generated
- **THEN** it identifies the correct page and uses valid URLs and facts reflected in the page; structured data parses and matches its visible content

### Requirement: Make factual content understandable to people and AI systems
The site SHALL present clear, concise and verifiable information in accessible HTML without claiming guaranteed search or AI visibility.

#### Scenario: Visitor asks a supported question
- **WHEN** a question is answered on the page
- **THEN** the answer states the supported facts directly and distinguishes pending or unverified details

#### Scenario: Optional llms.txt is provided
- **WHEN** the site publishes llms.txt
- **THEN** it lists accurate, maintained references to useful eligible content and is not treated as a Google ranking requirement

### Requirement: Verify release quality with measured evidence
The implementation SHALL be checked for accessibility, responsive behavior, search correctness and performance with reproducible results and explicit limitations.

#### Scenario: Release candidate is assessed
- **WHEN** validation runs
- **THEN** mobile and desktop rendering, keyboard interaction, contrast, reduced motion, route links, sitemap, robots, metadata, structured data, production build and Lighthouse are checked or reported as unavailable with reasons

#### Scenario: Field metrics are unavailable
- **WHEN** only lab measurements are available
- **THEN** results are labeled as lab data and no p75 Core Web Vitals compliance is claimed

### Requirement: Explain the path from site planning to live charging
The localized site assessment SHALL expose the five installation stages in sequence without requiring animation or JavaScript to read them.

#### Scenario: Visitor reviews an initial site brief
- **WHEN** a visitor moves between assessment steps and reviews the summary
- **THEN** answers remain available during that visit, missing answers are identified, and the summary reflects the selected information

#### Scenario: Visitor follows the installation journey
- **WHEN** a visitor scrolls through the stages or follows a stage link
- **THEN** the experience keeps the order and descriptions available, and any stage highlighting does not take control of scrolling

### Requirement: Preserve assumptions when visualizing estimates
Charging power comparisons and hypothetical investment graphics SHALL reflect their underlying values, retain text alternatives and keep the applicable assumptions and risk information available.
