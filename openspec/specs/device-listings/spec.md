# Device listings

## Purpose
Device listings verifies consumer electronics, smartphones, tablets, and laptops sold during live streams. It validates seller-claimed condition against eBay Refurbished standards, checks lock and IMEI status, and matches comps to exact hardware specifications.

## Requirements

### Requirement: Specifications and model parsing
The system SHALL parse:
- Manufacturer and exact model number (e.g., iPhone 15 Pro Max 256GB, MacBook Pro M3 16GB/512GB).
- Storage capacity, RAM, and colorway.
- Carrier status: Unlocked, AT&T, Verizon, T-Mobile, or Financed/Locked.
- Battery health percentage when disclosed in title or notes.

#### Scenario: Smartphone specifications parsed
- **WHEN** a phone is listed as "iPhone 14 Pro 128GB Unlocked 88% Batt"
- **THEN** model, capacity, unlocked status, and battery health are extracted

### Requirement: eBay refurbished condition grading
The system SHALL compare seller condition claims against eBay's official refurbishment tiers:
- **Certified Refurbished**: Pristine, like-new, official manufacturer or authorized warranty.
- **Excellent**: Minimal cosmetic wear, fully functional.
- **Very Good**: Light scratches, functional.
- **Good**: Moderate signs of use, fully functional.
Non-refurbished used devices SHALL be badged as standard "Used" regardless of seller cosmetic praise words.

#### Scenario: Seller claims mint on used phone
- **WHEN** a seller writes "Flawless mint condition" on a used non-certified listing
- **THEN** the badge remains "Used (Seller Claim: Mint)" without assigning certified status

### Requirement: Lock and activation checklist
The appraisal panel SHALL display a safety checklist for electronics:
1. iCloud / Google Account Lock: Unlocked?
2. MDM / Corporate Profile: Removed?
3. IMEI / Blacklist: Clean?
4. Battery Health: >= 80%?

#### Scenario: Checklist warning displayed
- **WHEN** an electronics auction begins
- **THEN** the verification checklist displays prompt chips for the user
