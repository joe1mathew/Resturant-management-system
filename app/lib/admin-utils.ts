export function n(v: unknown, fallback = 0) {
  const num = typeof v === 'number' ? v : Number(String(v ?? '').replace(/[^0-9.\-]/g, ''));
  return Number.isFinite(num) ? num : fallback;
}
export function s(v: unknown) { return String(v ?? '').trim(); }
export function isTrue(v: unknown) {
  if (v === true) return true;
  const t = s(v).toLowerCase();
  return t === 'true' || t === 'yes' || t === '1';
}
export function groupOrders(rows: any[]) {
  const map = new Map<string, any>();
  for (const r of rows || []) {
    const orderId = s(r.orderId) || '(no-id)';
    const row = {
      itemId: s(r.itemId),
      orderId,
      price: n(r.price),
      quantity: n(r.quantity),
      status: s(r.status) || 'Pending',
      paymentStatus: s(r.paymentStatus) || 'Unpaid',
      stockDeducted: isTrue(r.stockDeducted),
      name: s(r.name),
    };
    const g = map.get(orderId) || { orderId, rows: [], total: 0, itemCount: 0, status: row.status, paymentStatus: row.paymentStatus, stockDeducted: false };
    g.rows.push(row);
    g.total += row.price * row.quantity;
    g.itemCount += row.quantity;
    g.status = row.status || g.status;
    g.paymentStatus = row.paymentStatus || g.paymentStatus;
    g.stockDeducted = g.stockDeducted || row.stockDeducted;
    map.set(orderId, g);
  }
  return Array.from(map.values());
}
export function statusTone(status: string) {
  const v = s(status).toLowerCase();
  if (v === 'approved' || v === 'completed' || v === 'delivered' || v === 'paid') return 'good';
  if (v === 'cancelled' || v === 'canceled' || v === 'rejected' || v === 'failed') return 'bad';
  if (v === 'pending' || v === 'processing' || v === 'unpaid') return 'warn';
  return 'neutral';
}
