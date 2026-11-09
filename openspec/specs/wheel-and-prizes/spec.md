# Wheel and prizes

## Purpose
Wheel and prizes tracks mystery boxes, spin-the-wheel games, and slab mystery pulls hosted during live streams. It tracks pulled hits versus remaining prizes, computes dynamic Expected Value (EV), and warns when high-value ceiling prizes have already been awarded.

## Requirements

### Requirement: Prize board setup and hit tracking
The user or system SHALL record the declared prize roster:
- Ceiling hits (top chases and graded slabs) with comp values.
- Mid-tier prizes.
- Floor prizes (minimum guaranteed items).
As prizes are drawn or revealed during the stream, they SHALL be marked as claimed, removing them from the active prize pool.

#### Scenario: Top chase hit pulled
- **WHEN** the host draws and confirms the top chase card
- **THEN** the chase is marked pulled and the remaining prize distribution updates

### Requirement: Dynamic Expected Value (EV) calculation
For each spin or mystery slot, the system SHALL compute the real-time Expected Value:
`EV = (Total Fair Market Value of Remaining Unpulled Prizes) / (Remaining Unpulled Slots)`
The system SHALL compare the active auction bid or Buy-It-Now slot price against the EV.

#### Scenario: Slot price exceeds EV
- **WHEN** remaining EV is $35 per spot and the active bid is $50
- **THEN** the system indicates -30% negative expected value

### Requirement: Floor-only warning
When all declared ceiling and top-tier chase prizes have been won, the system SHALL display an amber "Floor Only Remaining" alert and recommend an entry ceiling aligned strictly with floor prize values.

#### Scenario: All chase items gone
- **WHEN** the last top chase card is awarded
- **THEN** an alert warns that only base floor items remain
