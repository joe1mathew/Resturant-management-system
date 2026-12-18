export type Product = {
  itemId: string;
  name: string;
  price: number;
  stock: number;
  imgUrl: string;
};

export type OrderRow = {
  itemId: string;
  orderId: string;
  price: number;
  quantity: number;
  status: string;
  paymentStatus: string;
  stockDeducted: boolean | string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  address?: string;
  [field: string]: unknown;
};

export type ProductsResponse = { success: boolean; items?: Product[]; error?: string; message?: string };
export type OrdersResponse = { success: boolean; orders?: OrderRow[]; error?: string; message?: string };
export type MutationResponse = { success: boolean; error?: string; message?: string; [k: string]: unknown };

export type OrderGroup = {
  orderId: string;
  rows: OrderRow[];
  total: number;
  itemCount: number;
  status: string;
  paymentStatus: string;
  stockDeducted: boolean;
};

export type CreateOrderItem = { itemId: string; quantity: number; price: number };
export type CreateOrderInput = { orderId: string; items: CreateOrderItem[] };
