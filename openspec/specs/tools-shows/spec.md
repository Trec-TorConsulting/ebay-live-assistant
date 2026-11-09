# Tools shows

## Purpose
Tools shows assists users participating in power tool, hardware, and jobsite equipment live auctions. It extracts exact manufacturer model numbers, differentiates bare tools from complete kits, identifies brushless motors, and pairs items with correct tool comps.

## Requirements

### Requirement: Model number and brand extraction
The system SHALL parse:
- Major brands: Milwaukee, DeWalt, Makita, Bosch, Festool, Ryobi, Ridgid.
- Precise model identifiers (e.g., Milwaukee `2904-20`, DeWalt `DCD999B`).
- Suffix code interpretation (e.g., `-20` indicates bare tool, `-22` indicates kit with two batteries).

#### Scenario: Bare tool model identified
- **WHEN** listing title specifies "Milwaukee M18 Fuel Hammer Drill 2904-20"
- **THEN** model 2904-20 is extracted and classified as Bare Tool

### Requirement: Bare tool versus kit verification
The system SHALL check whether batteries, chargers, and cases are included:
- **Bare Tool**: Tool only, no battery or charger included.
- **Kit**: Tool plus specific battery capacities (e.g., 2x 5.0Ah) and charger.
Comps SHALL strictly compare Bare Tools against Bare Tool sales, and Kits against matching Kit sales.

#### Scenario: Kit comps comparison
- **WHEN** an auction includes two 5.0Ah batteries and rapid charger
- **THEN** comps query completed sales for the full kit package

### Requirement: Motor and technology grading
The system SHALL identify motor technology:
- Premium Brushless (Milwaukee FUEL, DeWalt XR, Makita BL).
- Standard Brushless.
- Brushed motor (older legacy generation).
The motor type SHALL be highlighted to prevent overpaying for legacy brushed models.

#### Scenario: Legacy brushed tool flagged
- **WHEN** a legacy brushed drill model is auctioned
- **THEN** a badge flags "Brushed Motor (Legacy Generation)"
