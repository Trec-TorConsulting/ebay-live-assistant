# Bid guard

## Purpose
Bid guard prevents accidental overbidding, fat-finger errors, and impulse purchases exceeding budget limits. It warns the user before a bid passes a ceiling or appraised fair market value, calculates landed cost with tax and shipping, and enforces a safety hold. It NEVER places bids or buys items autonomously.

## Requirements

### Requirement: Ceilings and budgets
The user SHALL be able to configure:
1. Per-lot bid ceiling (dollar amount or percentage of appraised market value).
2. Per-stream spending budget.
3. Daily, weekly, and monthly aggregate budgets.
When an attempted bid or current high bid exceeds any active ceiling or exhausts a budget, the guard SHALL display a high-visibility warning banner and change the status indicator to Red.

#### Scenario: Bid exceeds lot ceiling
- **WHEN** the user prepares a $90 bid on a lot with an $80 ceiling
- **THEN** the bid guard warns that the bid exceeds the ceiling by $10

#### Scenario: Stream budget reached
- **WHEN** cumulative won purchases plus the proposed bid exceed the stream budget
- **THEN** the bid guard flags that the stream budget is depleted

### Requirement: Landed cost calculation
The bid guard SHALL calculate the all-in landed cost of the proposed bid before submission:
`Landed Cost = Bid Amount + Shipping Fee + Estimated Sales Tax (user profile rate or default 7-10%) + Handling Fees`
The landed cost SHALL be displayed directly next to the bid input so the user sees true out-of-pocket exposure.

#### Scenario: Calculate landed cost with shipping
- **WHEN** a bid is $50, shipping is $6.50, and sales tax is 8% ($4.00)
- **THEN** landed cost displays as $60.50

### Requirement: eBay bid increment validation
The guard SHALL validate proposed custom bids against eBay's live auction bid increment table. If an entered bid falls between legal increments or represents an unintended jump bid (>3 standard increments above minimum), the guard SHALL display a notice specifying the minimum valid bid and the jump bid magnitude.

#### Scenario: Sub-increment bid entered
- **WHEN** the current bid is $25, requiring $1.00 increments, and the user enters $25.35
- **THEN** the guard alerts the user that eBay requires full increment steps

### Requirement: Click hold and confirmation
When a bid exceeds the appraised fair market value or lot ceiling, the guard SHALL intercept the first click on the on-page bid button, requiring a 1.5-second deliberate hold or a second confirmation click before allowing the browser event to proceed to eBay's native interface.

#### Scenario: Accidental click on over-ceiling bid
- **WHEN** the user clicks Set Max Bid on a lot priced above ceiling
- **THEN** the action is held, requiring an explicit confirmation click

### Requirement: Strict non-autonomous operation
The extension SHALL NOT autonomously dispatch bid network requests, trigger synthetic click events on bid buttons, or execute scheduled bidding. All bid actions require manual human initiation.

#### Scenario: Appraisal completes during auction
- **WHEN** an appraisal identifies an undervalued lot
- **THEN** the extension highlights the opportunity but places no automated bid
