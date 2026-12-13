const { API_BASE } = require('../constants');
const sample = require('../sample');
const outputFields = require('../outputFields');

const ATTENTION = new Set(['no_rule', 'failed', 'plan_limit', 'needs_review']);

const perform = async (z) => {
  const response = await z.request({ url: `${API_BASE}/documents`, params: { limit: 100 } });
  return response.data.documents.filter((d) => ATTENTION.has(d.status));
};

module.exports = {
  key: 'document_needs_attention',
  noun: 'Document',
  display: {
    label: 'Document Needs Attention',
    description:
      'Triggers when an attachment could not be filed: no rule matched, it failed, it hit the plan limit or it waits for review.',
  },
  operation: {
    perform,
    sample: { ...sample, status: 'no_rule', final_name: null, provider: null, folder_name: null, web_link: null },
    outputFields,
  },
};
