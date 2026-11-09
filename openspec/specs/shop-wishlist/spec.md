# Shop wishlist

## Purpose
Shop wishlist lets users specify cards, coins, players, sets, or electronics models they wish to acquire. It continuously monitors live auction lots, upcoming queues, and shop catalogs, alerting the user whenever a target item appears.

## Requirements

### Requirement: Wishlist item configuration
Users SHALL be able to define wishlist entries with:
- Search query / keywords (supports fuzzy and case-insensitive matching).
- Optional target grade (e.g., PSA 10, Raw NM, PCGS MS65).
- Optional maximum purchase ceiling.
- Alert priority (Normal, High Priority).

#### Scenario: Add wishlist entry
- **WHEN** user adds "Shohei Ohtani PSA 10" with $150 ceiling
- **THEN** the entry is saved to local storage under the wishlist ledger

### Requirement: Real-time stream matching
The matching engine SHALL evaluate:
1. Current active auction title and description.
2. Upcoming lot queue in the stream schedule.
3. Live store Buy-It-Now product catalog.
4. Items identified via table scan.
When a match is found, an immediate alert SHALL trigger and the matching item card SHALL be badged with a gold "Wishlist Target" star.

#### Scenario: Match in upcoming queue
- **WHEN** the host queues an item matching "Shohei Ohtani PSA 10"
- **THEN** a wishlist alert chimes and flags the upcoming lot number

### Requirement: Automated ceiling synchronization
If a matched item has a configured wishlist ceiling, the bid guard SHALL automatically pre-populate that ceiling for the lot when it opens for bidding.

#### Scenario: Lot opens for bidding
- **WHEN** the wishlisted lot becomes the active auction
- **THEN** the bid guard automatically sets the ceiling to $150
