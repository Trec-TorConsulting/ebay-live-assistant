# Shipping costs

## Purpose
Shipping costs computes realistic landed shipping fees for live auction lots. It accounts for seller combined shipping rules, incremental add-on rates, free shipping thresholds, and heavy item freight.

## Requirements

### Requirement: Base and incremental shipping parsing
The extension SHALL read the active lot's listed shipping fee from eBay Live's commerce data. It SHALL parse seller stream terms for combined shipping discounts (e.g., "$5 first item, $1 each additional" or "Free combined shipping after 3 wins").

#### Scenario: First item in stream
- **WHEN** user has 0 prior wins and active lot lists $5.00 shipping
- **THEN** incremental shipping for the lot is calculated as $5.00

#### Scenario: Combined shipping applied
- **WHEN** user has already won an item and seller offers $1.00 combined add-on
- **THEN** incremental shipping for subsequent lots is calculated as $1.00

### Requirement: Free shipping threshold
If a seller offers free shipping over a stated dollar threshold (e.g., "$75+ ships free"), the system SHALL compute remaining spend needed. When threshold is met, incremental shipping for subsequent lots SHALL drop to $0.00.

#### Scenario: Spend crosses free shipping threshold
- **WHEN** user spend reaches $80 on a $75 free shipping stream
- **THEN** incremental shipping for the current lot displays as $0.00

### Requirement: Pallet and freight identification
For heavy machinery, wholesale pallets, and large electronics, the system SHALL flag freight warnings and prevent assuming small-parcel USPS Ground Advantage rates.

#### Scenario: Freight lot identified
- **WHEN** listing indicates freight or local pickup only
- **THEN** a freight badge warns the user that standard parcel shipping does not apply
