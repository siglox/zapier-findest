const { version } = require('./package.json');
const { version: platformVersion } = require('zapier-platform-core');

const authentication = require('./authentication');
const { befores, afters } = require('./middleware');
const newArchivedDocument = require('./triggers/newArchivedDocument');
const documentNeedsAttention = require('./triggers/documentNeedsAttention');
const ruleList = require('./triggers/ruleList');
const archiveFile = require('./creates/archiveFile');
const findDocument = require('./searches/findDocument');

module.exports = {
  version,
  platformVersion,
  flags: { cleanInputData: false },
  authentication,
  beforeRequest: befores,
  afterResponse: afters,
  triggers: {
    [newArchivedDocument.key]: newArchivedDocument,
    [documentNeedsAttention.key]: documentNeedsAttention,
    [ruleList.key]: ruleList,
  },
  creates: {
    [archiveFile.key]: archiveFile,
  },
  searches: {
    [findDocument.key]: findDocument,
  },
};
