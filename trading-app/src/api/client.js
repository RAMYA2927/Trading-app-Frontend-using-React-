const API_BASE =
  process.env.NODE_ENV === 'development'
    ? ''
    : process.env.REACT_APP_API_BASE || process.env.VITE_API_BASE || 'http://localhost:8080';

async function readResponse(response) {
  const text = await response.text();

  if (!text) {
    return null;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    return { message: text };
  }
}

export async function apiRequest(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch (error) {
    const target = API_BASE || 'the CRA dev proxy';
    throw new Error(`Could not reach ${target}. Check that the backend is running and the dev server was restarted.`);
  }

  const payload = await readResponse(response);

  if (!response.ok) {
    const message =
      payload?.message ||
      payload?.error ||
      payload?.details ||
      `Request failed with status ${response.status}`;
    const error = new Error(message);
    error.status = response.status;
    error.payload = payload;
    throw error;
  }

  return payload;
}

export { API_BASE };
