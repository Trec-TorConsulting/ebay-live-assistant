# Estate shows

## Purpose
Estate shows assists users bidding in antique, estate sale, and vintage jewelry streams. It verifies precious metal hallmarks, distinguishes solid metals from plated or filled items, calculates baseline scrap melt values, and surfaces designer premiums.

## Requirements

### Requirement: Hallmark and purity identification
The system SHALL scan listing titles, descriptions, and host notes for precious metal markings:
- Solid Gold: `10K` (`417`), `14K` (`585`), `18K` (`750`), `24K` (`999`).
- Silver: `925`, `STERLING`, `Coin Silver` (`900`).
- Plated / Filled (warning flags): `GP`, `GE`, `HGE`, `GF` (Gold Filled), `RGP`, `EPNS` (Electroplated Nickel Silver).
When plated or filled markers are detected, the system SHALL flag the item as non-solid and prevent solid melt calculations.

#### Scenario: Gold filled item detected
- **WHEN** an item is listed as "14K GF Vintage Bracelet"
- **THEN** the system badges the item as "Gold Filled (Not Solid Gold)" and suppresses solid melt floor

### Requirement: Scrap melt floor calculation
When solid metal purity and gram weight are identified, the system SHALL compute the intrinsic melt value using real-time spot rates from gold-api.com:
`Melt Value = (Weight in Grams) * (Troy Oz Spot / 31.1035) * Purity Pct`
The melt value SHALL form the non-negotiable appraisal floor.

#### Scenario: 14k gold ring calculation
- **WHEN** a 14k gold band weighs 5.0 grams and gold spot is $2,700/oz
- **THEN** melt value is calculated as ~$253.50 ($5.0 * ($2,700 / 31.1035) * 0.583)

### Requirement: Designer and vintage maker marks
For signed jewelry and antique makers (e.g., Tiffany & Co., Cartier, David Yurman, Georg Jensen), the system SHALL search completed eBay comps for signed pieces rather than unbranded scrap valuations.

#### Scenario: Signed designer piece
- **WHEN** an item has verified Tiffany & Co. hallmarks
- **THEN** comps reflect historical designer finished jewelry sales
