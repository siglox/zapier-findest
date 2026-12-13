const { API_BASE } = require('../constants');
const sample = require('../sample');
const outputFields = require('../outputFields');

const perform = async (z) => {
  const response = await z.request({
    url: `${API_BASE}/documents`,
    params: { status: 'uploaded', limit: 50 },
  });
  return response.data.documents;
};

module.exports = {
  key: 'new_archived_document',
  noun: 'Document',
  display: {
    label: 'New Archived Document',
    description:
      'Triggers when Findest files an email attachment (or a file you sent) into Google Drive, OneDrive or Dropbox.',
  },
  operation: { perform, sample, outputFields },
};
