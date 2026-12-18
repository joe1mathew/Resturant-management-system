const GAS_URL = process.env.GAS_API_URL || process.env.GAS_URL || '';

function getUrl() {
  if (!GAS_URL) throw new Error('GAS_API_URL is not configured. Set it to the deployed Apps Script web app URL ending in /exec.');
  let parsed: URL;
  try { parsed = new URL(GAS_URL); } catch { throw new Error('GAS_API_URL is not a valid URL. Set it to the deployed Apps Script web app URL ending in /exec.'); }
  if (parsed.protocol !== 'https:' || !/\/exec\/?$/.test(parsed.pathname)) {
    throw new Error('GAS_API_URL must be the HTTPS /exec URL for the deployed Apps Script web app.');
  }
  return GAS_URL;
}

async function parseResponse<T>(res: Response, action: string): Promise<T> {
  const text = await res.text();
  if (!res.ok) throw new Error(`Apps Script ${action} returned HTTP ${res.status}. Check the web app deployment and access settings.`);
  try {
    const value = JSON.parse(text) as T;
    if (value === null || typeof value !== 'object') throw new Error('not an object');
    return value;
  } catch {
    // Do not include the response body: GAS/Google error pages can contain deployment details.
    throw new Error(`Apps Script ${action} returned non-JSON content. Confirm the /exec deployment is active, publicly accessible to the server, and returns JSON from doPost(e).`);
  }
}

async function fetchGas(url: string, init: RequestInit, action: string) {
  try {
    return await fetch(url, { ...init, cache: 'no-store', redirect: 'follow', signal: AbortSignal.timeout(15000) });
  } catch (error) {
    const detail = error instanceof Error && error.name === 'TimeoutError'
      ? 'timed out after 15 seconds'
      : 'could not be reached';
    throw new Error(`Apps Script ${action} ${detail}. Check GAS_API_URL and the web app deployment/network access.`);
  }
}

export async function gasGet<T>(action: string, params: Record<string, string> = {}): Promise<T> {
  const base = getUrl();
  const query = new URLSearchParams({ action, ...params });
  const url = `${base}${base.includes('?') ? '&' : '?'}${query.toString()}`;
  const res = await fetchGas(url, { method: 'GET' }, action);
  return parseResponse<T>(res, action);
}

export async function gasPost<T>(body: Record<string, unknown>): Promise<T> {
  const action = String(body.action || 'unknown action');
  const res = await fetchGas(getUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(body),
  }, action);
  return parseResponse<T>(res, action);
}
