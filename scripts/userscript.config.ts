// Builds the mobile Safari / browser userscript: `npm run userscript`, then copy
// dist-userscript/ebay-auto-share.user.js into the Userscripts app folder.
import { defineConfig, type Plugin } from 'vite';
import pkg from '../package.json' with { type: 'json' };

const FILE = 'ebay-auto-share.user.js';

export const userscriptHeader = (version: string) => `// ==UserScript==
// @name         eBay Live Auto Share
// @namespace    ebay-live-assistant
// @version      ${version}
// @description  Automated share link repeats on eBay Live streams.
// @match        https://*.ebay.com/live/*
// @match        https://*.ebay.com/livestream/*
// @match        https://*.ebay.co.uk/live/*
// @match        https://*.ebay.ca/live/*
// @match        https://*.ebay.com.au/live/*
// @match        https://*.ebay.de/live/*
// @run-at       document-start
// @inject-into  page
// @noframes
// @grant        GM_setClipboard
// ==/UserScript==
//
// Setup instructions:
//   1. Install "Userscripts" from the App Store on iOS Safari (or Violentmonkey on Android).
//   2. Place ebay-auto-share.user.js into your user scripts folder.
//   3. Open any eBay Live show and tap "Start sharing" on the floating widget.
`;

const header = (version: string): Plugin => ({
  name: 'userscript-header',
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === 'chunk') chunk.code = `${userscriptHeader(version)}\n${chunk.code}`;
    }
  },
});

export default defineConfig({
  define: { __EL2_VERSION__: JSON.stringify(pkg.version) },
  plugins: [header(pkg.version)],
  publicDir: false,
  build: {
    outDir: 'dist-userscript',
    emptyOutDir: true,
    target: 'es2020',
    minify: false,
    lib: { entry: 'src/userscript/main.ts', formats: ['iife'], name: 'el2PhoneShare', fileName: () => FILE },
  },
});
