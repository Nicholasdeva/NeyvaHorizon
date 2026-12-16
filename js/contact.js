(() => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#form-status');
  const formNote = document.querySelector('.form-note');
  const contactEmail = document.querySelector('[data-contact-email]');
  let statusMessage = '';
  let statusState = 'info';
  if (contactEmail) contactEmail.textContent = window.NEYVA_CONTACT_EMAIL;
  const deliveryEnabled = window.NEYVA_CONTACT_DELIVERY?.provider === 'netlify-forms' && window.NEYVA_CONTACT_DELIVERY.enabled === true;
  if (formNote && deliveryEnabled) formNote.textContent = translated('Your inquiry will be submitted through Netlify Forms.');

  const fields = [
    { input: form.elements.name, error: 'name-error', message: 'Please enter your full name.' },
    { input: form.elements.email, error: 'email-error', message: 'Please enter a valid email address.', validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) },
    { input: form.elements.category, error: 'category-error', message: 'Please choose an inquiry category.' },
    { input: form.elements.subject, error: 'subject-error', message: 'Please enter a subject.' },
    { input: form.elements.message, error: 'message-error', message: 'Please enter a message.' }
  ];

  function translated(message) {
    return window.neyvaLanguage ? window.neyvaLanguage.text(message) : message;
  }

  function announce(message, state = 'info') {
    statusMessage = message;
    statusState = state;
    status.dataset.state = state;
    status.textContent = translated(message);
  }

  function validate(field) {
    const value = field.input.value.trim();
    const valid = Boolean(value) && (!field.validate || field.validate(value));
    field.input.setAttribute('aria-invalid', String(!valid));
    document.getElementById(field.error).textContent = valid ? '' : translated(field.message);
    return valid;
  }

  fields.forEach((field) => field.input.addEventListener('blur', () => {
    if (field.input.value || field.input.getAttribute('aria-invalid') === 'true') validate(field);
  }));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = fields.map(validate).every(Boolean);
    if (!valid) {
      announce('Please correct the highlighted fields.', 'error');
      fields.find((field) => field.input.getAttribute('aria-invalid') === 'true')?.input.focus();
      return;
    }
    if (!deliveryEnabled) {
      announce('Email delivery is not configured yet. Your message has not been sent.', 'info');
      return;
    }

    announce('Submitting your inquiry...', 'info');
    const encodedForm = new URLSearchParams();
    new FormData(form).forEach((value, key) => encodedForm.append(key, value));
    fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encodedForm.toString()
    }).then((response) => {
      if (!response.ok) throw new Error('Form delivery returned a non-success status.');
      form.reset();
      announce('Your inquiry has been submitted.', 'success');
    }).catch(() => {
      announce('We could not submit your inquiry. Please try again later.', 'error');
    });
  });

  document.querySelectorAll('[data-category-link]').forEach((link) => link.addEventListener('click', () => {
    const select = form.elements.category;
    select.value = link.dataset.categoryLink;
    select.focus();
  }));
  document.addEventListener('languagechange', () => {
    fields.forEach((field) => {
      const error = document.getElementById(field.error);
      if (error.textContent) error.textContent = translated(field.message);
    });
    if (statusMessage) {
      status.dataset.state = statusState;
      status.textContent = translated(statusMessage);
    }
  });
})();
