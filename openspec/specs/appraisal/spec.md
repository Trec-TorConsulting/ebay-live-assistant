# Appraisal

## Purpose
Appraisal reads the eBay Live listing title, attributes, and on-screen item, then pairs it with verified reference prices. A figure without a verified sale behind it is an estimate. The extension does not invent certification numbers, guess jewelry weights, or place bids.

## Requirements

### Requirement: Model order
Unless Ollama-only is enabled, the Chrome on-device model (`ai.languageModel`) SHALL be queried immediately. An answer from it within about two seconds SHALL be accepted as the identification baseline without invoking cloud providers. If the on-device model is unavailable, fails, or does not complete within about two seconds, saved cloud providers SHALL execute in priority order (Gemini preferred), and the first valid response SHALL win. A backup cloud provider or local Ollama instance SHALL trigger if the preferred provider fails or exceeds five seconds. Ollama-only mode SHALL bypass on-device and cloud models.

#### Scenario: On-device responds quickly
- **WHEN** the on-device model responds within about two seconds
- **THEN** no cloud provider is called for item identification

#### Scenario: On-device model unavailable
- **WHEN** Chrome on-device AI is unsupported on the system
- **THEN** the preferred cloud provider (Gemini) executes immediately

#### Scenario: Cloud failover
- **WHEN** the primary cloud provider returns a rate-limit or 5xx error
- **THEN** the configured secondary provider or Ollama is called automatically

### Requirement: Anti-hallucination and cert numbers
The extension SHALL NOT invent a certification number (such as PSA, BGS, CGC, SGC, PCGS, or NGC). A certification number SHALL be utilized only when explicitly present in the listing text or extracted via reliable image OCR. Prompts SHALL strictly forbid generating hypothetical cert IDs, guessing mintage, or inventing bullion weight.

#### Scenario: Cert number absent
- **WHEN** the listing does not show or state a slab cert number
- **THEN** the cert field remains empty and no cert verification query is made

### Requirement: Market value hierarchy
Per item or lot piece, fair market value SHALL follow this precedence:
1. Certified numismatic or card price guide verified medians (PCGS Coinfacts, Greysheet CDN, PSA APR, or TCGplayer Market).
2. eBay verified completed sold listings median (minimum of two matching sales within 90 days).
3. The midpoint of a bounded AI comp estimate.
4. Intrinsic precious metal scrap melt value.
Estimated figures SHALL be clearly badged as "Estimate". Suggested max bid SHALL be calculated from the user's configured percentage (e.g., 80%) of market value, but SHALL NEVER fall below intrinsic metal melt value. Low confidence identifications SHALL NOT display a suggested max bid headline.

#### Scenario: Verified eBay sold comps exist
- **WHEN** three matching sales exist on eBay with a median of $120
- **THEN** fair market value displays $120 based on eBay sold comps

#### Scenario: Valuation below melt floor
- **WHEN** an AI comp estimate produces $40 on a silver bar with $55 melt value
- **THEN** fair market value uses $55 melt as the binding floor
