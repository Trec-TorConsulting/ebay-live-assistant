// Main-world hook injected at document_start to observe eBay Live state
(function () {
  const HOOK_TAG = 'EBAY_LIVE_ASSISTANT_HOOK';

  if ((window as unknown as Record<string, boolean>).__el2_hook_installed__) return;
  (window as unknown as Record<string, boolean>).__el2_hook_installed__ = true;

  // Intercept WebSocket creation to observe live commerce packets
  const NativeWebSocket = window.WebSocket;
  window.WebSocket = function (...args: ConstructorParameters<typeof WebSocket>) {
    const ws = new NativeWebSocket(...args);

    ws.addEventListener('message', (event) => {
      try {
        if (typeof event.data === 'string' && event.data.includes('commerce') || event.data.includes('auction')) {
          window.postMessage(
            {
              source: HOOK_TAG,
              type: 'COMMERCE_EVENT',
              payload: event.data,
            },
            '*',
          );
        }
      } catch {
        // Safe silence
      }
    });

    return ws;
  } as unknown as typeof WebSocket;
  Object.assign(window.WebSocket, NativeWebSocket);

  console.log('[eBay Live Assistant] Main-world hook initialized.');
})();
