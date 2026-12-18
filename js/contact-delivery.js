(() => {
  const supportedProviders = new Set(['email', 'whatsapp']);

  function resolveConfig() {
    const delivery = window.NEYVA_CONTACT_CONFIG?.delivery;
    if (!delivery || delivery.enabled !== true || !supportedProviders.has(delivery.provider)) return null;
    if (typeof delivery.endpoint !== 'string' || !delivery.endpoint.startsWith('/')) return null;
    try {
      const endpoint = new URL(delivery.endpoint, window.location.origin);
      if (endpoint.origin !== window.location.origin) return null;
      return { provider: delivery.provider, endpoint: `${endpoint.pathname}${endpoint.search}` };
    } catch (_) {
      return null;
    }
  }

  async function send(message) {
    const config = resolveConfig();
    if (!config) return { state: 'disabled' };

    try {
      const response = await fetch(config.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: config.provider, message })
      });
      if (!response.ok) return { state: 'failed' };
      const result = await response.json().catch(() => null);
      return result?.sent === true ? { state: 'sent' } : { state: 'unconfirmed' };
    } catch (_) {
      return { state: 'unconfirmed' };
    }
  }

  window.NEYVA_CONTACT_DELIVERY = Object.freeze({ isReady: () => Boolean(resolveConfig()), send });
})();
