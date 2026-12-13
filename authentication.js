const { API_BASE } = require('./constants');

module.exports = {
  type: 'custom',
  fields: [
    {
      key: 'api_key',
      label: 'API key',
      required: true,
      type: 'password',
      helpText:
        'Create one in Findest under **Integrations → API keys** ([open Findest](https://app.findest.site)). It starts with `fk_live_` and is shown only once.',
    },
  ],
  test: {
    url: `${API_BASE}/me`,
    method: 'GET',
  },
  connectionLabel: '{{email}}',
};
