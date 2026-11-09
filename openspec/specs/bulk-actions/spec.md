# Bulk actions

## Purpose
Bulk actions streamline following live stream sellers and bookmarking upcoming eBay Live scheduled events. It includes a preview mode that verifies elements before executing and enforces safety pauses.

## Requirements

### Requirement: Host follow and event bookmarking
The system SHALL scan the current host page and seller event calendar to locate:
1. Seller "Follow" button.
2. Upcoming eBay Live schedule cards with "Remind me" / "Save event" buttons.
The user SHALL be able to follow the host and bookmark all upcoming streams with one click. Already followed sellers or already saved events SHALL be detected and skipped.

#### Scenario: Upcoming streams available
- **WHEN** the seller has three upcoming scheduled shows not yet bookmarked
- **THEN** the bulk tool queues only those three unbookmarked shows

### Requirement: Preview mode (dry-run)
The bulk panel SHALL provide a "Preview" toggle enabled by default. In preview mode, target buttons SHALL be highlighted with a distinctive cyan border and action counts displayed, without executing any clicks.

#### Scenario: Preview toggle active
- **WHEN** the user initiates bulk actions in preview mode
- **THEN** matching buttons outline in cyan and no click events are fired

### Requirement: Human jitter and rate limiting
When executing live bulk actions, the system SHALL enforce a randomized pause between consecutive clicks (between 1,500ms and 3,200ms). If eBay displays an error dialog, captcha, or rate-limit prompt, the execution SHALL halt immediately and notify the user.

#### Scenario: Safe execution interval
- **WHEN** multiple events are being bookmarked
- **THEN** each action waits at least 1.5 seconds with jitter before triggering the next
