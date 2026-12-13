const { API_BASE } = require('../constants');
const sample = require('../sample');
const outputFields = require('../outputFields');

const MAX_BYTES = 25 * 1024 * 1024;

const nameFromResponse = (response, url) => {
  const cd = response.headers.get('content-disposition') || '';
  const m = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd);
  if (m) return decodeURIComponent(m[1]);
  try {
    const last = new URL(url).pathname.split('/').pop();
    return last ? decodeURIComponent(last) : '';
  } catch (e) {
    return '';
  }
};

const perform = async (z, bundle) => {
  const file = bundle.inputData.file;
  if (!file || !/^https?:\/\//i.test(String(file))) {
    throw new z.errors.Error('Map a file (or a public link to a file) into the File field.', 'InvalidData', 400);
  }

  // Zapier hands files over as URLs: download here, then send the bytes.
  const download = await z.request({ url: file, raw: true, skipThrowForStatus: false });
  const buffer = Buffer.from(await download.buffer());
  if (buffer.length > MAX_BYTES) {
    throw new z.errors.Error('The file is larger than 25 MB, the Findest limit.', 'InvalidData', 413);
  }

  const filename = bundle.inputData.filename || nameFromResponse(download, file) || 'document.pdf';
  const response = await z.request({
    url: `${API_BASE}/documents`,
    method: 'POST',
    body: {
      filename,
      mime_type: download.headers.get('content-type') || undefined,
      data_base64: buffer.toString('base64'),
      rule_id: bundle.inputData.rule_id || undefined,
    },
  });
  return response.data.document;
};

module.exports = {
  key: 'archive_file',
  noun: 'File',
  display: {
    label: 'Archive File',
    description:
      'Sends a file to Findest. Its AI reads the document, renames it (type, sender, date) and files it in the cloud folder of the rule that matches.',
  },
  operation: {
    inputFields: [
      { key: 'file', label: 'File', type: 'file', required: true, helpText: 'PDF, image (PNG, JPG, WEBP, HEIC), .docx, .xlsx, .txt or .csv, up to 25 MB.' },
      { key: 'filename', label: 'File name', required: false, helpText: 'Optional. Used when the file comes without a name. Findest renames the file when it archives it.' },
      {
        key: 'rule_id',
        label: 'Rule',
        required: false,
        dynamic: 'rule_list.id.name',
        helpText: 'Optional. Leave empty and the AI picks the rule that fits; choose one to always file into that rule\'s folder.',
      },
    ],
    perform,
    sample: { ...sample, status: 'pending', source: 'api', final_name: null, doc_type: null, summary: null, provider: null, folder_name: null, web_link: null },
    outputFields,
  },
};
