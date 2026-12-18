import { NextResponse } from 'next/server';
import { isAuthed, readAuthToken } from '../../../lib/auth';
import { gasGet, gasPost } from '../../../lib/gas';

export async function GET() {
  if (!await isAuthed()) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const token = await readAuthToken();
    const data = await gasGet<any>('getOrders', token ? { sessionToken: token } : {});
    return NextResponse.json(data, { status: data?.success === false ? 502 : 200 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!await isAuthed()) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const action = String(body.action || '');
    if (action === 'updateOrderStatus') {
      const payload = { action, sessionToken: await readAuthToken(), orderId: String(body.orderId || '').trim(), status: String(body.status || '').trim() };
      if (!payload.orderId || !payload.status) return NextResponse.json({ success: false, error: 'orderId and status required.' }, { status: 400 });
      const result = await gasPost<any>(payload);
      return NextResponse.json(result, { status: result?.success === false ? 502 : 200 });
    }
    if (action === 'updatePaymentStatus') {
      const payload = { action, sessionToken: await readAuthToken(), orderId: String(body.orderId || '').trim(), paymentStatus: String(body.paymentStatus || '').trim() };
      if (!payload.orderId || !payload.paymentStatus) return NextResponse.json({ success: false, error: 'orderId and paymentStatus required.' }, { status: 400 });
      const result = await gasPost<any>(payload);
      return NextResponse.json(result, { status: result?.success === false ? 502 : 200 });
    }
    return NextResponse.json({ success: false, error: 'Unsupported action.' }, { status: 400 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Failed to update order' }, { status: 500 });
  }
}
