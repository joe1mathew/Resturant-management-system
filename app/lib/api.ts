import type { CreateOrderInput, MutationResponse, OrdersResponse, Product, ProductsResponse } from './types';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(path, { cache: 'no-store', ...init, headers: { ...(init?.body ? { 'Content-Type': 'application/json' } : {}), ...init?.headers } });
  } catch {
    throw new Error('Could not reach the website API. Check your connection and try again.');
  }

  const text = await response.text();
  let data: any;
  try { data = text ? JSON.parse(text) : {}; }
  catch { throw new Error('The API returned an invalid response. Please try again.'); }
  if (!response.ok || data?.success === false) {
    throw new Error(String(data?.error || data?.message || `Request failed (${response.status}).`));
  }
  return data as T;
}

export async function getItems() {
  const data = await request<ProductsResponse | Product[]>('/api/items');
  if (Array.isArray(data)) return data;
  return Array.isArray(data.items) ? data.items : [];
}

export async function getOrders() {
  const data = await request<OrdersResponse | Record<string, unknown>[]>('/api/orders');
  if (Array.isArray(data)) return data;
  const orders = (data as OrdersResponse).orders;
  return Array.isArray(orders) ? orders : [];
}

export function addItem(data: Omit<Product, 'price' | 'stock'> & { price: number; stock: number }) {
  return request<MutationResponse>('/api/admin/items', { method: 'POST', body: JSON.stringify(data) });
}

export function createOrder(data: CreateOrderInput) {
  return request<MutationResponse>('/api/orders', { method: 'POST', body: JSON.stringify(data) });
}

export function updateOrderStatus(data: { orderId: string; status: string }) {
  return request<MutationResponse>('/api/admin/orders', { method: 'POST', body: JSON.stringify({ action: 'updateOrderStatus', ...data }) });
}
