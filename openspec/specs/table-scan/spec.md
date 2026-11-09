# Table scan

## Purpose
Table scan captures a high-resolution frame from the live video player to scan display mats, showcase cases, and card slabs. It performs optical character recognition (OCR) and visual recognition to identify high-value items visible on the table before they are officially pinned or auctioned.

## Requirements

### Requirement: Frame capture from live stream
The system SHALL capture an image frame directly from the HTML5 `<video>` player element on the active eBay Live stream upon user request or keyboard shortcut `Alt+Shift+T`. The capture SHALL be processed locally in memory without uploading full video streams.

#### Scenario: User initiates table scan
- **WHEN** the user presses `Alt+Shift+T`
- **THEN** the video frame is captured and passed to the OCR recognition pipeline

### Requirement: Slab and label recognition
The recognition engine SHALL identify:
1. Graded card slab headers (PSA red borders, BGS gold/silver labels, CGC blue/black labels, SGC tuxedos) including player name, year, set, and grade (e.g., PSA 10, CGC 9.5).
2. Coin holders (PCGS blue/gold gaskets, NGC white prongs) including denomination, date, and grade.
3. Raw card titles and prominent set icons.

#### Scenario: Graded slab recognized
- **WHEN** a PSA 10 2023 Victor Wembanyama Prizm slab is on the mat
- **THEN** the slab label text is extracted and parsed into card metadata

### Requirement: Top table leaderboard
Detected items SHALL be queried against the reference comp engine and ranked in a "Table Hits" drawer sorted by fair market value. The user SHALL be able to click any scanned item to add it directly to their wishlist or pre-set a bid guard ceiling.

#### Scenario: View scanned table items
- **WHEN** scan completes with six recognized items
- **THEN** the items are listed in descending order of market value with estimated comps
