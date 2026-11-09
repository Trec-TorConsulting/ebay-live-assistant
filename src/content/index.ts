// Isolated Content Script for eBay Live Assistant
import type { LiveSessionState, LotInfo } from '../shared/types.ts';

if (window.top !== window.self) {
  // Never run in an iframe
  throw new Error('[eBay Live Assistant] Exiting frame.');
}

console.log('[eBay Live Assistant] Content script active on eBay Live.');

let overlayVisible = false;
let autoSharing = false;
let shareIntervalTimer: ReturnType<typeof setInterval> | null = null;

// Create On-Page Assistant Container
const root = document.createElement('div');
root.id = 'el2-assistant-root';
root.style.cssText = `
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 999999;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
`;
document.body.appendChild(root);

function renderOverlay(session: LiveSessionState | null) {
  if (!overlayVisible) {
    root.innerHTML = `
      <button id="el2-toggle-btn" style="
        background: #0064D2;
        color: #fff;
        border: none;
        border-radius: 24px;
        padding: 10px 18px;
        font-weight: 600;
        box-shadow: 0 4px 12px rgba(0,0,0,0.25);
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 8px;
      ">
        <span style="width: 8px; height: 8px; border-radius: 50%; background: #E53238;"></span>
        eBay Assistant
      </button>
    `;
    root.querySelector('#el2-toggle-btn')?.addEventListener('click', () => {
      overlayVisible = true;
      renderOverlay(session);
    });
    return;
  }

  const lot = session?.activeLot;
  root.innerHTML = `
    <div style="
      background: #1e2229;
      color: #f1f3f5;
      width: 320px;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.4);
      padding: 16px;
      border: 1px solid #343a40;
    ">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
        <span style="font-weight: bold; color: #3880ff; font-size: 14px;">eBay Live Assistant</span>
        <button id="el2-close-btn" style="background: none; border: none; color: #adb5bd; cursor: pointer; font-size: 16px;">✕</button>
      </div>

      <div style="font-size: 12px; margin-bottom: 8px;">
        <strong>Active Lot:</strong> ${lot ? lot.title : 'Waiting for next auction…'}
      </div>

      ${lot ? `
        <div style="display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 8px;">
          <span>Current: <strong style="color: #2ecc71;">$${lot.currentBid.toFixed(2)}</strong></span>
          <span>Next: <strong>$${lot.nextBid.toFixed(2)}</strong></span>
        </div>
      ` : ''}

      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px;">
        <button id="el2-appraise-btn" style="background: #0064d2; color: #fff; border: none; padding: 6px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;">
          Appraise (Alt+V)
        </button>
        <button id="el2-share-btn" style="background: ${autoSharing ? '#e53238' : '#343a40'}; color: #fff; border: none; padding: 6px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;">
          ${autoSharing ? 'Stop Share' : 'Auto Share'}
        </button>
      </div>
    </div>
  `;

  root.querySelector('#el2-close-btn')?.addEventListener('click', () => {
    overlayVisible = false;
    renderOverlay(session);
  });
  root.querySelector('#el2-appraise-btn')?.addEventListener('click', () => {
    triggerAppraisal();
  });
  root.querySelector('#el2-share-btn')?.addEventListener('click', () => {
    toggleShare();
  });
}

function triggerAppraisal() {
  console.log('[eBay Live Assistant] Appraising active lot...');
}

function toggleShare() {
  autoSharing = !autoSharing;
  if (autoSharing) {
    shareIntervalTimer = setInterval(() => {
      // Execute share action: copy stream URL to clipboard
      navigator.clipboard?.writeText(window.location.href);
      console.log('[eBay Live Assistant] Stream link copied.');
    }, 8000);
  } else if (shareIntervalTimer) {
    clearInterval(shareIntervalTimer);
    shareIntervalTimer = null;
  }
  renderOverlay(null);
}

// Keyboard / background message listeners
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === 'TOGGLE_OVERLAY') {
    overlayVisible = !overlayVisible;
    renderOverlay(null);
  } else if (message.action === 'TOGGLE_SHARE') {
    toggleShare();
  } else if (message.action === 'TRIGGER_APPRAISAL') {
    triggerAppraisal();
  }
});

// Initial render
renderOverlay(null);
