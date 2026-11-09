// Standalone Userscript entry point for eBay Live Auto Share (iOS / Android)
declare const GM_setClipboard: (text: string) => void;

(function () {
  console.log('[eBay Live Auto-Share Userscript] Mounted.');

  let sharing = false;
  let timer: ReturnType<typeof setInterval> | null = null;
  let sharesCount = 0;

  // Floating pill UI for mobile Safari / browser
  const container = document.createElement('div');
  container.id = 'el2-userscript-pill';
  container.style.cssText = `
    position: fixed;
    top: 16px;
    right: 16px;
    z-index: 9999999;
    background: #14171c;
    color: #fff;
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-family: -apple-system, sans-serif;
    box-shadow: 0 4px 12px rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    gap: 8px;
    border: 1px solid #343a40;
  `;

  function render() {
    container.innerHTML = `
      <span style="width: 8px; height: 8px; border-radius: 50%; background: ${sharing ? '#2ecc71' : '#e53238'};"></span>
      <span>${sharing ? `Shares: ${sharesCount}` : 'Auto-Share'}</span>
      <button id="el2-pill-btn" style="
        background: ${sharing ? '#e53238' : '#0064d2'};
        color: #fff;
        border: none;
        border-radius: 12px;
        padding: 4px 8px;
        font-size: 11px;
        font-weight: bold;
      ">${sharing ? 'Stop' : 'Start'}</button>
    `;

    container.querySelector('#el2-pill-btn')?.addEventListener('click', () => {
      sharing = !sharing;
      if (sharing) {
        timer = setInterval(() => {
          const url = window.location.href;
          if (typeof GM_setClipboard === 'function') {
            GM_setClipboard(url);
          } else {
            navigator.clipboard?.writeText(url);
          }
          sharesCount++;
          render();
        }, 8000);
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
      render();
    });
  }

  document.body.appendChild(container);
  render();
})();
