import { NextResponse } from 'next/server';
import { isAuthed, readAuthToken } from '../../../lib/auth';
import { gasGet, gasPost } from '../../../lib/gas';
import { normalizeImageUrl } from '../../../lib/image-url';

export async function GET() {
  if (!await isAuthed()) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const token = await readAuthToken();
    const raw = await gasGet<any>('getItems', token ? { sessionToken: token } : {});
    const data = Array.isArray(raw)
      ? raw.map((item) => ({ ...item, imgUrl: normalizeImageUrl(item?.imgUrl) }))
      : Array.isArray(raw?.items)
        ? { ...raw, items: raw.items.map((item: any) => ({ ...item, imgUrl: normalizeImageUrl(item?.imgUrl) })) }
        : raw;
    return NextResponse.json(data, { status: data?.success === false ? 502 : 200 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Failed to fetch items' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  if (!await isAuthed()) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const body = await req.json();
    const payload = {
      action: 'addItem',
      sessionToken: await readAuthToken(),
      itemId: String(body.itemId || '').trim(),
      name: String(body.name || '').trim(),
      price: Number(body.price),
      stock: Number(body.stock),
      imgUrl: String(body.imgUrl || '').trim(),
    };
    if (!payload.itemId || !payload.name || !Number.isFinite(payload.price) || !Number.isFinite(payload.stock)) {
      return NextResponse.json({ success: false, error: 'Missing or invalid item fields.' }, { status: 400 });
    }
    const data = await gasPost<any>(payload);
    return NextResponse.json(data, { status: data?.success === false ? 502 : 200 });
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Failed to add item' }, { status: 500 });
  }
}
