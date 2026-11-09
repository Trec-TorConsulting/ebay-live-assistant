# Reference prices

## Purpose
Reference prices ground appraisals in verified historical sales and authentic database pricing. The extension connects to verified public APIs, eBay completed sales, and domain-specific valuation guides.

## Requirements

### Requirement: eBay completed and sold comps
The extension SHALL query eBay completed sold listings for the identified title, card year, grade, and variant. The comp engine SHALL exclude sponsored outliers, damaged lots, and unpaid relists, requiring at least two matching sold items within the last 90 days to establish a verified eBay Sold Median.

#### Scenario: Sufficient matching sold comps
- **WHEN** four confirmed sales match the item attributes within 60 days
- **THEN** the system computes the median sold price and displays the date range of sales

#### Scenario: Fewer than two matching comps
- **WHEN** only one sold comp or no matching sales are found
- **THEN** the system marks eBay comps as insufficient and falls back to external guides or AI estimation

### Requirement: Graded card certification verification
When a valid certification number and grading company (PSA, BGS, CGC, SGC) are detected, the system SHALL query the official cert verification endpoint. For PSA, if a PSA API token is configured, the system SHALL retrieve official slab details, population report, and Auction Prices Realized (APR).

#### Scenario: PSA cert verified
- **WHEN** a PSA cert number is verified via the PSA API
- **THEN** card year, set name, player, grade, and APR comp data are populated

#### Scenario: Invalid or unmatched cert
- **WHEN** a cert lookup returns not found or a mismatched description
- **THEN** a warning badge flags the cert anomaly to alert the user

### Requirement: Numismatic guides and Greysheet
For US and world coins, the system SHALL reference PCGS Coinfacts when a PCGS token is supplied. When a user provides their own Greysheet / CDN dealer API credentials (BYOK), Greysheet wholesale (Bid) and CPG retail values SHALL be fetched. NumisMedia Fair Market Value (FMV) guide medians SHALL serve as retail secondary verification.

#### Scenario: Greysheet BYOK configured
- **WHEN** the user provides valid Greysheet dealer API credentials
- **THEN** wholesale Bid and retail CPG figures are displayed alongside auction comps

### Requirement: Trading Card Game databases
For raw and graded gaming cards, the system SHALL query:
- Pokémon TCG API for card numbers, rarity, and TCGplayer market prices.
- Scryfall for Magic: The Gathering card versions, foil multipliers, and market values.
- YGOPRODeck for Yu-Gi-Oh card editions, sets, and market prices.

#### Scenario: Pokémon card identified
- **WHEN** an item is identified as Charizard Base Set Unlimited Holo
- **THEN** Pokémon TCG API pricing and card details are fetched

### Requirement: Precious metals spot and scrap melt
The system SHALL poll gold-api.com for live spot prices of Gold, Silver, Platinum, and Palladium. It SHALL compute intrinsic melt value for recognized purities:
- Gold: 24k (99.9%), 22k (91.6%), 18k (75.0%), 14k (58.3%), 10k (41.7%).
- Silver: .999 Fine Silver, .925 Sterling, 90% US Pre-1965 Junk Silver, 40% US Silver.
Melt value SHALL update dynamically with spot price fluctuations and serve as the strict floor for bids.

#### Scenario: Silver eagle auction
- **WHEN** a 1 oz .999 silver round is on auction and silver spot is $32.50/oz
- **THEN** the melt floor is calculated as $32.50

### Requirement: Discogs record comps
When a vinyl record or CD is identified and a Discogs token is configured, the system SHALL query the Discogs marketplace for matching releases, displaying lowest, median, and highest sold prices.

#### Scenario: Vinyl album lookup
- **WHEN** an album is identified with catalog number
- **THEN** Discogs release details and sales history are shown
