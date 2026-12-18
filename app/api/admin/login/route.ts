import { NextResponse } from 'next/server';
import { isAuthed, setAuthCookie } from '../../../lib/auth';
import { gasPost } from '../../../lib/gas';

export async function GET() {
  return NextResponse.json({ authenticated: await isAuthed() }, { headers: { 'Cache-Control': 'no-store' } });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    if (!username || !password) return NextResponse.json({ success: false, error: 'Enter both your username and password.' }, { status: 400 });

    const result = await gasPost<{ success?: boolean; sessionToken?: string }>({ action: 'adminLogin', username, password });
    if (!result.success && 'error' in result && result.error === 'Admin authentication is not configured.') {
      console.error('[admin-auth] Apps Script credentials are not configured.');
      return NextResponse.json({ success: false, error: 'Admin authentication is not configured in Apps Script. Set the Script Properties and run setupAdminCredentialsOnce().' }, { status: 503 });
    }
    if (!result.success || !result.sessionToken) return NextResponse.json({ success: false, error: 'Incorrect username or password. Please try again.' }, { status: 401 });
    await setAuthCookie(result.sessionToken);
    return NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const diagnostic = error instanceof Error ? error.message : 'Unknown Apps Script error';
    console.error('[admin-auth] Login request failed:', diagnostic);
    return NextResponse.json({ success: false, error: `Admin authentication service is unavailable. ${diagnostic}` }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  }
}
