// Contact form → Klaviyo "Submitted Contact Form" event (see src/lib/klaviyo.ts).
// Markup: any <form data-contact-form> with fields named first_name, last_name, email,
// message (and optionally topic), a [data-honeypot] input, [data-error-for="<name>"]
// error slots, and [data-status] / [data-sent] / [data-failed] blocks.
// Links with data-contact-topic="<option>" pick that topic before jumping to the form.

import { PUBLIC_KLAVIYO_SITE_KEY } from 'astro:env/client';
import { track } from '@/lib/analytics';
import { hasSiteKey, sendContactEvent } from '@/lib/klaviyo';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUIRED: Record<string, string> = {
  first_name: 'Enter your first name.',
  email: 'Enter your email address.',
  message: 'Tell us a little about what you need.',
};

for (const form of document.querySelectorAll<HTMLFormElement>('form[data-contact-form]')) {
  const formInfo = {
    form_id: form.dataset.trackForm ?? 'contact',
    form_name: form.dataset.trackFormName ?? 'Contact form',
  };
  const field = (name: string) =>
    form.elements.namedItem(name) as
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const status = form.querySelector<HTMLElement>('[data-status]')!;
  let sending = false;

  function setError(name: string, message: string): void {
    const input = field(name);
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);
    input?.setAttribute('aria-invalid', String(Boolean(message)));
    if (slot) {
      slot.textContent = message;
      slot.hidden = !message;
    }
  }

  function validate(): string[] {
    const failed: string[] = [];
    for (const [name, required] of Object.entries(REQUIRED)) {
      const value = field(name)?.value.trim() ?? '';
      let message = value ? '' : required;
      if (value && name === 'email' && !EMAIL_PATTERN.test(value)) {
        message = 'Enter a valid email address, like name@example.com.';
      }
      setError(name, message);
      if (message) {
        failed.push(name);
        track('form_error', {
          ...formInfo,
          field_name: name,
          error_type: value ? 'invalid_format' : 'required',
        });
      }
    }
    return failed;
  }

  // Fix an error as soon as the field is valid again.
  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.getAttribute('aria-invalid') === 'true' && target.value.trim()) {
      if (target.name !== 'email' || EMAIL_PATTERN.test(target.value.trim()))
        setError(target.name, '');
    }
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sending) return;
    const failed = validate();
    if (failed.length) {
      field(failed[0])?.focus();
      return;
    }

    const honeypot = form.querySelector<HTMLInputElement>('[data-honeypot]');
    const value = (name: string) => field(name)?.value.trim() ?? '';
    sending = true;
    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending…';

    let ok = true;
    if (honeypot?.value) {
      // A bot: show the thank-you, send nothing.
    } else if (hasSiteKey(PUBLIC_KLAVIYO_SITE_KEY)) {
      ok = await sendContactEvent(
        PUBLIC_KLAVIYO_SITE_KEY,
        { email: value('email'), firstName: value('first_name'), lastName: value('last_name') },
        {
          site: form.dataset.site ?? 'Springspot',
          form_id: formInfo.form_id,
          topic: value('topic') || 'Not given',
          message: value('message'),
          page_url: location.origin + location.pathname,
        },
      );
    } else {
      console.warn('Contact form: PUBLIC_KLAVIYO_SITE_KEY not set; not sending to Klaviyo.');
    }

    sending = false;
    submit.disabled = false;
    submit.removeAttribute('aria-busy');
    status.textContent = '';
    if (ok) {
      if (!honeypot?.value) {
        track('form_submit', formInfo);
        track('generate_lead', { lead_source: formInfo.form_id, form_id: formInfo.form_id });
      }
      form.reset();
      form.querySelector<HTMLElement>('[data-fields]')!.hidden = true;
      const sent = form.querySelector<HTMLElement>('[data-sent]')!;
      sent.hidden = false;
      sent.focus();
    } else {
      track('form_error', { ...formInfo, field_name: 'form', error_type: 'submit_failed' });
      const failedBox = form.querySelector<HTMLElement>('[data-failed]')!;
      failedBox.hidden = false;
      failedBox.focus();
    }
  });
}

// "Get a Spot Check" etc.: pre-pick the topic, then the link's #contact jump does the rest.
document.addEventListener('click', (event) => {
  const link = (event.target as Element).closest<HTMLElement>('[data-contact-topic]');
  if (!link) return;
  const select = document.querySelector<HTMLSelectElement>(
    'form[data-contact-form] select[name="topic"]',
  );
  if (select) select.value = link.dataset.contactTopic ?? '';
});
