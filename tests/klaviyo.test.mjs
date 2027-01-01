// Klaviyo request shape, checked against the Create Client Subscription docs
// (see the links at the top of src/lib/klaviyo.ts). No network.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  buildSubscriptionRequest,
  hasKlaviyoConfig,
  KLAVIYO_STACK_SOURCE,
} from '../src/lib/klaviyo.ts';

test('config needs both keys, non-empty', () => {
  assert.equal(hasKlaviyoConfig({}), false);
  assert.equal(hasKlaviyoConfig({ siteKey: 'ABC123' }), false);
  assert.equal(hasKlaviyoConfig({ siteKey: '', listId: 'L1' }), false);
  assert.equal(hasKlaviyoConfig({ siteKey: ' ', listId: 'L1' }), false);
  assert.equal(hasKlaviyoConfig({ siteKey: 'ABC123', listId: 'L1' }), true);
});

test('subscription request matches the documented shape', () => {
  const properties = {
    springspot_score: 60,
    springspot_level: 'Coiled',
    weakest_checkpoint: 'design-system',
  };
  const req = buildSubscriptionRequest(
    { siteKey: 'ABC123', listId: 'LIST1' },
    'op@example.com',
    properties,
  );
  assert.equal(req.url, 'https://a.klaviyo.com/client/subscriptions?company_id=ABC123');
  assert.equal(req.headers['content-type'], 'application/vnd.api+json');
  assert.match(req.headers.revision, /^\d{4}-\d{2}-\d{2}$/);
  assert.deepEqual(req.body, {
    data: {
      type: 'subscription',
      attributes: {
        custom_source: 'springspot - score',
        profile: {
          data: {
            type: 'profile',
            attributes: {
              email: 'op@example.com',
              properties,
              subscriptions: { email: { marketing: { consent: 'SUBSCRIBED' } } },
            },
          },
        },
      },
      relationships: { list: { data: { type: 'list', id: 'LIST1' } } },
    },
  });
});

test('other gates set their own source and properties', () => {
  const req = buildSubscriptionRequest(
    { siteKey: 'ABC123', listId: 'LIST1' },
    'op@example.com',
    { requested: 'stack_breakdown' },
    KLAVIYO_STACK_SOURCE,
  );
  assert.equal(req.body.data.attributes.custom_source, 'springspot - stack breakdown');
  assert.deepEqual(req.body.data.attributes.profile.data.attributes.properties, {
    requested: 'stack_breakdown',
  });
});

test('emails are trimmed and lowercased', () => {
  const req = buildSubscriptionRequest({ siteKey: 'K', listId: 'L' }, '  Op@Example.COM ', {});
  assert.equal(req.body.data.attributes.profile.data.attributes.email, 'op@example.com');
});

test('newsletter signup sets its source and first name', async () => {
  const { buildSubscriptionRequest, newsletterSource } = await import('../src/lib/klaviyo.ts');
  const request = buildSubscriptionRequest(
    { siteKey: 'AbC123', listId: 'XyZ789' },
    ' Jo@Example.com ',
    { signup_location: 'blog' },
    newsletterSource('blog'),
    { first_name: ' Jo ' },
  );
  const { attributes } = request.body.data;
  assert.equal(attributes.custom_source, 'springspot - newsletter blog');
  assert.equal(attributes.profile.data.attributes.first_name, 'Jo');
  assert.equal(attributes.profile.data.attributes.email, 'jo@example.com');
  assert.deepEqual(attributes.profile.data.attributes.properties, { signup_location: 'blog' });
});

test('newsletter signup leaves out an empty first name', async () => {
  const { buildSubscriptionRequest, newsletterSource } = await import('../src/lib/klaviyo.ts');
  const request = buildSubscriptionRequest(
    { siteKey: 'AbC123', listId: 'XyZ789' },
    'jo@example.com',
    {},
    newsletterSource('home'),
    { first_name: '  ' },
  );
  assert.equal('first_name' in request.body.data.attributes.profile.data.attributes, false);
});
