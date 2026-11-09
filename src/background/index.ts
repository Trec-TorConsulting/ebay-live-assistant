// Service Worker for eBay Live Assistant
import type { LiveSessionState, AlertNotification } from '../shared/types.ts';

const activeSessions = new Map<number, LiveSessionState>();

// Handle action button click -> open Side Panel
chrome.sidePanel
  ?.setPanelBehavior?.({ openPanelOnActionClick: true })
  .catch((err) => console.warn('Side panel open behavior error:', err));

// Keyboard shortcuts
chrome.commands.onCommand.addListener(async (command) => {
  const [activeTab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  if (!activeTab?.id) return;

  switch (command) {
    case 'toggle-share':
      chrome.tabs.sendMessage(activeTab.id, { action: 'TOGGLE_SHARE' });
      break;
    case 'appraise':
      chrome.tabs.sendMessage(activeTab.id, { action: 'TRIGGER_APPRAISAL' });
      break;
    case 'toggle-assistant':
      chrome.tabs.sendMessage(activeTab.id, { action: 'TOGGLE_OVERLAY' });
      break;
    case 'table-scan':
      chrome.tabs.sendMessage(activeTab.id, { action: 'TRIGGER_TABLE_SCAN' });
      break;
  }
});

// Runtime messages
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  const tabId = sender.tab?.id;

  if (message.type === 'SESSION_UPDATE' && tabId) {
    activeSessions.set(tabId, message.payload);
    sendResponse({ ok: true });
    return true;
  }

  if (message.type === 'GET_ACTIVE_SESSION') {
    chrome.tabs.query({ active: true, lastFocusedWindow: true }).then(([tab]) => {
      const session = tab?.id ? activeSessions.get(tab.id) : null;
      sendResponse({ session });
    });
    return true;
  }

  if (message.type === 'SHOW_ALERT') {
    const alert: AlertNotification = message.payload;
    if (chrome.notifications) {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon-128.png',
        title: alert.title,
        message: alert.message,
        priority: alert.priority === 'high' ? 2 : 1,
      });
    }
    sendResponse({ ok: true });
    return true;
  }
});

// Tab removal cleanup
chrome.tabs.onRemoved.addListener((tabId) => {
  activeSessions.delete(tabId);
});
