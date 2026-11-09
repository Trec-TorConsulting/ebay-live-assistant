# Buy-it-now product appraisal

## Purpose
The Buy-It-Now (BIN) Product Appraisal scanner examines the live stream's product drawer and pinned catalog. It compares listed buy-it-now prices against verified eBay sold comps, identifying underpriced items ("Steals" and "Deals"), calculating potential resale margins, and enabling quick navigation in the store.

## Requirements

### Requirement: Catalog scanning
The extension SHALL read the stream's store drawer or product carousel on initial load and whenever DOM mutations indicate catalog changes. It SHALL capture title, BIN price, stock quantity, item ID, and image URL for every active product.

#### Scenario: Shop drawer opens
- **WHEN** the host opens or updates the live shop catalog
- **THEN** all listed items are parsed into the extension's store ledger

### Requirement: Valuation and deal badges
For each scanned catalog item, the system SHALL check recent eBay completed sold listings. It SHALL assign badges based on the listing price relative to the 60-day sold median:
- **Steal**: Listed price is >30% below sold median.
- **Deal**: Listed price is 15% to 30% below sold median.
- **Fair**: Listed price is within ±15% of sold median.
- **Overpriced**: Listed price is >15% above sold median.
Items with fewer than two verified comps SHALL be labeled "Market: no price yet".

#### Scenario: Underpriced trading card in shop
- **WHEN** a card is listed at $40 Buy-It-Now and recent eBay sold comps average $75
- **THEN** the item receives a "Steal" badge with estimated +$35 margin

### Requirement: Resale flip profit calculator
For items identified as Deals or Steals, the extension SHALL compute estimated net profit after fees:
`Net Flip Profit = Sold Median - eBay Final Value Fee (13.25% + $0.30) - Outbound Shipping - Purchase Cost`
The calculated profit and ROI percentage SHALL be displayed in the item card.

#### Scenario: Display flip margin
- **WHEN** an item with a $100 sold comp is priced at $60 BIN
- **THEN** net flip profit displays ~$23 after fees and shipping

### Requirement: Shop navigation and highlight
Clicking an item in the assistant's Deal list SHALL automatically scroll eBay Live's native shop drawer to that specific item and pulse a visible highlight outline around it for three seconds.

#### Scenario: Click to find in shop
- **WHEN** the user clicks "Find in Shop" on a Steal badge in the side panel
- **THEN** the eBay Live page scrolls the corresponding shop card into view
