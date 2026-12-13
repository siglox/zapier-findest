const { API_BASE } = require('../constants');

// Hidden trigger: feeds the "Rule" dropdown of the Archive File action.
const perform = async (z) => {
  const response = await z.request({ url: `${API_BASE}/rules` });
  return response.data.rules;
};

module.exports = {
  key: 'rule_list',
  noun: 'Rule',
  display: { label: 'List Rules', description: 'Lists your active Findest rules.', hidden: true },
  operation: {
    perform,
    sample: { id: '7c0d6a2e-1b1f-4a52-9d2b-5d1f0c9e8a11', name: 'Supplier invoices', description: 'Invoices from suppliers', folder_name: 'Invoices' },
    outputFields: [
      { key: 'id', label: 'Rule ID' },
      { key: 'name', label: 'Name' },
      { key: 'folder_name', label: 'Folder' },
    ],
  },
};
