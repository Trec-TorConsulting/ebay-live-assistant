# Diagnostics

## Purpose
Diagnostics inspects what the extension can identify on the active eBay Live page. It displays selector match health, visual element bounding boxes, and diagnostic reports to troubleshoot eBay frontend markup updates.

## Requirements

### Requirement: DOM element inspection
The diagnostics module SHALL probe all registered UI selectors:
- Stream video player (`<video>`).
- Active lot title, image, and Item ID.
- Current bid display, next bid indicator, and bid countdown timer.
- Custom bid text input and Place Bid button.
- Stream chat scroll container and message input.
- Store catalog drawer and Buy-It-Now cards.
- Share button and seller follow button.
For each element, it SHALL report status as `Matched`, `Fallback Heuristic`, or `Not Found`.

#### Scenario: All elements resolved
- **WHEN** diagnostics runs on an active auction
- **THEN** all critical selectors report green `Matched` status

#### Scenario: eBay updates class name
- **WHEN** eBay changes the chat input class name and selector fails
- **THEN** chat input is flagged red `Not Found` and fallback resolution is attempted

### Requirement: Visual element highlighter
The user SHALL be able to toggle "Highlight Elements". When active, high-visibility colored outlines and floating label tags SHALL be rendered over matched page components:
- Video Player: Blue
- Auction & Bidding Controls: Green
- Chat & Host Controls: Yellow
- Store & Catalog: Magenta

#### Scenario: Visual highlight toggle
- **WHEN** user enables element highlights
- **THEN** bounding boxes overlay matched DOM elements in real time

### Requirement: Diagnostic report export
The system SHALL generate a diagnostic bundle containing:
- Extension version, browser user-agent, and screen resolution.
- Live stream URL (with user authentication tokens redacted).
- Selector match matrix and DOM snippet text.
- Fallback heuristic performance metrics.
The report SHALL be exportable via one-click copy to clipboard.

#### Scenario: Copy diagnostic bundle
- **WHEN** user clicks "Copy Diagnostic Report"
- **THEN** the sanitized diagnostic JSON is copied to the clipboard
