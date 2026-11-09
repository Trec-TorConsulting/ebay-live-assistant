# Phone userscript

## Purpose
The mobile userscript (`dist-userscript/ebay-auto-share.user.js`) provides automated share loop execution for users watching eBay Live on iOS (via Safari Userscripts extension) or Android (via Violentmonkey / Kiwi).

## Requirements

### Requirement: Userscript metadata and targeting
The userscript SHALL define standard user script metadata headers:
- `@name`: eBay Live Auto-Share
- `@match`: `https://*.ebay.com/live/*`, `https://*.ebay.com/livestream/*`, and international eBay Live variants.
- `@run-at`: `document-idle`
- `@grant`: `GM_setClipboard`

#### Scenario: Script matches mobile page
- **WHEN** user loads an eBay Live stream in mobile Safari
- **THEN** the userscript initializes and attaches its controls

### Requirement: Mobile touch interface
The userscript SHALL render a compact, draggable floating pill widget with:
- "Start Sharing" / "Stop Sharing" toggle button.
- Share interval selector (5s, 8s, 15s).
- Counter displaying confirmed share cycles.

#### Scenario: User toggles sharing on mobile
- **WHEN** user taps "Start Sharing" on the mobile pill
- **THEN** the share loop commences and the pill updates to "Sharing Active"

### Requirement: Safari mobile constraints
The userscript documentation SHALL instruct users to keep Safari active and display on-screen, noting that iOS pauses JavaScript execution when Safari is backgrounded or the screen locks.

#### Scenario: App backgrounded on iOS
- **WHEN** user switches away from Safari
- **THEN** sharing naturally pauses until Safari is restored to foreground
