# Findest for Zapier

[Findest](https://findest.site) files your email attachments and documents in
Google Drive, OneDrive or Dropbox. This is its Zapier integration.

- **Triggers:** New Archived Document, Document Needs Attention.
- **Action:** Archive File (a file mapped from any app; the rule is optional).
- **Search:** Find Document by ID.

Users connect it with a Findest API key, created in
[the app](https://app.findest.site) under **Integrations → API keys**.

## Development

    npm ci
    npm run validate
    FINDEST_API_KEY=fk_live_... npm test   # use a test account

## Releasing

Once, with the Zapier account that owns the integration:

    npx zapier-platform login
    npx zapier-platform register "Findest"

Commit the `.zapierapprc` it creates (it holds the integration ID, no secrets),
and store the deploy key from developer.zapier.com as the `ZAPIER_DEPLOY_KEY`
repository secret. After that, pushing a tag with the `package.json` version
(for example `1.0.0`) uploads it to Zapier.

## License

[MIT](LICENSE)
