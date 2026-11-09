# Electronics shows

## Purpose
On an electronics live stream, differentiate generic liquidation pull-buckets and mystery pallets from specific tested devices. It displays condition, testing status, power-on verification, and shipping tiers before AI model valuation answers.

## Requirements

### Requirement: Electronics stream pass
The electronics evaluation pass SHALL activate when the stream category includes Consumer Electronics, Computers, Cell Phones, or Audio Equipment, or when the active auction lot represents a mystery pull or liquidation pallet.

#### Scenario: Liquidation pallet stream
- **WHEN** category includes Wholesale Electronics and Pallet Pulls
- **THEN** the electronics pass activates

### Requirement: Pull bucket versus specific device identification
A listing SHALL be classified as a generic "Pull Bucket" when the title denotes a size tier, weight bracket (e.g. "Medium Box 3-5 LBS"), random mystery grab, or generic category without an exact model number or storage specification. When an exact manufacturer model number is present, it SHALL be classified as a "Specific Device".

#### Scenario: Random mystery pull
- **WHEN** the lot title is "LARGE Mystery Tech Box #4"
- **THEN** the lot is classified as a pull bucket and individual item model valuation is bypassed

#### Scenario: Specific device lot
- **WHEN** the lot title is "Sony WH-1000XM5 Wireless Headphones (Black)"
- **THEN** the lot is classified as a specific device and evaluated for model-specific comps

### Requirement: Condition and testing status quick read
The system SHALL parse seller condition statements:
- Brand New / Sealed
- Open Box / Like New
- Tested & Fully Working
- Untested / As-Is / For Parts
A seller's stream-level title claim (e.g., "All Working Tech!") SHALL NOT override a lot-level subtitle indicating "For Parts / Untested".

#### Scenario: Untested lot flagged
- **WHEN** lot description states "Powers on, untested further, sold as-is"
- **THEN** the lot is badged with an amber "Untested / As-Is" advisory
