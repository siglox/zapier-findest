// The API key must only travel to Findest: the Archive File action downloads
// files from any host.
const { test } = require('node:test');
const assert = require('node:assert');
const { befores } = require('../middleware');
const { API_BASE } = require('../constants');

const [addApiKey] = befores;
const bundle = { authData: { api_key: 'fk_live_test' } };
const headersFor = (url) => addApiKey({ url }, {}, bundle).headers || {};

test('adds the key to Findest requests', () => {
  assert.strictEqual(headersFor(`${API_BASE}/documents`).Authorization, 'Bearer fk_live_test');
});

test('never adds the key to other hosts', () => {
  const origin = new URL(API_BASE).origin;
  for (const url of [
    'https://example.com/file.pdf',
    `https://example.com/?u=${API_BASE}/documents`,
    `${API_BASE}.example.com/documents`,
    `${API_BASE}/../other-function`,
    `${origin}/storage/v1/object/x.pdf`,
    'not a url',
  ]) {
    assert.strictEqual(headersFor(url).Authorization, undefined, url);
  }
});
