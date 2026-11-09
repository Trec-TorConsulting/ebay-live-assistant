# Purchases

## Purpose
Purchases records all lots won and buy-it-now items ordered by the user during live streams. It tallies out-of-pocket costs, compares against appraised values to track instant equity, and enables export to inventory spreadsheets.

## Requirements

### Requirement: Purchase detection
When eBay Live confirms an auction win or successful checkout for the active user session, the system SHALL log an entry into the purchase ledger. The entry SHALL record item title, eBay item ID, order timestamp, winning bid/price, shipping cost, calculated sales tax, total landed cost, and the latest appraisal market value.

#### Scenario: User wins an auction
- **WHEN** eBay Live confirms the user as the winning bidder
- **THEN** a new purchase record is logged with item attributes and pricing breakdown

### Requirement: Instant equity and margin calculation
For every logged purchase, the ledger SHALL compute instant equity:
`Instant Equity = Appraised Fair Market Value - Total Landed Cost`
If appraised value exceeds landed cost, equity SHALL display in green (+); if below, it SHALL display in neutral gray or amber (-).

#### Scenario: Purchase below comp value
- **WHEN** an item appraised at $120 is won for $75 landed ($65 bid + $5 ship + $5 tax)
- **THEN** the purchase displays +$45 (+60%) instant equity

### Requirement: Session and historical ledger
The Purchases view SHALL display:
1. Current stream purchases with running total expenditure and cumulative equity.
2. Historical purchase history across all monitored eBay Live streams.
3. Summary metrics: Total Spent, Total Market Value, Net Unrealized Equity, and Win Count.

#### Scenario: Stream summary
- **WHEN** the stream concludes with three won lots
- **THEN** the user can review total stream spend and cumulative equity in one view

### Requirement: Data export
The ledger SHALL provide one-click export to:
- CSV formatted for inventory tracking software.
- JSON structure for programmatic integration.
- Clipboard copy formatted as tab-separated values ready for pasting into Google Sheets or Microsoft Excel.

#### Scenario: Export purchases to CSV
- **WHEN** the user clicks "Export CSV"
- **THEN** a browser download is initiated with the formatted `.csv` file
