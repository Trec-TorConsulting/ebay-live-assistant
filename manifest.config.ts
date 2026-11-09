import { defineManifest } from '@crxjs/vite-plugin';
import pkg from './package.json' with { type: 'json' };

export default defineManifest({
  manifest_version: 3,
  name: 'eBay Live Assistant',
  version: pkg.version,
  description:
    'Live stream stats, collectible appraisal, max-bid guard, store deal scanner, purchase tracking, and alerts for eBay Live.',
  icons: { 16: 'icons/icon-16.png', 48: 'icons/icon-48.png', 128: 'icons/icon-128.png' },
  permissions: ['storage', 'alarms', 'sidePanel', 'notifications', 'activeTab', 'scripting'],
  host_permissions: [
    'https://*.ebay.com/*',
    'https://*.ebay.co.uk/*',
    'https://*.ebay.ca/*',
    'https://*.ebay.com.au/*',
    'https://*.ebay.de/*',
    'https://generativelanguage.googleapis.com/*',
    'https://api.gold-api.com/*',
    'https://api.pcgs.com/*',
    'https://api.psacard.com/*',
    'https://api.scryfall.com/*',
    'https://api.pokemontcg.io/*',
    'https://db.ygoprodeck.com/*',
    'https://api.discogs.com/*',
    'https://*.greysheet.com/*',
    'https://*.numismedia.com/*',
    'http://127.0.0.1:*/*',
    'http://localhost:*/*',
  ],
  optional_host_permissions: [
    'https://api.openai.com/*',
    'https://api.anthropic.com/*',
    'https://openrouter.ai/*',
  ],
  background: {
    service_worker: 'src/background/index.ts',
    type: 'module',
  },
  action: {
    default_title: 'Open eBay Live Assistant',
    default_icon: { 16: 'icons/icon-16.png', 48: 'icons/icon-48.png', 128: 'icons/icon-128.png' },
  },
  side_panel: {
    default_path: 'src/sidepanel/index.html',
  },
  commands: {
    'toggle-share': {
      suggested_key: { default: 'Alt+Shift+S' },
      description: 'Start or stop Auto Share on this show',
    },
    appraise: {
      suggested_key: { default: 'Alt+Shift+V' },
      description: 'Appraise the item on screen',
    },
    'toggle-assistant': {
      suggested_key: { default: 'Alt+Shift+A' },
      description: 'Show or hide the assistant panel on the page',
    },
    'table-scan': {
      suggested_key: { default: 'Alt+Shift+T' },
      description: 'Scan table for top valuable items',
    },
  },
  content_scripts: [
    {
      matches: [
        'https://*.ebay.com/live/*',
        'https://*.ebay.com/livestream/*',
        'https://*.ebay.co.uk/live/*',
        'https://*.ebay.ca/live/*',
        'https://*.ebay.com.au/live/*',
        'https://*.ebay.de/live/*',
      ],
      js: ['src/page/hook.iife.ts'],
      run_at: 'document_start',
      world: 'MAIN',
    },
    {
      matches: [
        'https://*.ebay.com/live/*',
        'https://*.ebay.com/livestream/*',
        'https://*.ebay.co.uk/live/*',
        'https://*.ebay.ca/live/*',
        'https://*.ebay.com.au/live/*',
        'https://*.ebay.de/live/*',
      ],
      js: ['src/content/index.ts'],
      run_at: 'document_idle',
    },
  ],
});
