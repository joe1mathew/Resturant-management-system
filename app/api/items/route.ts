import { NextResponse } from 'next/server';
import { gasGet } from '../../lib/gas';
import { normalizeImageUrl } from '../../lib/image-url';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const raw = await gasGet<any>('getItems');
    const data = Array.isArray(raw)
      ? raw.map((item) => ({ ...item, imgUrl: normalizeImageUrl(item?.imgUrl) }))
      : Array.isArray(raw?.items)
        ? { ...raw, items: raw.items.map((item: any) => ({ ...item, imgUrl: normalizeImageUrl(item?.imgUrl) })) }
        : raw;
    return NextResponse.json(data, { status: data?.success === false ? 502 : 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not fetch products from Google Sheets.';
    console.error('[sheets-api] getItems failed:', message);
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}
