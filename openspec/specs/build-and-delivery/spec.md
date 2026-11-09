# Build and delivery

## Purpose
Build and delivery defines the compilation, testing, packaging, and distribution pipeline for the Chrome extension and mobile userscript.

## Requirements

### Requirement: Toolchain and runtime
The codebase SHALL target Node.js 22 or newer, using TypeScript, Vite, and `@crxjs/vite-plugin`. The manifest definition SHALL reside in `manifest.config.ts`, drawing its version dynamically from `package.json`.

#### Scenario: Build execution
- **WHEN** `npm run build` is executed
- **THEN** TypeScript compiles with zero errors and outputs the extension bundle to `dist/`

### Requirement: Distribution artifacts
The build process SHALL generate two release directories:
1. `dist/`: Complete Manifest V3 unpacked Chrome extension containing side panel, content scripts, background service worker, and web-accessible resources.
2. `dist-userscript/`: Single standalone userscript file (`ebay-auto-share.user.js`) for mobile browser execution.

#### Scenario: Verify release artifacts
- **WHEN** build finishes successfully
- **THEN** `dist/manifest.json` and `dist-userscript/ebay-auto-share.user.js` exist and are populated

### Requirement: Automated test suite
The test suite SHALL use Vitest with `happy-dom`. Tests SHALL cover:
- Valuation and comp ranking calculations.
- Bid guard ceiling, increment validation, and landed cost math.
- Piece count and break-even resale formulas.
- Scrap melt floor calculations.
- Selector fallback heuristics.
All unit tests SHALL pass before artifacts are committed.

#### Scenario: Run unit tests
- **WHEN** `npm test` is executed
- **THEN** all test suites execute and pass with zero failures

### Requirement: Security and hygiene
Build artifacts and Git commits SHALL NEVER include `.env` files, API keys, personal tokens, or Chrome user profile folders.

#### Scenario: Pre-commit hygiene check
- **WHEN** git status is inspected
- **THEN** no credential files or test profile directories are tracked
