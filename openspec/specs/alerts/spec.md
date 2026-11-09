# Alerts

## Purpose
Alerts provide real-time audio and visual notifications for critical auction events, including outbid notices, countdown thresholds, wishlist matches, chat keywords, and high-value catalog deals.

## Requirements

### Requirement: Outbid notification
When the user is the leading bidder and a higher bid is accepted by eBay Live, the system SHALL immediately play an outbid audio chime and display a visual banner. If the browser tab is backgrounded, a Chrome desktop notification SHALL be dispatched.

#### Scenario: User is outbid
- **WHEN** the active lot leader transitions away from the user's handle
- **THEN** an outbid chime sounds and an outbid alert is displayed

### Requirement: Closing countdown warning
When an active auction lot reaches five seconds or fewer remaining on the timer, the system SHALL emit an urgent countdown audio tick and pulse a yellow warning indicator on the bid guard.

#### Scenario: Timer reaches five seconds
- **WHEN** auction clock drops to 00:05
- **THEN** countdown warning chime sounds and timer pulses yellow

### Requirement: Wishlist item match
When an active auction lot, pinned item, or catalog addition matches a keyword in the user's saved wishlist, the system SHALL emit a priority chime and display a green "Wishlist Match" alert card.

#### Scenario: Monitored card pinned
- **WHEN** the host pins a card containing "Luka Doncic RC" matching the user's wishlist
- **THEN** a wishlist match notification triggers immediately

### Requirement: Chat keywords and mentions
The system SHALL monitor stream chat messages for direct @mentions of the user's handle or user-defined trigger words (e.g., "giveaway", "slab", "chase", "break"). Matching messages SHALL appear in the alert history drawer.

#### Scenario: Host mentions user
- **WHEN** the host posts or pins a message containing "@username"
- **THEN** an alert card highlights the message with the timestamp

### Requirement: Notification preferences
The user SHALL be able to toggle audio chimes independently from desktop visual notifications, and adjust master chime volume. Alerts SHALL respect browser Do Not Disturb modes.

#### Scenario: Sound muted in settings
- **WHEN** audio alerts are toggled off in settings
- **THEN** visual notifications appear silently
