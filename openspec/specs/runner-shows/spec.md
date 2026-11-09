# Runner shows

## Purpose
Runner shows supports high-velocity live auctions characterized by dollar starts, rapid 15 to 30 second auction clocks, and back-to-back lots. It uses queue pre-fetching to evaluate items before they go live, delivering instant appraisals when the clock starts.

## Requirements

### Requirement: Queue look-ahead and pre-fetching
When a stream is identified as running fast auctions, the system SHALL read the upcoming lot queue (up to five lots ahead). It SHALL trigger background identification and reference price lookups for queued items before they open for bidding.

#### Scenario: Upcoming lot pre-fetched
- **WHEN** Lot #12 is queued while Lot #10 is currently on auction
- **THEN** Lot #12's comps and suggested max ceiling are pre-computed in memory

### Requirement: Instant 0ms appraisal presentation
When a pre-fetched lot transitions to the active auction, the system SHALL display its appraisal, verified comps, and bid guard ceiling instantly without waiting for network or model requests.

#### Scenario: Pre-fetched lot opens
- **WHEN** the host transitions to pre-fetched Lot #12
- **THEN** the appraisal appears with zero latency (<50ms)

### Requirement: Sudden-death clock mode
When the auction timer is set to 15 seconds or less, the system SHALL enter Sudden-Death mode:
- Visual clock pulses with high-contrast timer digits.
- Pre-sets Quick Bid to the optimal 80% comp increment.
- Arms the bid guard against late-second panic bidding.

#### Scenario: 15-second clock starts
- **WHEN** a 15-second runner auction begins
- **THEN** Sudden-Death mode activates with pre-calculated quick bid buttons
