# Live show

## Purpose
The Live panel displays the eBay Live show the user already has open: title, active lot, viewers, revenue, orders, and top buyers from eBay Live's feed. It records stream activity. It does not bid autonomously, send unauthorized chat, or purchase items.

## Requirements

### Requirement: Session lifetime
The content script SHALL maintain one in-memory session for the live stream ID in the page path, and SHALL clear it when the path is no longer an active eBay Live show. WebSocket or network frames that are not commerce or live auction events SHALL be ignored. The background service worker SHALL store a snapshot of the sending tab's session for side panel rendering.

#### Scenario: Leave the live path
- **WHEN** the page navigates away from the live show URL
- **THEN** the in-memory session is cleared and background state is marked inactive

### Requirement: Current lot
The system SHALL track the active auction's bid, next bid, leader, end time, and status from eBay Live's real-time commerce feed and DOM nodes. When a new lot begins, the system SHALL replace the active lot and SHALL NOT retain the previous lot's bid, leader, or bid count. Next bid SHALL reflect eBay's live minimum increment, not an unverified static minimum.

#### Scenario: New lot starts
- **WHEN** the host advances to a new auction lot
- **THEN** previous lot telemetry is archived and the new lot starts with zeroed bid counters

### Requirement: Anti-snipe countdown tracking
The system SHALL monitor the auction countdown timer. If eBay Live triggers a soft-close dynamic time extension (e.g. extending by 10-15 seconds on late bids), the system SHALL update the projected end time immediately and notify the bid guard.

#### Scenario: Timer extended
- **WHEN** a bid arrives under 5 seconds and eBay Live extends the timer
- **THEN** the new end time is recorded and countdown urgency is refreshed

### Requirement: Sales summary
Every confirmed auction win or Buy It Now purchase in the live feed SHALL increment total session revenue and order count. The panel SHALL display the top buyers ranked by total spend then by order count. These figures SHALL describe the stream's public feed, distinct from the user's personal purchase ledger.

#### Scenario: Consecutive purchases
- **WHEN** multiple items sell during the stream
- **THEN** session revenue and order count update in real time

### Requirement: Show type classification
The system SHALL classify the show as coins, cards, jewelry, luxury, collectibles, comics, electronics, tools, wholesale, or general from its stream title, category breadcrumbs, and seller tags. Category breadcrumbs SHALL outweigh title words. The classification SHALL serve as an appraisal heuristic and reference price guide selector. It SHALL NOT choose a bid amount.

#### Scenario: Trading card stream
- **WHEN** category tags specify Sports Trading Cards or CCG/TCG
- **THEN** the show type is classified as cards

#### Scenario: Precious metals stream
- **WHEN** the title specifies bullion, silver eagles, or Morgan dollars
- **THEN** the show type is classified as coins
