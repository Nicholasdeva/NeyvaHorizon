// Configure a same-origin backend route when a delivery service is ready.
// Supported backend adapters: "email" and "whatsapp". Keep credentials server-side.
window.NEYVA_CONTACT_CONFIG = Object.freeze({
  delivery: Object.freeze({
    enabled: false,
    provider: 'none',
    endpoint: ''
  })
});
