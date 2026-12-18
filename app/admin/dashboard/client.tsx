'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { formatPrice } from '../../lib/money';
import { groupOrders, n, s, statusTone } from '../../lib/admin-utils';
import type { Product, OrderRow } from '../../lib/types';
import { addItem as addItemRequest, getItems, getOrders, updateOrderStatus } from '../../lib/api';
import ProductImage from '../../components/product-image';

type Tab = 'dashboard' | 'products' | 'orders' | 'inventory' | 'analytics';
type Toast = { id: number; kind: 'ok' | 'err'; text: string };

const ORDER_STATUSES = ['Pending', 'Approved', 'Cancelled', 'Completed'];
const PAYMENT_STATUSES = ['Unpaid', 'Paid', 'Refunded'];

async function api(path: string, opts?: RequestInit) {
  const res = await fetch(path, { cache: 'no-store', ...opts, headers: { 'Content-Type': 'application/json', ...(opts?.headers || {}) } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data?.success === false) throw new Error(data?.error || data?.message || `Request failed (${res.status})`);
  return data;
}

function Badge({ value }: { value: string }) {
  const tone = statusTone(value);
  const cls = tone === 'good' ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30'
    : tone === 'bad' ? 'bg-rose-500/15 text-rose-300 ring-rose-500/30'
    : tone === 'warn' ? 'bg-amber-500/15 text-amber-300 ring-amber-500/30'
    : 'bg-white/10 text-on-surface-variant ring-white/10';
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset ${cls}`}>{value || '—'}</span>;
}

function StatCard({ label, value, sub, icon }: { label: string; value: string; sub?: string; icon: string }) {
  return (
    <div className="bg-surface-container rounded-xl p-space-lg shadow-xl flex items-start justify-between gap-4">
      <div>
        <p className="font-label-md text-label-md uppercase text-on-surface-variant">{label}</p>
        <p className="mt-2 font-headline-md text-headline-md text-on-surface">{value}</p>
        {sub && <p className="mt-2 font-body-md text-body-md text-on-surface-variant">{sub}</p>}
      </div>
      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
    </div>
  );
}

function Empty({ text }: { text: string }) {
  return <div className="rounded-xl bg-surface-container-low p-10 text-center text-on-surface-variant font-body-md text-body-md">{text}</div>;
}
export default function AdminPage() {
  const router = useRouter();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<Tab>('dashboard');
  const [items, setItems] = useState<Product[]>([]);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [query, setQuery] = useState('');
  const [orderFilter, setOrderFilter] = useState('all');
  const [paymentFilter, setPaymentFilter] = useState('all');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [saving, setSaving] = useState(false);
  const [newItem, setNewItem] = useState({ itemId: '', name: '', price: '', stock: '', imgUrl: '' });
  const [confirm, setConfirm] = useState<{ title: string; body: string; onYes: () => void } | null>(null);
  const [mobileNav, setMobileNav] = useState(false);

  const toast = (kind: 'ok' | 'err', text: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, kind, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  };

  const load = async () => {
    setLoading(true); setErr('');
    try {
      const [its, ors] = await Promise.all([getItems(), getOrders()]);
      setItems(its.map((it: any) => ({ itemId: s(it.itemId), name: s(it.name), price: n(it.price), stock: n(it.stock), imgUrl: s(it.imgUrl) })));
      setOrders(ors.map((o: any) => ({ ...o, itemId: s(o.itemId), orderId: s(o.orderId), price: n(o.price), quantity: n(o.quantity), status: s(o.status) || 'Pending', paymentStatus: s(o.paymentStatus) || 'Unpaid', stockDeducted: o.stockDeducted })));
    } catch (e: any) {
      setErr(e.message || 'Failed to load data');
    } finally { setLoading(false); }
  };

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch('/api/admin/session', { cache: 'no-store' });
        const d = await r.json();
        if (!d.authenticated) { router.replace('/admin/login'); return; }
        setAuthed(true);
        await load();
      } catch { router.replace('/admin/login'); }
    })();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const groups = useMemo(() => groupOrders(orders as any), [orders]);
  const itemById = useMemo(() => { const m = new Map<string, Product>(); items.forEach(i => m.set(i.itemId, i)); return m; }, [items]);
  const stats = useMemo(() => {
    const totalProducts = items.length;
    const totalOrders = groups.length;
    const pending = groups.filter(g => s(g.status).toLowerCase() === 'pending').length;
    const approved = groups.filter(g => ['approved', 'completed', 'delivered'].includes(s(g.status).toLowerCase())).length;
    const lowStock = items.filter(i => n(i.stock) > 0 && n(i.stock) <= 5).length;
    const outOfStock = items.filter(i => n(i.stock) <= 0).length;
    const valid = groups.filter(g => !['cancelled', 'canceled', 'rejected'].includes(s(g.status).toLowerCase()));
    const calculatedRevenue = valid.reduce((sum, g) => sum + n(g.total), 0);
    const confirmedRevenue = valid.filter(g => s(g.paymentStatus).toLowerCase() === 'paid').reduce((sum, g) => sum + n(g.total), 0);
    const realizedRevenue = valid.filter(g => ['approved','completed','delivered'].includes(s(g.status).toLowerCase())).reduce((sum, g) => sum + n(g.total), 0);
    return { totalProducts, totalOrders, pending, approved, lowStock, outOfStock, calculatedRevenue, confirmedRevenue, realizedRevenue };
  }, [items, groups]);
  const recentOrders = useMemo(() => [...groups].reverse().slice(0, 8), [groups]);
  const filteredProducts = useMemo(() => {
    const q = query.toLowerCase().trim();
    return items.filter(i => !q || i.name.toLowerCase().includes(q) || i.itemId.toLowerCase().includes(q));
  }, [items, query]);
  const filteredOrders = useMemo(() => {
    const q = query.toLowerCase().trim();
    return groups.filter(g => {
      const ms = orderFilter === 'all' || s(g.status).toLowerCase() === orderFilter;
      const mp = paymentFilter === 'all' || s(g.paymentStatus).toLowerCase() === paymentFilter;
      const mq = !q || g.orderId.toLowerCase().includes(q) || g.rows.some((r:any) => r.itemId.toLowerCase().includes(q) || s(itemById.get(r.itemId)?.name).toLowerCase().includes(q));
      return ms && mp && mq;
    });
  }, [groups, query, orderFilter, paymentFilter, itemById]);
  const salesByProduct = useMemo(() => {
    const map = new Map<string, { name: string; qty: number; revenue: number }>();
    for (const g of groups) {
      if (['cancelled','canceled','rejected'].includes(s(g.status).toLowerCase())) continue;
      for (const r of g.rows) {
        const key = r.itemId || 'unknown';
        const cur = map.get(key) || { name: itemById.get(r.itemId)?.name || r.itemId || 'Unknown item', qty: 0, revenue: 0 };
        cur.qty += n(r.quantity); cur.revenue += n(r.price) * n(r.quantity);
        map.set(key, cur);
      }
    }
    return Array.from(map.values()).sort((a,b) => b.revenue - a.revenue).slice(0, 6);
  }, [groups, itemById]);
  const statusChart = useMemo(() => {
    const keys = ['Pending','Approved','Completed','Cancelled'];
    return keys.map(k => ({ label: k, value: groups.filter(g => s(g.status).toLowerCase() === k.toLowerCase()).length }));
  }, [groups]);

  const doLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.replace('/admin/login');
    router.refresh();
  };

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { itemId: newItem.itemId.trim(), name: newItem.name.trim(), price: Number(newItem.price), stock: Number(newItem.stock), imgUrl: newItem.imgUrl.trim() };
      if (!payload.itemId || !payload.name || !Number.isFinite(payload.price) || !Number.isFinite(payload.stock)) throw new Error('Please fill all required fields with valid values.');
      await addItemRequest(payload);
      toast('ok', `Product ${payload.itemId} saved.`);
      setNewItem({ itemId: '', name: '', price: '', stock: '', imgUrl: '' }); setShowAdd(false); await load();
    } catch (e: any) { toast('err', e.message || 'Failed to save product'); }
    finally { setSaving(false); }
  };

  const updateOrder = async (orderId: string, action: 'updateOrderStatus' | 'updatePaymentStatus', value: string) => {
    setSaving(true);
    try {
      if (action === 'updateOrderStatus') await updateOrderStatus({ orderId, status: value });
      else await api('/api/admin/orders', { method: 'POST', body: JSON.stringify({ action, orderId, paymentStatus: value }) });
      toast('ok', `Order ${orderId} updated.`); await load();
    } catch (e: any) { toast('err', e.message || 'Update failed'); }
    finally { setSaving(false); setConfirm(null); }
  };
  const askUpdate = (orderId: string, action: 'updateOrderStatus' | 'updatePaymentStatus', value: string) => {
    const label = action === 'updateOrderStatus' ? `Change order status to "${value}"` : `Change payment status to "${value}"`;
    setConfirm({ title: 'Confirm update', body: `${label} for ${orderId}? This will call the live Apps Script backend.`, onYes: () => updateOrder(orderId, action, value) });
  };

  if (authed === null) return <div className="min-h-screen bg-surface text-on-surface flex items-center justify-center">Loading admin…</div>;

  const nav = [
    { id: 'dashboard' as Tab, label: 'Dashboard', icon: 'dashboard' },
    { id: 'products' as Tab, label: 'Products', icon: 'inventory_2' },
    { id: 'orders' as Tab, label: 'Orders', icon: 'receipt_long' },
    { id: 'inventory' as Tab, label: 'Inventory', icon: 'warehouse' },
    { id: 'analytics' as Tab, label: 'Analytics', icon: 'monitoring' },
  ];
  const selectedGroup = selectedOrderId ? groups.find(g => g.orderId === selectedOrderId) : null;
  const maxSales = Math.max(1, ...salesByProduct.map(x => x.revenue));
  const maxStatus = Math.max(1, ...statusChart.map(x => x.value));

  return (
    <div className="min-h-screen bg-surface text-on-surface flex">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-surface-container-low border-r border-white/5 transform transition-transform duration-200 lg:translate-x-0 lg:static lg:flex lg:flex-col ${mobileNav ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="px-6 py-6 border-b border-white/5 flex items-center justify-between">
          <div>
            <p className="font-label-md text-label-md uppercase text-primary">Nocturne & Nectar</p>
            <h2 className="font-headline-sm text-headline-sm text-on-surface">Admin Panel</h2>
          </div>
          <button className="lg:hidden text-on-surface-variant" onClick={() => setMobileNav(false)}><span className="material-symbols-outlined">close</span></button>
        </div>
        <nav className="p-3 flex-1">
          {nav.map(n => (
            <button key={n.id} onClick={() => { setTab(n.id); setMobileNav(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 text-left transition-colors ${tab === n.id ? 'bg-primary/15 text-primary' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface'}`}>
              <span className="material-symbols-outlined text-[20px]">{n.icon}</span>
              <span className="font-label-lg text-label-lg uppercase">{n.label}</span>
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="bg-surface-container rounded-lg p-4 mb-3">
            <p className="font-label-md text-label-md uppercase text-on-surface-variant">Live backend</p>
            <p className="text-sm text-on-surface mt-1">Google Apps Script / Sheets</p>
            <p className="text-xs text-on-surface-variant mt-1">No dummy data. Actions call real API.</p>
          </div>
          <button onClick={doLogout} className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface-variant font-label-lg text-label-lg uppercase">
            <span className="material-symbols-outlined text-[18px]">logout</span> Sign out
          </button>
        </div>
      </aside>
      {mobileNav && <button className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setMobileNav(false)} aria-label="Close menu" />}

      <div className="flex-1 min-w-0">
        <header className="sticky top-0 z-20 bg-surface/85 backdrop-blur border-b border-white/5 px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-on-surface-variant" onClick={() => setMobileNav(true)}><span className="material-symbols-outlined">menu</span></button>
            <div>
              <p className="font-label-md text-label-md uppercase text-primary">{nav.find(n=>n.id===tab)?.label}</p>
              <h1 className="font-headline-sm text-headline-sm text-on-surface">Store Management</h1>
            </div>
          </div>
          <button onClick={load} disabled={loading} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface font-label-md text-label-md uppercase disabled:opacity-50">
            <span className={`material-symbols-outlined text-[18px] ${loading ? 'animate-spin' : ''}`}>refresh</span>
            <span className="hidden sm:inline">{loading ? 'Syncing' : 'Refresh'}</span>
          </button>
        </header>

        <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-6">
          {err && <div className="rounded-lg bg-rose-500/10 text-rose-200 px-4 py-3 text-sm flex items-start gap-2"><span className="material-symbols-outlined text-[18px] mt-0.5">error</span><span>{err}</span></div>}
          {tab === 'dashboard' && (<>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard label="Total products" value={String(stats.totalProducts)} sub={`${stats.outOfStock} out of stock`} icon="inventory_2" />
              <StatCard label="Total orders" value={String(stats.totalOrders)} sub={`${stats.pending} pending`} icon="receipt_long" />
              <StatCard label="Calculated revenue" value={formatPrice(stats.calculatedRevenue)} sub="Excludes cancelled/rejected" icon="payments" />
              <StatCard label="Confirmed paid revenue" value={formatPrice(stats.confirmedRevenue)} sub="Paid orders (not cancelled)" icon="verified" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard label="Pending orders" value={String(stats.pending)} icon="hourglass_top" />
              <StatCard label="Approved/completed" value={String(stats.approved)} icon="check_circle" />
              <StatCard label="Low stock products" value={String(stats.lowStock)} sub="Stock <= 5" icon="warning" />
              <StatCard label="Realized revenue" value={formatPrice(stats.realizedRevenue)} sub="Approved/completed orders" icon="trending_up" />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-surface-container rounded-xl p-space-lg shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Sales by product</h3>
                  <span className="text-xs text-on-surface-variant">From real order data</span>
                </div>
                {salesByProduct.length === 0 ? <Empty text="No order data yet." /> : (
                  <div className="space-y-4">
                    {salesByProduct.map((p) => (
                      <div key={p.name}>
                        <div className="flex items-center justify-between gap-4 text-sm mb-1.5">
                          <span className="text-on-surface truncate">{p.name}</span>
                          <span className="text-on-surface-variant shrink-0">{formatPrice(p.revenue)} · {p.qty} sold</span>
                        </div>
                        <div className="h-2 rounded-full bg-surface-container-lowest overflow-hidden">
                          <div className="h-full rounded-full bg-primary" style={{ width: `${(p.revenue / maxSales) * 100}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-surface-container rounded-xl p-space-lg shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Order status</h3>
                  <span className="text-xs text-on-surface-variant">Grouped by orderId</span>
                </div>
                <div className="space-y-4">
                  {statusChart.map((srow) => (
                    <div key={srow.label}>
                      <div className="flex items-center justify-between gap-4 text-sm mb-1.5">
                        <span className="text-on-surface">{srow.label}</span>
                        <span className="text-on-surface-variant">{srow.value}</span>
                      </div>
                      <div className="h-2 rounded-full bg-surface-container-lowest overflow-hidden">
                        <div className={`h-full rounded-full ${srow.label==='Cancelled'?'bg-rose-400':srow.label==='Pending'?'bg-amber-400':'bg-primary'}`} style={{ width: `${(srow.value / maxStatus) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-surface-container rounded-xl shadow-xl overflow-hidden">
              <div className="px-space-lg py-4 border-b border-white/5 flex items-center justify-between">
                <h3 className="font-headline-sm text-headline-sm text-on-surface">Recent orders</h3>
                <button onClick={() => setTab('orders')} className="text-primary font-label-md text-label-md uppercase">View all</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-sm">
                  <thead className="text-on-surface-variant bg-surface-container-low">
                    <tr><th className="text-left px-4 py-3 font-medium">Order</th><th className="text-left px-4 py-3 font-medium">Items</th><th className="text-left px-4 py-3 font-medium">Total</th><th className="text-left px-4 py-3 font-medium">Status</th><th className="text-left px-4 py-3 font-medium">Payment</th><th className="text-left px-4 py-3 font-medium">Stock deducted</th></tr>
                  </thead>
                  <tbody>
                    {recentOrders.length === 0 ? <tr><td colSpan={6} className="px-4 py-10 text-center text-on-surface-variant">No orders found.</td></tr> : recentOrders.map(g => (
                      <tr key={g.orderId} className="border-t border-white/5 hover:bg-white/[0.02] cursor-pointer" onClick={() => { setSelectedOrderId(g.orderId); setTab('orders'); }}>
                        <td className="px-4 py-3 text-on-surface font-medium">{g.orderId}</td>
                        <td className="px-4 py-3 text-on-surface-variant">{g.itemCount}</td>
                        <td className="px-4 py-3 text-on-surface">{formatPrice(g.total)}</td>
                        <td className="px-4 py-3"><Badge value={g.status} /></td>
                        <td className="px-4 py-3"><Badge value={g.paymentStatus} /></td>
                        <td className="px-4 py-3">{g.stockDeducted ? <span className="text-emerald-300">Yes</span> : <span className="text-on-surface-variant">No</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>)}
          {tab === 'products' && (<>
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
              <div className="flex-1 max-w-md relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name or item ID..." className="w-full bg-surface-container-lowest text-on-surface pl-10 pr-4 py-3 rounded-lg outline-none focus:bg-surface-container" />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-on-surface-variant">{filteredProducts.length} products</span>
                <button onClick={() => setShowAdd(v=>!v)} className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase hover:bg-primary-fixed">
                  <span className="material-symbols-outlined text-[18px]">{showAdd ? 'close' : 'add'}</span>{showAdd ? 'Close' : 'Add product'}
                </button>
              </div>
            </div>

            {showAdd && (
              <form onSubmit={addProduct} className="bg-surface-container rounded-xl p-space-lg shadow-xl grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Add / upsert product</h3>
                  <p className="text-sm text-on-surface-variant mt-1">Uses existing <code>addItem</code> action. If your backend upserts by itemId, this will update that row.</p>
                </div>
                <label className="flex flex-col gap-1.5"><span className="font-label-md text-label-md uppercase text-on-surface-variant">Item ID</span><input required value={newItem.itemId} onChange={e=>setNewItem({...newItem,itemId:e.target.value})} className="bg-surface-container-lowest px-4 py-3 rounded-lg outline-none" placeholder="ITEM003" /></label>
                <label className="flex flex-col gap-1.5"><span className="font-label-md text-label-md uppercase text-on-surface-variant">Name</span><input required value={newItem.name} onChange={e=>setNewItem({...newItem,name:e.target.value})} className="bg-surface-container-lowest px-4 py-3 rounded-lg outline-none" placeholder="Product name" /></label>
                <label className="flex flex-col gap-1.5"><span className="font-label-md text-label-md uppercase text-on-surface-variant">Price (INR)</span><input required type="number" min="0" step="0.01" value={newItem.price} onChange={e=>setNewItem({...newItem,price:e.target.value})} className="bg-surface-container-lowest px-4 py-3 rounded-lg outline-none" placeholder="350" /></label>
                <label className="flex flex-col gap-1.5"><span className="font-label-md text-label-md uppercase text-on-surface-variant">Stock</span><input required type="number" min="0" step="1" value={newItem.stock} onChange={e=>setNewItem({...newItem,stock:e.target.value})} className="bg-surface-container-lowest px-4 py-3 rounded-lg outline-none" placeholder="15" /></label>
                <label className="flex flex-col gap-1.5 md:col-span-2"><span className="font-label-md text-label-md uppercase text-on-surface-variant">Image URL (optional)</span><input value={newItem.imgUrl} onChange={e=>setNewItem({...newItem,imgUrl:e.target.value})} className="bg-surface-container-lowest px-4 py-3 rounded-lg outline-none" placeholder="https://..." /></label>
                <div className="md:col-span-2 flex items-center gap-3">
                  <button disabled={saving} type="submit" className="px-5 py-3 rounded-lg bg-primary text-on-primary font-label-lg text-label-lg uppercase disabled:opacity-50">{saving ? 'Saving...' : 'Save product'}</button>
                  <p className="text-xs text-on-surface-variant">Edit/delete actions are not exposed because the current Apps Script API has no update/delete item action.</p>
                </div>
              </form>
            )}

            <div className="bg-surface-container rounded-xl shadow-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-sm">
                  <thead className="text-on-surface-variant bg-surface-container-low">
                    <tr><th className="text-left px-4 py-3 font-medium">Product</th><th className="text-left px-4 py-3 font-medium">Item ID</th><th className="text-left px-4 py-3 font-medium">Price</th><th className="text-left px-4 py-3 font-medium">Stock</th><th className="text-left px-4 py-3 font-medium">Status</th></tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length === 0 ? <tr><td colSpan={5} className="px-4 py-10 text-center text-on-surface-variant">No products found.</td></tr> : filteredProducts.map(item => {
                      const low = n(item.stock) > 0 && n(item.stock) <= 5;
                      const out = n(item.stock) <= 0;
                      return (
                        <tr key={item.itemId || item.name} className="border-t border-white/5 hover:bg-white/[0.02]">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-lg bg-surface-container-lowest overflow-hidden shrink-0">
                                <ProductImage src={item.imgUrl} alt={item.name} label={item.itemId} className="w-full h-full object-cover" />
                              </div>
                              <div className="min-w-0"><p className="text-on-surface font-medium truncate">{item.name || '(unnamed)'}</p><p className="text-xs text-on-surface-variant truncate max-w-[360px]">{item.imgUrl || 'No image URL'}</p></div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-on-surface-variant font-mono text-xs">{item.itemId}</td>
                          <td className="px-4 py-3 text-on-surface">{formatPrice(n(item.price))}</td>
                          <td className="px-4 py-3 text-on-surface">{n(item.stock)}</td>
                          <td className="px-4 py-3">{out ? <Badge value="Out of stock" /> : low ? <Badge value="Low stock" /> : <Badge value="In stock" />}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>)}
          {tab === 'orders' && (<>
            <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
              <div className="flex-1 max-w-md relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search order ID or item..." className="w-full bg-surface-container-lowest text-on-surface pl-10 pr-4 py-3 rounded-lg outline-none focus:bg-surface-container" />
              </div>
              <div className="flex flex-wrap gap-3">
                <select value={orderFilter} onChange={e=>setOrderFilter(e.target.value)} className="bg-surface-container-lowest text-on-surface px-4 py-3 rounded-lg outline-none">
                  <option value="all">All statuses</option>
                  {ORDER_STATUSES.map(s => <option key={s} value={s.toLowerCase()}>{s}</option>)}
                </select>
                <select value={paymentFilter} onChange={e=>setPaymentFilter(e.target.value)} className="bg-surface-container-lowest text-on-surface px-4 py-3 rounded-lg outline-none">
                  <option value="all">All payments</option>
                  {PAYMENT_STATUSES.map(s => <option key={s} value={s.toLowerCase()}>{s}</option>)}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2 bg-surface-container rounded-xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[860px] text-sm">
                    <thead className="text-on-surface-variant bg-surface-container-low">
                      <tr><th className="text-left px-4 py-3 font-medium">Order</th><th className="text-left px-4 py-3 font-medium">Products</th><th className="text-left px-4 py-3 font-medium">Qty</th><th className="text-left px-4 py-3 font-medium">Total</th><th className="text-left px-4 py-3 font-medium">Order status</th><th className="text-left px-4 py-3 font-medium">Payment</th><th className="text-left px-4 py-3 font-medium">Action</th></tr>
                    </thead>
                    <tbody>
                      {filteredOrders.length === 0 ? <tr><td colSpan={7} className="px-4 py-10 text-center text-on-surface-variant">No orders found.</td></tr> : filteredOrders.map(g => (
                        <tr key={g.orderId} className={`border-t border-white/5 hover:bg-white/[0.02] ${selectedOrderId===g.orderId?'bg-primary/5':''}`}>
                          <td className="px-4 py-3 text-on-surface font-medium">{g.orderId}</td>
                          <td className="px-4 py-3 text-on-surface-variant">
                            <div className="max-w-[260px] truncate" title={g.rows.map((r: any) => `${itemById.get(r.itemId)?.name || r.itemId} x${r.quantity}`).join(', ')}>
                              {g.rows.map((r: any) => `${itemById.get(r.itemId)?.name || r.itemId} x${r.quantity}`).join(', ')}
                            </div>
                          </td>
                          <td className="px-4 py-3 text-on-surface-variant">{g.itemCount}</td>
                          <td className="px-4 py-3 text-on-surface">{formatPrice(g.total)}</td>
                          <td className="px-4 py-3">
                            <select value={g.status} disabled={saving} onChange={e => askUpdate(g.orderId, 'updateOrderStatus', e.target.value)} className="bg-surface-container-lowest text-on-surface px-2.5 py-2 rounded-lg outline-none text-xs">
                              {[g.status, ...ORDER_STATUSES.filter(x=>x.toLowerCase()!==s(g.status).toLowerCase())].map(st => <option key={st} value={st}>{st}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <select value={g.paymentStatus} disabled={saving} onChange={e => askUpdate(g.orderId, 'updatePaymentStatus', e.target.value)} className="bg-surface-container-lowest text-on-surface px-2.5 py-2 rounded-lg outline-none text-xs">
                              {[g.paymentStatus, ...PAYMENT_STATUSES.filter(x=>x.toLowerCase()!==s(g.paymentStatus).toLowerCase())].map(st => <option key={st} value={st}>{st}</option>)}
                            </select>
                          </td>
                          <td className="px-4 py-3"><button onClick={() => setSelectedOrderId(g.orderId)} className="text-primary font-label-md text-label-md uppercase">View</button></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-surface-container rounded-xl shadow-xl p-space-lg min-h-[220px]">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Order details</h3>
                {!selectedGroup ? <Empty text="Select an order to view details." /> : (
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-label-md text-label-md uppercase text-on-surface-variant">Order ID</p>
                        <p className="text-on-surface font-medium mt-1">{selectedGroup.orderId}</p>
                      </div>
                      <button onClick={() => setSelectedOrderId(null)} className="text-on-surface-variant hover:text-on-surface"><span className="material-symbols-outlined">close</span></button>
                    </div>
                    <div className="flex gap-2 flex-wrap"><Badge value={selectedGroup.status} /><Badge value={selectedGroup.paymentStatus} />{selectedGroup.stockDeducted ? <Badge value="Stock deducted" /> : <Badge value="Stock not deducted" />}</div>
                    {selectedGroup.rows[0] && (() => {
                      const standardFields = new Set(['orderId', 'itemId', 'price', 'quantity', 'status', 'paymentStatus', 'stockDeducted']);
                      const details = Object.entries(selectedGroup.rows[0]).filter(([key, value]) => !standardFields.has(key) && (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') && String(value).trim());
                      return details.length ? <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-lg bg-surface-container-low p-3">{details.map(([key, value]) => <div key={key}><dt className="text-xs text-on-surface-variant">{key}</dt><dd className="mt-1 text-sm text-on-surface break-words">{String(value)}</dd></div>)}</dl> : null;
                    })()}
                    <div className="space-y-3">
                      {selectedGroup.rows.map((r: any, idx: number) => {
                        const p = itemById.get(r.itemId);
                        return (
                          <div key={idx} className="flex items-center gap-3 bg-surface-container-low rounded-lg p-3">
                            <div className="w-12 h-12 rounded bg-surface-container-lowest overflow-hidden shrink-0">
                              <ProductImage src={p?.imgUrl} alt={p?.name || r.itemId} label={r.itemId} className="w-full h-full object-cover" />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-on-surface text-sm font-medium truncate">{p?.name || r.itemId}</p>
                              <p className="text-xs text-on-surface-variant">{r.itemId} · Qty {r.quantity} · {formatPrice(r.price)}</p>
                            </div>
                            <div className="text-sm text-on-surface">{formatPrice(n(r.price)*n(r.quantity))}</div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="border-t border-white/10 pt-3 flex items-center justify-between">
                      <span className="text-on-surface-variant">Total</span>
                      <span className="font-price-display text-price-display text-primary">{formatPrice(selectedGroup.total)}</span>
                    </div>
                    <p className="text-xs text-on-surface-variant">Status/payment updates call the live Apps Script backend and refresh data.</p>
                  </div>
                )}
              </div>
            </div>
          </>)}
          {tab === 'inventory' && (<>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard label="In stock" value={String(items.filter(i=>n(i.stock)>5).length)} icon="check_circle" />
              <StatCard label="Low stock (<=5)" value={String(stats.lowStock)} icon="warning" />
              <StatCard label="Out of stock" value={String(stats.outOfStock)} icon="cancel" />
            </div>
            <div className="bg-surface-container rounded-xl shadow-xl overflow-hidden">
              <div className="px-space-lg py-4 border-b border-white/5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Inventory status</h3>
                  <p className="text-sm text-on-surface-variant mt-1">Stock values come from live <code>getItems</code>. "Stock deducted" comes from live <code>getOrders</code>.</p>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-sm">
                  <thead className="text-on-surface-variant bg-surface-container-low">
                    <tr><th className="text-left px-4 py-3 font-medium">Product</th><th className="text-left px-4 py-3 font-medium">Item ID</th><th className="text-left px-4 py-3 font-medium">Available stock</th><th className="text-left px-4 py-3 font-medium">Inventory state</th><th className="text-left px-4 py-3 font-medium">Deducted in orders</th></tr>
                  </thead>
                  <tbody>
                    {items.length === 0 ? <tr><td colSpan={5} className="px-4 py-10 text-center text-on-surface-variant">No inventory data.</td></tr> : items.map(item => {
                      const stock = n(item.stock);
                      const deducted = groups.filter(g => g.rows.some((r:any) => r.itemId === item.itemId && r.stockDeducted)).length;
                      return (
                        <tr key={item.itemId} className="border-t border-white/5">
                          <td className="px-4 py-3 text-on-surface">{item.name}</td>
                          <td className="px-4 py-3 text-on-surface-variant font-mono text-xs">{item.itemId}</td>
                          <td className={`px-4 py-3 font-medium ${stock <= 0 ? 'text-rose-300' : stock <= 5 ? 'text-amber-300' : 'text-emerald-300'}`}>{stock}</td>
                          <td className="px-4 py-3">{stock <= 0 ? <Badge value="Out of stock" /> : stock <= 5 ? <Badge value="Low stock" /> : <Badge value="Healthy" />}</td>
                          <td className="px-4 py-3 text-on-surface-variant">{deducted} order(s)</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 text-sm text-amber-100">
              <p className="font-medium">Stock rule (preserved)</p>
              <p className="mt-1 text-amber-100/90">Your Apps Script should deduct stock only when an order becomes Approved, prevent duplicate deductions, restore stock when an approved order is cancelled, prevent negative stock, and use <code>LockService</code>. See “Apps Script changes required” in the handoff notes below.</p>
            </div>
          </>)}

          {tab === 'analytics' && (<>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <StatCard label="Calculated revenue" value={formatPrice(stats.calculatedRevenue)} sub="All non-cancelled orders" icon="calculate" />
              <StatCard label="Confirmed paid revenue" value={formatPrice(stats.confirmedRevenue)} sub="Payment status = Paid" icon="verified" />
              <StatCard label="Pending orders" value={String(stats.pending)} icon="hourglass_top" />
              <StatCard label="Cancelled/rejected" value={String(groups.filter(g=>['cancelled','canceled','rejected'].includes(s(g.status).toLowerCase())).length)} icon="block" />
            </div>
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <div className="bg-surface-container rounded-xl p-space-lg shadow-xl">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Revenue by product (non-cancelled)</h3>
                {salesByProduct.length === 0 ? <Empty text="No sales data." /> : (
                  <div className="space-y-4">
                    {salesByProduct.map(p => (
                      <div key={p.name}>
                        <div className="flex items-center justify-between gap-4 text-sm mb-1.5"><span className="text-on-surface truncate">{p.name}</span><span className="text-on-surface-variant shrink-0">{formatPrice(p.revenue)}</span></div>
                        <div className="h-2 rounded-full bg-surface-container-lowest overflow-hidden"><div className="h-full bg-primary rounded-full" style={{ width: `${(p.revenue/maxSales)*100}%` }} /></div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
              <div className="bg-surface-container rounded-xl p-space-lg shadow-xl">
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-4">Order breakdown</h3>
                <div className="space-y-3">
                  {statusChart.map(srow => (
                    <div key={srow.label} className="flex items-center justify-between gap-4 bg-surface-container-low rounded-lg px-4 py-3">
                      <div className="flex items-center gap-3"><Badge value={srow.label} /><span className="text-sm text-on-surface-variant">orders</span></div>
                      <span className="text-on-surface font-medium">{srow.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-white/10 text-sm text-on-surface-variant space-y-2">
                  <p><span className="text-on-surface">Calculated revenue</span> includes Pending/Approved/Completed orders and excludes Cancelled/Rejected.</p>
                  <p><span className="text-on-surface">Confirmed paid revenue</span> includes only orders with Payment Status = Paid (and not cancelled/rejected).</p>
                </div>
              </div>
            </div>
          </>)}
        </main>
      </div>

      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <button className="absolute inset-0 bg-black/60" aria-label="Close" onClick={() => setConfirm(null)} />
          <div className="relative w-full max-w-md bg-surface-container rounded-xl p-6 shadow-2xl border border-white/10">
            <h3 className="font-headline-sm text-headline-sm text-on-surface">{confirm.title}</h3>
            <p className="mt-2 text-sm text-on-surface-variant">{confirm.body}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={() => setConfirm(null)} className="px-4 py-2.5 rounded-lg bg-surface-container-high text-on-surface font-label-md text-label-md uppercase">Cancel</button>
              <button onClick={confirm.onYes} className="px-4 py-2.5 rounded-lg bg-primary text-on-primary font-label-md text-label-md uppercase">Confirm</button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-4 right-4 z-50 space-y-2 w-[min(360px,calc(100vw-2rem))]">
        {toasts.map(t => (
          <div key={t.id} className={`rounded-lg px-4 py-3 shadow-xl text-sm border ${t.kind === 'ok' ? 'bg-emerald-500/15 text-emerald-100 border-emerald-500/20' : 'bg-rose-500/15 text-rose-100 border-rose-500/20'}`}>
            {t.text}
          </div>
        ))}
      </div>
    </div>
  );
}
