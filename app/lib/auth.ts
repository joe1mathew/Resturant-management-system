import { cookies } from 'next/headers';
import { gasPost } from './gas';

const COOKIE = 'admin_session';

export async function isAuthed() {
  const sessionToken = await readAuthToken();
  if (!sessionToken) return false;
  try {
    const result = await gasPost<{ authenticated?: boolean }>({ action: 'validateAdminSession', sessionToken });
    return result.authenticated === true;
  } catch (error) {
    console.error('[admin-auth] Session validation failed:', error instanceof Error ? error.message : 'Unknown Apps Script error');
    return false;
  }
}

export async function setAuthCookie(sessionToken: string) {
  if (!sessionToken) throw new Error('Google Apps Script returned no admin session.');
  const jar = await cookies();
  jar.set(COOKIE, sessionToken, { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 6 });
}

export async function clearAuthCookie() {
  const jar = await cookies();
  jar.set(COOKIE, '', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 0 });
}

export async function readAuthToken() {
  const jar = await cookies();
  return jar.get(COOKIE)?.value || '';
}
