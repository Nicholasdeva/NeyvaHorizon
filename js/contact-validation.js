(() => {
  const fields = [
    { name: 'name', errorId: 'name-error', message: 'Please enter your full name.' },
    { name: 'email', errorId: 'email-error', message: 'Please enter a valid email address.', validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) },
    { name: 'category', errorId: 'category-error', message: 'Please choose an inquiry category.', validate: (value) => ['general', 'partnership', 'technology', 'photobooth', 'photography'].includes(value) },
    { name: 'subject', errorId: 'subject-error', message: 'Please enter a subject.' },
    { name: 'message', errorId: 'message-error', message: 'Please enter a message.' }
  ];

  function validateField(form, name) {
    const rule = fields.find((field) => field.name === name);
    const input = form.elements.namedItem(name);
    if (!rule || !input) return '';
    const value = input.value.trim();
    const valid = Boolean(value) && (!rule.validate || rule.validate(value));
    return valid ? '' : rule.message;
  }

  function validate(form) {
    return Object.fromEntries(fields
      .map((field) => [field.name, validateField(form, field.name)])
      .filter(([, message]) => message));
  }

  window.NEYVA_CONTACT_VALIDATION = Object.freeze({ fields, validate, validateField });
})();
