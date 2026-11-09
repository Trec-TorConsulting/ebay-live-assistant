# Settings and overrides

## Purpose
Settings and overrides manages user preferences, API keys, and dynamic selector mappings. When eBay updates page markup, selector overrides allow pointing elements to new CSS selectors without requiring a full extension recompile.

## Requirements

### Requirement: Local credential management
All API keys and provider tokens SHALL be saved exclusively in `chrome.storage.local` with keys prefixed by `el2_`:
- `el2_gemini_api_key`
- `el2_openai_api_key`
- `el2_anthropic_api_key`
- `el2_openrouter_api_key`
- `el2_ollama_url` and `el2_ollama_model`
- `el2_pcgs_token`
- `el2_greysheet_key` and `el2_greysheet_token`
- `el2_psa_token`
- `el2_discogs_token`
- `el2_ebay_app_id`
Credentials SHALL NEVER be transmitted to external servers except their respective official endpoints, and SHALL NOT be saved to `chrome.storage.sync`.

#### Scenario: Key stored securely
- **WHEN** user inputs a Gemini API key
- **THEN** it is saved to `chrome.storage.local` under `el2_gemini_api_key`

### Requirement: Dynamic selector overrides
The extension SHALL maintain a default selector dictionary for all eBay Live DOM elements. Users SHALL be able to override any selector in Settings. Overrides SHALL take immediate effect without extension reload.

#### Scenario: User updates bid button selector
- **WHEN** user updates `bidButton` to `button[data-testid='custom-bid-btn']`
- **THEN** content scripts immediately adopt the new selector for bid interactions

### Requirement: Remote overrides synchronization
The system SHALL support subscribing to a remote selector overrides JSON URL (such as a GitHub raw URL). The extension SHALL validate CORS headers, parse valid JSON, verify schema conformance, and apply updated selectors dynamically.

#### Scenario: Remote patch fetched
- **WHEN** user clicks "Fetch Remote Overrides"
- **THEN** updated selector mappings are downloaded and merged with local overrides
