/*
 * pages/contact.js: contact form with client-side validation (FR-08).
 *
 * Privacy-preserving delivery (DD-02): nothing is sent to or stored on this
 * website. A valid form opens the visitor's own email app with a prepared
 * message (mailto:). Input is only URL-encoded, never inserted as HTML (AC-18).
 * Error messages carry data-i18n keys, so they re-translate on language change.
 */
import { t, onChange } from '../i18n.js';
import { SITE } from '../config.js';

const LIMITS = { name: 100, messageMin: 10, messageMax: 1000 };
const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

let form;

export function init() {
  form = document.getElementById('contact-form');
  if (!form) return;

  for (const link of document.querySelectorAll('[data-contact="email"]')) {
    link.href = `mailto:${SITE.email}`;
    link.textContent = SITE.email;
  }

  const message = form.elements.message;
  message.addEventListener('input', updateCounter);
  form.addEventListener('submit', onSubmit);
  for (const field of form.querySelectorAll('input, textarea')) {
    field.addEventListener('blur', () => { if (field.getAttribute('aria-invalid') === 'true') validateField(field.name); });
  }
  onChange(updateCounter);
}

function updateCounter() {
  const counter = document.getElementById('message-counter');
  if (counter) counter.textContent = t('form.counter', { n: form.elements.message.value.length });
}

function rules(name, value) {
  const v = value.trim();
  switch (name) {
    case 'name':
      if (!v) return 'form.err.nameRequired';
      if (v.length > LIMITS.name) return 'form.err.nameLong';
      return null;
    case 'email':
      if (!v) return 'form.err.emailRequired';
      if (!EMAIL_RE.test(v)) return 'form.err.emailInvalid';
      return null;
    case 'message':
      if (!v) return 'form.err.messageRequired';
      if (v.length < LIMITS.messageMin) return 'form.err.messageShort';
      if (v.length > LIMITS.messageMax) return 'form.err.messageLong';
      return null;
    default:
      return null;
  }
}

function validateField(name) {
  const field = form.elements[name];
  const errorEl = document.getElementById(`${name}-error`);
  const key = rules(name, field.value);
  field.setAttribute('aria-invalid', String(Boolean(key)));
  if (key) {
    errorEl.dataset.i18n = key;
    errorEl.textContent = t(key);
    errorEl.hidden = false;
  } else {
    delete errorEl.dataset.i18n;
    errorEl.textContent = '';
    errorEl.hidden = true;
  }
  return !key;
}

function onSubmit(event) {
  event.preventDefault();
  const summary = document.getElementById('form-summary');
  const success = document.getElementById('form-success');
  success.hidden = true;

  const invalid = ['name', 'email', 'message'].filter((name) => !validateField(name));
  if (invalid.length) {
    summary.hidden = false;
    form.elements[invalid[0]].focus();
    return;
  }
  summary.hidden = true;

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = `${t('form.mailSubject')}: ${name}`;
  const body = `${message}\n\n${name}\n${email}`;
  const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = href;
  success.hidden = false;
}
