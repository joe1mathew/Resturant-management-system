import { NextResponse } from 'next/server';
import { clearAuthCookie, readAuthToken } from '../../../lib/auth';
import { gasPost } from '../../../lib/gas';

export async function POST() {
  const sessionToken = await readAuthToken();
  try {
    if (sessionToken) await gasPost({ action: 'logoutAdmin', sessionToken });
  } catch (error) {
    console.error('[admin-auth] Apps Script logout failed:', error instanceof Error ? error.message : 'Unknown Apps Script error');
  }
  await clearAuthCookie();
  return NextResponse.json({ success: true });
}
