import { NextResponse } from 'next/server';
import { isAuthed, readAuthToken } from '../../lib/auth';
import { gasGet, gasPost } from '../../lib/gas';
import type { Product, ProductsResponse } from '../../lib/types';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!await isAuthed()) return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  try {
    const sessionToken = await readAuthToken();
    const data = await gasGet<any>('getOrders', sessionToken ? { sessionToken } : {});
    return NextResponse.json(data, { status: data?.success === false ? 502 : 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not fetch orders from Google Sheets.';
    console.error('[sheets-api] getOrders failed:', message);
    return NextResponse.json({ success: false, error: message }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const orderId = String(body.orderId || '').trim();
    const requestedItems = Array.isArray(body.items) ? body.items.map((item: any) => ({
      itemId: String(item.itemId || '').trim(),
      quantity: Number(item.quantity),
    })) : [];
    if (!orderId || !requestedItems.length || requestedItems.some((item: any) => !item.itemId || !Number.isInteger(item.quantity) || item.quantity < 1)) {
      return NextResponse.json({ success: false, error: 'Order details are missing or invalid.' }, { status: 400 });
    }
    const catalog = await gasGet<ProductsResponse | Product[]>('getItems');
    const products = Array.isArray(catalog) ? catalog : Array.isArray(catalog.items) ? catalog.items : [];
    const byId = new Map(products.map((product) => [String(product.itemId), product]));
    const items = requestedItems.map((item: any) => {
      const product = byId.get(item.itemId);
      return product ? { ...item, price: Number(product.price) } : null;
    });
    if (items.some((item: any) => !item || !Number.isFinite(item.price) || item.price < 0)) {
      return NextResponse.json({ success: false, error: 'A product in your bag is no longer in the live catalog. Refresh the shop and try again.' }, { status: 400 });
    }
    const result = await gasPost({ action: 'createOrder', orderId, items });
    return NextResponse.json(result, { status: (result as any)?.success === false ? 502 : 200, headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not create the order in Google Sheets.';
    console.error('[sheets-api] createOrder failed:', message);
    return NextResponse.json({ success: false, error: message }, { status: 502 });
  }
}
