// Pruebas contra la API real. Necesitan una clave de una cuenta de PRUEBA:
//   FINDEST_API_KEY=fk_live_... npm test
// Sin la variable se saltan.
const { test } = require('node:test');
const assert = require('node:assert');
const zapier = require('zapier-platform-core');
const App = require('../index');

const appTester = zapier.createAppTester(App);
const apiKey = process.env.FINDEST_API_KEY;
const opts = { skip: !apiKey && 'FINDEST_API_KEY no definida' };
const authData = { api_key: apiKey };

test('auth test devuelve la cuenta', opts, async () => {
  const me = await appTester(App.authentication.test, { authData });
  assert.ok(me.email);
});

test('clave mala da error de autenticación', opts, async () => {
  await assert.rejects(appTester(App.authentication.test, { authData: { api_key: 'fk_live_bad' } }), /not valid/);
});

test('trigger de archivados devuelve una lista', opts, async () => {
  const docs = await appTester(App.triggers.new_archived_document.operation.perform, { authData });
  assert.ok(Array.isArray(docs));
  for (const d of docs) assert.strictEqual(d.status, 'uploaded');
});

test('trigger de atención filtra por estado', opts, async () => {
  const docs = await appTester(App.triggers.document_needs_attention.operation.perform, { authData });
  for (const d of docs) assert.ok(['no_rule', 'failed', 'plan_limit', 'needs_review'].includes(d.status));
});

test('lista de reglas', opts, async () => {
  const rules = await appTester(App.triggers.rule_list.operation.perform, { authData });
  assert.ok(Array.isArray(rules));
});

test('archivar un fichero por URL y encontrarlo', opts, async () => {
  const doc = await appTester(App.creates.archive_file.operation.perform, {
    authData,
    inputData: { file: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf' },
  });
  assert.strictEqual(doc.status, 'pending');
  assert.strictEqual(doc.source, 'api');
  const found = await appTester(App.searches.find_document.operation.perform, { authData, inputData: { id: doc.id } });
  assert.strictEqual(found[0].id, doc.id);
  const none = await appTester(App.searches.find_document.operation.perform, {
    authData, inputData: { id: '00000000-0000-4000-8000-000000000000' },
  });
  assert.deepStrictEqual(none, []);
});
