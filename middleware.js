const { API_BASE } = require('./constants');

// Archive File downloads files from any host, so the key is only added to
// requests that really go to the Findest API (the URL is normalised first).
const isFindestUrl = (url) => {
  try {
    return new URL(url).href.startsWith(`${API_BASE}/`);
  } catch (e) {
    return false;
  }
};

// Adds the API key to Findest requests and turns API errors into readable
// messages in the Zap editor.
const addApiKey = (request, z, bundle) => {
  if (bundle.authData && bundle.authData.api_key && isFindestUrl(request.url)) {
    request.headers = request.headers || {};
    request.headers.Authorization = `Bearer ${bundle.authData.api_key}`;
  }
  return request;
};

const handleErrors = (response, z) => {
  // Requests that handle their own status codes (e.g. Find Document's 404).
  if (response.skipThrowForStatus || (response.request && response.request.skipThrowForStatus)) return response;
  const url = response.request && response.request.url;
  if (response.status >= 400 && url && !isFindestUrl(url)) {
    throw new z.errors.Error(`Could not download the file (HTTP ${response.status}).`, 'InvalidData', response.status);
  }
  if (response.status === 401) {
    throw new z.errors.Error('Your Findest API key is not valid. Create a new one in Findest → Integrations.', 'AuthenticationError', 401);
  }
  if (response.status === 429) {
    throw new z.errors.ThrottledError('Findest rate limit reached (120 requests per minute).', 60);
  }
  if (response.status >= 400) {
    let message = `Findest returned HTTP ${response.status}`;
    try {
      const body = JSON.parse(response.content);
      if (body && body.error) message = body.error;
    } catch (e) {
      // not JSON
    }
    throw new z.errors.Error(message, 'ApiError', response.status);
  }
  return response;
};

module.exports = { befores: [addApiKey], afters: [handleErrors] };
