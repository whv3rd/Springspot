// Newsletter signup forms: first name (optional) + email → Klaviyo Email List.
// Markup: src/components/Newsletter.astro (form[data-newsletter="home|blog|post"]).
// Unlike the Score and Stack gates nothing is unlocked, so a failed send shows an error
// and the person can try again; success swaps the fields for a checkmark.

import { PUBLIC_KLAVIYO_LIST_ID, PUBLIC_KLAVIYO_SITE_KEY } from 'astro:env/client';
import { NEWSLETTER_FORMS, track } from '@/lib/analytics';
import {
  hasKlaviyoConfig,
  newsletterSource,
  subscribe,
  type NewsletterLocation,
} from '@/lib/klaviyo';

// Same loose check as the other forms: the browser's type=email accepts `a@b`.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const klaviyo = { siteKey: PUBLIC_KLAVIYO_SITE_KEY, listId: PUBLIC_KLAVIYO_LIST_ID };

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-newsletter]')) {
  const location = form.dataset.newsletter as NewsletterLocation;
  const info = NEWSLETTER_FORMS[location];
  const email = form.elements.namedItem('email') as HTMLInputElement;
  const firstName = form.elements.namedItem('first_name') as HTMLInputElement;
  const error = form.querySelector<HTMLElement>('[data-error]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  const failed = form.querySelector<HTMLElement>('[data-failed]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const honeypot = form.querySelector<HTMLInputElement>('[data-honeypot]');
  let sending = false;

  function setError(message: string): void {
    email.setAttribute('aria-invalid', String(Boolean(message)));
    error.textContent = message;
    error.hidden = !message;
  }

  email.addEventListener('input', () => {
    if (email.getAttribute('aria-invalid') === 'true' && EMAIL_PATTERN.test(email.value.trim()))
      setError('');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const value = email.value.trim();
    const message = !value
      ? 'Enter your email address to subscribe.'
      : !EMAIL_PATTERN.test(value)
        ? 'Enter a valid email address, like name@example.com.'
        : '';
    setError(message);
    if (message) {
      track('form_error', {
        ...info,
        field_name: 'email',
        error_type: value ? 'invalid_format' : 'required',
      });
      email.focus();
      return;
    }

    sending = true;
    failed.hidden = true;
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    status.textContent = 'Subscribing…';

    let ok = true;
    if (honeypot?.value) {
      // A bot: show the thank-you, send nothing (no analytics either).
    } else if (hasKlaviyoConfig(klaviyo)) {
      ok = await subscribe(
        klaviyo,
        value,
        { signup_location: location },
        newsletterSource(location),
        { first_name: firstName.value },
      );
    } else {
      console.warn(
        'Newsletter: PUBLIC_KLAVIYO_SITE_KEY / PUBLIC_KLAVIYO_LIST_ID not set; not sending to Klaviyo.',
      );
    }

    sending = false;
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
    status.textContent = '';
    if (ok) {
      if (!honeypot?.value) {
        track('form_submit', info);
        track('generate_lead', { lead_source: info.form_id, form_id: info.form_id });
      }
      form.reset();
      form.querySelector<HTMLElement>('[data-fields]')!.hidden = true;
      const sent = form.querySelector<HTMLElement>('[data-sent]')!;
      sent.hidden = false;
      sent.focus();
    } else {
      track('form_error', { ...info, field_name: 'form', error_type: 'submit_failed' });
      failed.hidden = false;
      failed.focus();
    }
  });
}
