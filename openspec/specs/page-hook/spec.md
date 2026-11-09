# Page hook

## Purpose
The page hook is a main-world script injected into eBay Live stream pages at document start. It observes window-level application state, GraphQL responses, and real-time WebSocket commerce updates, relaying structured telemetry to the isolated content script.

## Requirements

### Requirement: Main-world execution
The extension SHALL register `page-hook.ts` in Manifest V3 with `world: "MAIN"` and `run_at: "document_start"` targeting eBay Live URLs. It SHALL initialize before eBay's client application bundles execute.

#### Scenario: Script injection timing
- **WHEN** an eBay Live stream page begins loading
- **THEN** the main-world page hook initializes prior to application mount

### Requirement: Commerce event and state observation
The page hook SHALL monitor:
1. Live auction WebSocket frames (bid placements, leader updates, soft-close timer adjustments, lot start/end transitions).
2. Apollo GraphQL responses or Redux store state containing live stream metadata, store catalog, and seller details.
It SHALL NOT alter or block network requests or modify native application state.

#### Scenario: WebSocket bid event received
- **WHEN** eBay's live socket receives an incoming bid update
- **THEN** the page hook captures the payload and posts a structured `EBAY_LIVE_BID_UPDATE` event

### Requirement: Isolated message bridge
The page hook SHALL transmit parsed telemetry to the isolated content script via `window.postMessage` using a private namespace identifier and cryptographically random session nonce to prevent spoofing from untrusted scripts.

#### Scenario: Telemetry bridge
- **WHEN** a state change occurs in the main world
- **THEN** the message is dispatched to the content script and validated against the session nonce
