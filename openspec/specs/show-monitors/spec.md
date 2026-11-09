# Show monitors

## Purpose
Show monitors allows users to track up to four concurrent eBay Live streams in background tabs. It surfaces live lots, current bids, and catalog steal/deal badges from all monitored streams in a consolidated multi-stream dock.

## Requirements

### Requirement: Multi-tab background tracking
The extension SHALL support monitoring up to four open eBay Live streams simultaneously. Background monitoring tabs SHALL have audio muted by default and video throttled to minimize CPU, memory, and bandwidth consumption.

#### Scenario: User opens second live stream
- **WHEN** a second eBay Live tab is loaded
- **THEN** it registers as a monitored stream in the background dock

### Requirement: Cross-tab status aggregation
The background service worker SHALL collect telemetry from each monitored tab:
- Seller username and stream title.
- Active auction lot title, current bid, and countdown timer.
- Highest-value "Steal" or "Deal" badge detected in that stream's catalog.
- Wishlist match alerts.
These metrics SHALL be broadcast to the active side panel.

#### Scenario: Steal detected in background stream
- **WHEN** Stream B's catalog scanner finds a 40% discount card
- **THEN** Stream B's dock card highlights green with a "Steal" badge

### Requirement: One-click tab focus and jump
Clicking any monitored stream in the multi-stream dock SHALL bring that browser tab to the foreground and unmute audio if configured.

#### Scenario: User jumps to background deal
- **WHEN** the user clicks "View Stream" on Stream B's card
- **THEN** the browser switches active focus to Stream B's tab
