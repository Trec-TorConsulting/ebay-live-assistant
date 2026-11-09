# Case-pack shows

## Purpose
Case-pack shows analyzes bulk lots, wholesale pallets, and card box/case breaks. It calculates true per-piece landed costs, reconciles stated piece counts, separates seller retail claims from actual market value, and models break-even resale thresholds.

## Requirements

### Requirement: Piece count and unit cost calculation
The system SHALL parse stated piece counts from titles, descriptions, and pinned lot notes (e.g., "10x Blaster Boxes", "Case of 12", "Lot of 50 Pieces"). It SHALL calculate:
`Landed Per-Piece Cost = (Total Landed Cost) / Piece Count`
`Per-Piece Fair Market Value = (Appraised Lot Market Value) / Piece Count`

#### Scenario: Blaster box case lot
- **WHEN** a 20-box case is auctioned for $400 landed
- **THEN** landed cost per box is computed and displayed as $20.00/box

### Requirement: Seller claim disambiguation
Seller-stated MSRPs, estimated retail values, and struck-through original prices SHALL be explicitly labeled as "Seller Claimed MSRP" and SHALL NOT be treated as verified market comps.

#### Scenario: Inflated retail claim
- **WHEN** a listing specifies "Retail $1,200! Starting at $200"
- **THEN** "$1,200" is badged as "Seller Claim" while appraisal relies on sold comps

### Requirement: Break-even resale calculator
For wholesale and case-pack lots, the system SHALL calculate the minimum gross selling price required per piece to break even after standard marketplace fees (13.25% fee + outbound shipping):
`Break-Even Price = (Per-Piece Cost + Outbound Shipping + $0.30) / (1 - 0.1325)`

#### Scenario: Calculate resale break-even
- **WHEN** an item's landed per-piece cost is $15 and shipping is $4
- **THEN** break-even resale price is computed as ~$22.25

### Requirement: Card break team and division allocation
For sports card box and case breaks (Pick Your Team, Random Team, or Division), the system SHALL reference set checklist distributions to show estimated hit density and recent sales for that team's rookies and autographs.

#### Scenario: PYT team break
- **WHEN** an auction is for "San Antonio Spurs" in NBA Prizm
- **THEN** top rookie checklist targets and recent team break comps are surfaced
