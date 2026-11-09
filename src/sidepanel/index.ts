import { loadSettings, saveSettings } from '../shared/storage.ts';

// Tab switching
const tabs = document.querySelectorAll<HTMLButtonElement>('#tabs button');
const panels = document.querySelectorAll<HTMLDivElement>('.panel');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));

    tab.classList.add('active');
    const target = tab.dataset.tab;
    if (target) {
      document.getElementById(target)?.classList.add('active');
    }
  });
});

// Settings load and save
async function initSettings() {
  const settings = await loadSettings();
  const geminiInput = document.getElementById('cfg-gemini-key') as HTMLInputElement | null;
  const psaInput = document.getElementById('cfg-psa-token') as HTMLInputElement | null;
  const pcgsInput = document.getElementById('cfg-pcgs-token') as HTMLInputElement | null;
  const ollamaInput = document.getElementById('cfg-ollama-url') as HTMLInputElement | null;

  if (geminiInput) geminiInput.value = settings.geminiApiKey;
  if (psaInput) psaInput.value = settings.psaToken;
  if (pcgsInput) pcgsInput.value = settings.pcgsToken;
  if (ollamaInput) ollamaInput.value = settings.ollamaUrl;

  document.getElementById('btn-save-settings')?.addEventListener('click', async () => {
    await saveSettings({
      geminiApiKey: geminiInput?.value || '',
      psaToken: psaInput?.value || '',
      pcgsToken: pcgsInput?.value || '',
      ollamaUrl: ollamaInput?.value || 'http://127.0.0.1:11434',
    });
    alert('Settings saved securely to local storage.');
  });
}

// Appraise button
document.getElementById('btn-appraise')?.addEventListener('click', () => {
  chrome.tabs.query({ active: true, lastFocusedWindow: true }, (tabs) => {
    const tabId = tabs[0]?.id;
    if (tabId) {
      chrome.tabs.sendMessage(tabId, { action: 'TRIGGER_APPRAISAL' });
    }
  });
});

initSettings();
