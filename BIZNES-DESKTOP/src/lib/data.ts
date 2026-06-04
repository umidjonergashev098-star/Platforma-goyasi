import { api } from "./api";
import {
  customerSegments,
  customers as mockCustomers,
  employees as mockEmployees,
  kpis as mockKpis,
  notifications as mockNotifications,
  products as mockProducts,
  promotions as mockPromotions,
  recentActivity as mockActivity,
  revenueSeries as mockRevenue,
  type Activity,
  type Customer,
  type Employee,
  type Product,
  type Promotion,
  type RevenuePoint,
} from "@/data/mock";

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  unread: boolean;
}

export interface Overview {
  kpis: { todayVisits: number; weeklyRevenue: number; activeCustomers: number; activePromotions: number };
  revenueSeries: RevenuePoint[];
  recentActivity: Activity[];
  notifications: NotificationItem[];
}

export interface Segment {
  name: string;
  value: number;
  color: string;
}

export interface Statistics {
  segments: Segment[];
  payments: Segment[];
}

// ───────────────────────── Mock fallbacklar ─────────────────────────

export const mock = {
  overview: {
    kpis: mockKpis,
    revenueSeries: mockRevenue,
    recentActivity: mockActivity,
    notifications: mockNotifications,
  } as Overview,
  customers: mockCustomers,
  products: mockProducts,
  employees: mockEmployees,
  promotions: mockPromotions,
  statistics: {
    segments: customerSegments,
    payments: [
      { name: "Naqd", value: 45, color: "#4CAF50" },
      { name: "Karta", value: 40, color: "#2196F3" },
      { name: "QR", value: 15, color: "#C9A84C" },
    ],
  } as Statistics,
};

// ───────────────────────── Real API chaqiruvlari ─────────────────────────

export const businessApi = {
  overview: () => api.get<Overview>("/business-admin/overview"),
  customers: () => api.get<Customer[]>("/business-admin/customers"),
  statistics: () => api.get<Statistics>("/business-admin/statistics"),

  products: () => api.get<Product[]>("/business-admin/products"),
  createProduct: (body: {
    name: string;
    price: number;
    costPrice?: number;
    unit?: string;
    category?: string;
    barcode?: string;
    sku?: string;
    size?: string;
    color?: string;
    stock?: number;
    minStock?: number;
  }) => api.post<{ success: boolean; id: string }>("/business-admin/products", body),
  deleteProduct: (id: string) => api.del<{ success: boolean }>(`/business-admin/products/${id}`),

  employees: () => api.get<Employee[]>("/business-admin/employees"),
  createEmployee: (body: { name: string; phone: string; role: string }) =>
    api.post<{ success: boolean; id: string }>("/business-admin/employees", body),

  promotions: () => api.get<Promotion[]>("/business-admin/promotions"),
  createPromotion: (body: {
    title: string;
    type: string;
    discountPct: number;
    description?: string;
  }) => api.post<{ success: boolean; id: string }>("/business-admin/promotions", body),
};

// ───────────────────────── Label yordamchilari ─────────────────────────

export function roleLabel(role: string): string {
  const map: Record<string, string> = {
    OWNER: "Egasi",
    MANAGER: "Menejer",
    CASHIER: "Kassir",
    ACCOUNTANT: "Buxgalter",
    PRICER: "Narxlovchi",
  };
  return map[role] ?? role;
}

export function promoTypeLabel(type: string): string {
  const map: Record<string, string> = {
    DISCOUNT: "Chegirma",
    GIFT: "Sovg'a",
    CASHBACK: "Cashback",
    BONUS: "Bonus",
  };
  return map[type] ?? type;
}


// ───────────────────────── POS (Kassa) ─────────────────────────

export interface PosProduct {
  id: string;
  name: string;
  price: number;
  category: string;
  barcode?: string;
  stock?: number;
}

export interface ReceiptLine {
  name: string;
  qty: number;
  price: number;
  total: number;
}

export interface PosReceipt {
  transactionId: string;
  lines: ReceiptLine[];
  subtotal: number;
  discountPercent: number;
  discount: number;
  total: number;
  paymentType: string;
  customer: { name: string; phone: string };
}

export interface PosSession {
  business: { id: string; name: string; discountPercent: number };
  today: { count: number; total: number };
}

export const posApi = {
  session: () => api.get<PosSession>("/pos/session"),
  products: () => api.get<PosProduct[]>("/pos/products"),
  checkout: (body: {
    qrHash: string;
    items: { productId: string; qty: number }[];
    paymentType: string;
  }) => api.post<PosReceipt>("/pos/checkout", body),
};

export const posMock = {
  session: {
    business: { id: "mock", name: "Caffe Mocco", discountPercent: 25 },
    today: { count: 12, total: 1_240_000 },
  } as PosSession,
  products: mockProducts
    .filter((p) => p.active)
    .map((p) => ({ id: p.id, name: p.name, price: p.price, category: p.category })) as PosProduct[],
};
