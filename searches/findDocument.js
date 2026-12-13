const { API_BASE } = require('../constants');
const sample = require('../sample');
const outputFields = require('../outputFields');

const perform = async (z, bundle) => {
  const response = await z.request({
    url: `${API_BASE}/documents/${encodeURIComponent(bundle.inputData.id)}`,
    skipThrowForStatus: true,
  });
  if (response.status === 404) return [];
  if (response.status >= 400) response.throwForStatus();
  return [response.data.document];
};

module.exports = {
  key: 'find_document',
  noun: 'Document',
  display: {
    label: 'Find Document',
    description: 'Finds a document by its Findest ID, for example to read the final status and cloud link of a file you just sent.',
  },
  operation: {
    inputFields: [{ key: 'id', label: 'Document ID', required: true }],
    perform,
    sample,
    outputFields,
  },
};
