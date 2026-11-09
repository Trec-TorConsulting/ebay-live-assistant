# Auto-share

## Purpose
Auto-share periodically triggers eBay Live's share action (Copy link, X/Twitter, Facebook) to boost stream visibility and engagement. It runs with randomized intervals and safety pauses, pausing immediately on errors or user intervention.

## Requirements

### Requirement: Share mechanisms
The system SHALL support two sharing methods:
1. Native clipboard share: invokes the stream's "Copy link" action or writes the canonical stream URL directly to the clipboard.
2. Background share tab: opens a minimized/muted background tab to execute share interactions without disrupting the user's primary viewing stream.

#### Scenario: Copy link share
- **WHEN** Auto-share triggers with "Copy link" selected
- **THEN** the stream link is refreshed on the clipboard and share count increments

### Requirement: Interval pacing and jitter
The interval between repeated shares SHALL be configurable with a minimum safe baseline of 4 seconds. The system SHALL inject pseudo-random jitter (±20% to ±40%) into each cycle to mimic human interaction and avoid platform rate penalties.

#### Scenario: Share interval timing
- **WHEN** interval is set to 8 seconds
- **THEN** successive shares execute with randomized variance between 6.4 and 9.6 seconds

### Requirement: Cycle limits and controls
The user SHALL be able to configure:
- Run mode: Specific share count (e.g., 25, 50, 100 shares) or continuous run until stopped.
- Shortcut toggle: Keyboard shortcut `Alt+Shift+S` SHALL instantly toggle sharing on or off.
The active count of confirmed shares SHALL display prominently in the side panel and on-page drawer.

#### Scenario: Target share count reached
- **WHEN** 50 configured shares have completed
- **THEN** auto-sharing stops automatically and an alert confirms completion

### Requirement: Error handling and pause
If eBay displays a rate-limit banner, security check, or error dialog, the system SHALL halt sharing immediately, play an attention chime, and set the status badge to paused.

#### Scenario: Rate limit encountered
- **WHEN** a sharing error dialog appears
- **THEN** sharing pauses immediately and does not retry automatically
