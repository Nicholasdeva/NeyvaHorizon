(() => {
  const contactScriptBase = new URL('.', document.currentScript.src);

  function loadContactModule(file) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = new URL(file, contactScriptBase).href;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  async function initializeContactForm() {
    const form = document.querySelector('#contact-form');
    const validation = window.NEYVA_CONTACT_VALIDATION;
    const ui = form && validation && window.NEYVA_CONTACT_UI?.create(form, validation);
    const delivery = window.NEYVA_CONTACT_DELIVERY;
    if (!form || !validation || !ui || !delivery) return;

    ui.setDeliveryEnabled(delivery.isReady());

    validation.fields.forEach((field) => {
      const input = form.elements.namedItem(field.name);
      input?.addEventListener('blur', () => {
        if (input.value || input.getAttribute('aria-invalid') === 'true') {
          ui.renderFieldError(field.name, validation.validateField(form, field.name));
        }
      });
    });

    async function handleInquiry(event) {
      event?.preventDefault();
      const errors = validation.validate(form);
      ui.showErrors(errors);
      if (Object.keys(errors).length) {
        ui.showStatus('Please correct the highlighted fields.', 'error');
        const firstInvalid = validation.fields.find((field) => errors[field.name]);
        form.elements.namedItem(firstInvalid.name)?.focus();
        return;
      }

      if (!delivery.isReady()) {
        ui.showStatus('Message delivery is not enabled. Your inquiry has not been sent.', 'info');
        return;
      }

      const message = Object.fromEntries(['name', 'email', 'category', 'subject', 'message']
        .map((name) => [name, form.elements.namedItem(name).value.trim()]));
      ui.showStatus('Sending your inquiry...', 'info');
      const result = await delivery.send(message);

      if (result.state === 'sent') {
        form.reset();
        ui.showErrors({});
        ui.showStatus('Your inquiry has been sent.', 'success');
      } else if (result.state === 'disabled') {
        ui.showStatus('Message delivery is not enabled. Your inquiry has not been sent.', 'info');
      } else if (result.state === 'failed') {
        ui.showStatus('We could not submit your inquiry. Please try again later.', 'error');
      } else {
        ui.showStatus('Message delivery could not be confirmed.', 'error');
      }
    }

    form.addEventListener('submit', handleInquiry);
    form.querySelector('[data-submit-inquiry]')?.addEventListener('click', handleInquiry);

    document.querySelectorAll('[data-category-link]').forEach((link) => link.addEventListener('click', () => {
      const select = form.elements.namedItem('category');
      select.value = link.dataset.categoryLink;
      select.focus();
    }));
  }

  Promise.resolve()
    .then(() => loadContactModule('contact-validation.js'))
    .then(() => loadContactModule('contact-ui.js'))
    .then(() => loadContactModule('contact-delivery.js'))
    .then(initializeContactForm)
    .catch(() => {
      const status = document.querySelector('#form-status');
      if (status) {
        status.dataset.state = 'error';
        status.textContent = window.neyvaLanguage
          ? window.neyvaLanguage.text('Contact form checks are unavailable. No message was sent.')
          : 'Contact form checks are unavailable. No message was sent.';
      }
    });
})();
