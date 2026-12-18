(() => {
  function translated(message) {
    return window.neyvaLanguage ? window.neyvaLanguage.text(message) : message;
  }

  function create(form, validation) {
    const status = form.querySelector('#form-status');
    const note = form.querySelector('[data-delivery-note]');
    const actionLabel = form.querySelector('[data-submit-label]');
    let currentErrors = {};
    let currentStatus = '';
    let currentState = 'info';
    let deliveryEnabled = false;

    function renderFieldError(name, message) {
      const rule = validation.fields.find((field) => field.name === name);
      const input = form.elements.namedItem(name);
      const error = rule && form.querySelector(`#${rule.errorId}`);
      if (!rule || !input || !error) return;
      input.setAttribute('aria-invalid', String(Boolean(message)));
      error.textContent = message ? translated(message) : '';
    }

    function showErrors(errors) {
      currentErrors = { ...errors };
      validation.fields.forEach((field) => renderFieldError(field.name, currentErrors[field.name] || ''));
    }

    function showStatus(message, state = 'info') {
      currentStatus = message;
      currentState = state;
      if (!status) return;
      status.dataset.state = state;
      status.textContent = translated(message);
    }

    function setDeliveryEnabled(enabled) {
      deliveryEnabled = Boolean(enabled);
      if (note) {
        note.textContent = translated(deliveryEnabled
          ? 'This form uses a configured message delivery service. Avoid including sensitive information.'
          : 'Message delivery is not enabled. This form only checks the fields in your browser; no inquiry will be sent.');
      }
      if (actionLabel) actionLabel.textContent = translated(deliveryEnabled ? 'Send inquiry' : 'Check inquiry (not sent)');
    }

    document.addEventListener('languagechange', () => {
      validation.fields.forEach((field) => renderFieldError(field.name, currentErrors[field.name] || ''));
      setDeliveryEnabled(deliveryEnabled);
      if (currentStatus) showStatus(currentStatus, currentState);
    });

    return Object.freeze({ renderFieldError, showErrors, showStatus, setDeliveryEnabled });
  }

  window.NEYVA_CONTACT_UI = Object.freeze({ create });
})();
