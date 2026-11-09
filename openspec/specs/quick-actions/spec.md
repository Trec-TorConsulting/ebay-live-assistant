# Quick actions

## Purpose
Quick actions accelerate repetitive chat questions and bid amount preparations during fast-moving auctions. The extension injects pre-formatted drafts into native eBay Live input fields; it NEVER presses Enter or submits bids automatically.

## Requirements

### Requirement: Quick chat templates
The system SHALL offer customizable quick-chat question chips for common stream requests:
- Card condition inquiry: "Can we see the back and corners?"
- Certification inquiry: "Could you please read the cert number?"
- Numismatics inquiry: "What is the weight in grams / purity hallmark?"
- Electronics inquiry: "Is it fully unlocked and battery health %?"
- Shipping inquiry: "Do you combine shipping across wins?"
Clicking a chip SHALL focus eBay Live's chat input element and populate the text. It SHALL NOT trigger the send event.

#### Scenario: User clicks chat inquiry
- **WHEN** the user clicks the "Check Corners" chip
- **THEN** "Can we see the back and corners?" is placed in the chat input and the input is focused

### Requirement: Custom chat snippet manager
The user SHALL be able to define, edit, and reorder custom chat snippets in Settings. Snippets SHALL support dynamic placeholder tokens `{title}`, `{lot}`, and `{seller}`.

#### Scenario: Snippet with placeholder
- **WHEN** a user triggers a snippet configured as "Interested in {title}" on Lot 14
- **THEN** the active lot's title is resolved into the message

### Requirement: Quick bid calculation and insertion
The system SHALL display quick bid buttons above or adjacent to eBay's bid controls:
- **Next Increment**: Current bid + minimum legal increment.
- **+2 Increments**: Current bid + two minimum legal increments.
- **Fair Value 80%**: Exactly 80% of the active lot's appraised fair market value.
- **Melt Floor**: Exact scrap melt price for bullion/precious metal lots.
Clicking a quick bid button SHALL fill eBay Live's custom bid input field with the computed numerical value. It SHALL NOT simulate a click on the "Place Bid" button.

#### Scenario: Insert suggested max bid
- **WHEN** an item is appraised at $100 and the user clicks "80% Comp ($80)"
- **THEN** "80" is entered into eBay Live's custom bid field
