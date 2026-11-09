# Extension shell

## Purpose
The Chrome extension named eBay Live Assistant loads on eBay Live streams, opens a side panel, and keeps credentials on this browser profile. It does not ship an independent popup or store eBay account passwords.

## Requirements

### Requirement: Manifest identity
The extension SHALL be Manifest V3, named eBay Live Assistant (with short name eBay Assistant), with its version taken from package.json. The toolbar action SHALL have no popup and SHALL open the side panel when the user clicks the toolbar icon.

#### Scenario: Toolbar click
- **WHEN** the user clicks the toolbar icon and Chrome accepted open-on-action-click
- **THEN** the side panel opens

### Requirement: Permissions and hosts
The extension SHALL request storage, alarms, sidePanel, notifications, activeTab, and scripting. It SHALL be allowed to interact with eBay (`*://*.ebay.com/*`, `*://*.ebay.co.uk/*`, `*://*.ebay.ca/*`, `*://*.ebay.com.au/*`, `*://*.ebay.de/*`), Google Gemini API, gold-api.com, PCGS, PSA, TCGplayer, Scryfall, Pokémon TCG, YGOPRODeck, and Discogs, plus loopback HTTP for a local Ollama server. Saving an API key for OpenAI, Anthropic, or OpenRouter SHALL require an optional host permission for that provider. Any other Ollama origin SHALL require an optional host permission granted from Settings.

#### Scenario: Loopback Ollama
- **WHEN** the user saves an Ollama URL on localhost or 127.0.0.1
- **THEN** no extra host permission is requested

#### Scenario: Remote Ollama denied
- **WHEN** the user saves a non-loopback Ollama URL and denies the permission prompt
- **THEN** the settings are not saved

#### Scenario: Backup provider denied
- **WHEN** the user saves an OpenAI, Anthropic, or OpenRouter key and denies the permission prompt
- **THEN** the settings are not saved

### Requirement: Shortcuts
The extension SHALL suggest Alt+Shift+A to show or hide the on-page assistant drawer, Alt+Shift+S to start or stop Auto Share, Alt+Shift+T to scan table or display mat items, and Alt+Shift+V to appraise the active item on screen. Share and appraise SHALL operate against the active eBay Live tab of the last focused window.

#### Scenario: Appraise with no tab
- **WHEN** Alt+Shift+V runs and there is no active eBay Live tab
- **THEN** the command returns without triggering an appraisal

### Requirement: Content scripts
On `https://*.ebay.com/live/*`, `https://*.ebay.com/livestream/*`, and regional eBay Live domains, the extension SHALL install a main-world page hook at document start and an isolated content script at document idle. The isolated script SHALL do nothing inside an iframe. On install or update it SHALL re-inject the isolated script into open eBay Live tabs that do not answer a ping, and SHALL NOT re-inject the main-world hook that way.

#### Scenario: Iframe loading
- **WHEN** the isolated content script loads in a frame that is not the top window
- **THEN** it returns immediately without starting features

### Requirement: On-page assistant
The on-page assistant drawer SHALL mount only while the top page path is an active eBay Live stream (`/live/*` or `/livestream/*`), and SHALL unmount and stop local share after the path leaves that stream. It SHALL be hidden when overlay preferences specify, except while an urgent notice or bid guard warning is showing. A user-requested appraisal SHALL reveal the drawer. An automatic appraisal SHALL leave it in its current visibility state.

#### Scenario: Leave the stream
- **WHEN** the page navigates off the live stream path
- **THEN** the on-page assistant is unmounted within about one second

### Requirement: Local credentials
Gemini, OpenAI, Anthropic, OpenRouter, PCGS, Greysheet, PSA, Discogs, and Ollama settings, plus user preference toggles, SHALL be stored in chrome.storage.local under the `el2_` prefix. The extension SHALL NOT write credentials to chrome.storage.sync.

#### Scenario: Fresh profile
- **WHEN** no appraisal settings are stored
- **THEN** every credential string is empty and Ollama-only is off
