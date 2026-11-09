# Listing currency

## Purpose
Listing currency handles multi-currency eBay Live streams across international portals (USD, CAD, GBP, EUR, AUD). It converts foreign auction prices into the user's primary currency without unexpected discrepancies.

## Requirements

### Requirement: Currency symbol and code detection
The system SHALL identify the stream's operating currency from the page domain (`.com`, `.co.uk`, `.ca`, `.com.au`, `.de`) and listing price symbols (`$`, `C$`, `£`, `€`, `A$`).

#### Scenario: Canadian eBay Live stream
- **WHEN** user loads a stream on `ebay.ca/live`
- **THEN** prices are identified as CAD (C$)

### Requirement: Conversion to home currency
The extension SHALL allow the user to designate a home base currency (defaulting to USD). When viewing an international stream, the system SHALL convert bids, appraisals, and ceilings into the home currency:
1. Preferring eBay's native inline approximate conversion (`approx. US $…`) displayed on page.
2. Falling back to cached daily central bank reference exchange rates.

#### Scenario: British pound auction with USD home profile
- **WHEN** current bid is £40 and conversion is £1 = $1.30
- **THEN** the bid displays as "£40.00 (~$52.00 USD)"

### Requirement: Bid input foreign currency protection
When the user enters a custom bid on a foreign currency stream, the bid guard SHALL display both the native currency value that will be submitted to eBay and the exact home currency debit amount before the user places the bid.

#### Scenario: Warning on foreign currency bid
- **WHEN** user enters a bid of 100 on an Australian dollar stream
- **THEN** the confirmation confirms "100 AUD (~$65 USD)"
