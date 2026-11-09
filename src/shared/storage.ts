import type { UserSettings, PurchaseRecord, ShopProduct } from './types.ts';

const PREFIX = 'el2_';

export const DEFAULT_SETTINGS: UserSettings = {
  geminiApiKey: '',
  openAiApiKey: '',
  anthropicApiKey: '',
  openRouterApiKey: '',
  ollamaUrl: 'http://127.0.0.1:11434',
  ollamaModel: 'llama3.2',
  ollamaOnly: false,

  pcgsToken: '',
  greysheetKey: '',
  greysheetToken: '',
  psaToken: '',
  discogsToken: '',
  ebayClientId: '',

  defaultCeilingPercent: 80,
  defaultStreamBudget: 500,
  salesTaxPercent: 8.25,
  soundAlertsEnabled: true,
  autoShareIntervalSeconds: 8,
  autoShareJitterPercent: 25,
  autoShareMaxCount: 50,
  homeCurrency: 'USD',
};

export async function loadSettings(): Promise<UserSettings> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) {
    return { ...DEFAULT_SETTINGS };
  }
  const key = `${PREFIX}settings`;
  const data = await chrome.storage.local.get(key);
  return { ...DEFAULT_SETTINGS, ...(data[key] || {}) };
}

export async function saveSettings(settings: Partial<UserSettings>): Promise<void> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
  const current = await loadSettings();
  const updated = { ...current, ...settings };
  await chrome.storage.local.set({ [`${PREFIX}settings`]: updated });
}

export async function loadPurchases(): Promise<PurchaseRecord[]> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return [];
  const key = `${PREFIX}purchases`;
  const data = (await chrome.storage.local.get(key)) as Record<string, PurchaseRecord[] | undefined>;
  return data[key] ?? [];
}

export async function savePurchase(record: PurchaseRecord): Promise<void> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
  const current = await loadPurchases();
  current.unshift(record);
  await chrome.storage.local.set({ [`${PREFIX}purchases`]: current });
}

export async function loadWishlist(): Promise<string[]> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return [];
  const key = `${PREFIX}wishlist`;
  const data = (await chrome.storage.local.get(key)) as Record<string, string[] | undefined>;
  return data[key] ?? [];
}

export async function saveWishlist(items: string[]): Promise<void> {
  if (typeof chrome === 'undefined' || !chrome.storage?.local) return;
  await chrome.storage.local.set({ [`${PREFIX}wishlist`]: items });
}
