import { api } from "./api";

export type ProductUnit = "PIECE" | "KG" | "GRAM" | "LITER" | "PACK" | "METER" | "PORTION";
export type BusinessTypeCode =
  | "GROCERY"
  | "CAFE_RESTAURANT"
  | "CLOTHING"
  | "PHARMACY"
  | "ELECTRONICS"
  | "BEAUTY"
  | "FITNESS"
  | "BAKERY"
  | "AUTO"
  | "HOTEL"
  | "EDUCATION"
  | "ENTERTAINMENT"
  | "SERVICE"
  | "GENERAL";

export interface BusinessFeatures {
  receiving: boolean;
  writeoff: boolean;
  weight: boolean;
  barcode: boolean;
  expiry: boolean;
  sizeColor: boolean;
  production: boolean;
  booking: boolean;
  warranty: boolean;
}

export interface BusinessConfig {
  type: BusinessTypeCode;
  label: string;
  units: ProductUnit[];
  features: BusinessFeatures;
  catalogTerm: string;
}

export interface StockItem {
  id: string;
  name: string;
  unit: ProductUnit;
  category: string;
  barcode: string;
  sku: string;
  size: string;
  color: string;
  price: number;
  costPrice: number;
  stock: number;
  minStock: number;
  lowStock: boolean;
  stockValue: number;
}

export interface Movement {
  id: string;
  productName: string;
  unit: ProductUnit;
  type: string;
  qty: number;
  costPrice: number;
  reason: string;
  supplier: string;
  createdAt: string;
}

export interface Supplier {
  id: string;
  name: string;
  phone?: string;
  note?: string;
}

// ───────────────────────── Label yordamchilari ─────────────────────────

export function unitLabel(unit: string): string {
  const map: Record<string, string> = {
    PIECE: "dona",
    KG: "kg",
    GRAM: "g",
    LITER: "litr",
    PACK: "pachka",
    METER: "m",
    PORTION: "porsiya",
  };
  return map[unit] ?? unit;
}

export function movementTypeLabel(type: string): { label: string; tone: "success" | "danger" | "info" | "muted" | "gold" } {
  const map: Record<string, { label: string; tone: "success" | "danger" | "info" | "muted" | "gold" }> = {
    RECEIVING: { label: "Prixod (kirim)", tone: "success" },
    SALE: { label: "Sotuv", tone: "info" },
    WRITEOFF: { label: "Spisaniye", tone: "danger" },
    ADJUSTMENT: { label: "Korrektirovka", tone: "gold" },
    TRANSFER: { label: "Ko'chirish", tone: "muted" },
    PRODUCTION: { label: "Razdelka", tone: "gold" },
  };
  return map[type] ?? { label: type, tone: "muted" };
}

// Backend getBusinessConfig bilan bir xil mantiq (mock rejim uchun)
export function getBusinessConfigClient(type: BusinessTypeCode): BusinessConfig {
  const f = (o: Partial<BusinessFeatures>): BusinessFeatures => ({
    receiving: false,
    writeoff: false,
    weight: false,
    barcode: false,
    expiry: false,
    sizeColor: false,
    production: false,
    booking: false,
    warranty: false,
    ...o,
  });
  switch (type) {
    case "GROCERY":
      return { type, label: "Oziq-ovqat do'koni", units: ["PIECE", "KG", "GRAM", "PACK", "LITER"], features: f({ receiving: true, writeoff: true, weight: true, barcode: true, expiry: true }), catalogTerm: "Mahsulot" };
    case "BAKERY":
      return { type, label: "Novvoyxona / Qandolat", units: ["PIECE", "KG", "GRAM", "PACK"], features: f({ receiving: true, writeoff: true, weight: true, expiry: true, production: true }), catalogTerm: "Mahsulot" };
    case "CAFE_RESTAURANT":
      return { type, label: "Kafe / Restoran", units: ["PORTION", "PIECE", "KG", "LITER"], features: f({ receiving: true, writeoff: true, weight: true, expiry: true, production: true, booking: true }), catalogTerm: "Taom" };
    case "CLOTHING":
      return { type, label: "Kiyim-kechak do'koni", units: ["PIECE"], features: f({ receiving: true, writeoff: true, barcode: true, sizeColor: true }), catalogTerm: "Mahsulot" };
    case "PHARMACY":
      return { type, label: "Dorixona", units: ["PIECE", "PACK"], features: f({ receiving: true, writeoff: true, barcode: true, expiry: true }), catalogTerm: "Dori" };
    case "ELECTRONICS":
      return { type, label: "Elektronika / Texnika", units: ["PIECE"], features: f({ receiving: true, writeoff: true, barcode: true, warranty: true }), catalogTerm: "Mahsulot" };
    case "AUTO":
      return { type, label: "Avto ehtiyot qism / xizmat", units: ["PIECE", "LITER"], features: f({ receiving: true, writeoff: true, barcode: true, warranty: true, booking: true }), catalogTerm: "Mahsulot / Xizmat" };
    case "BEAUTY":
      return { type, label: "Go'zallik / Salon", units: ["PIECE", "PORTION"], features: f({ booking: true, writeoff: true }), catalogTerm: "Xizmat" };
    case "FITNESS":
      return { type, label: "Fitnes / Sport", units: ["PIECE", "PORTION"], features: f({ booking: true }), catalogTerm: "Abonement / Xizmat" };
    case "HOTEL":
      return { type, label: "Mehmonxona", units: ["PIECE"], features: f({ booking: true }), catalogTerm: "Xona / Xizmat" };
    case "EDUCATION":
      return { type, label: "Ta'lim / Kurs", units: ["PIECE"], features: f({ booking: true }), catalogTerm: "Kurs" };
    case "ENTERTAINMENT":
      return { type, label: "Ko'ngilochar", units: ["PIECE"], features: f({ booking: true }), catalogTerm: "Xizmat / Chipta" };
    case "SERVICE":
      return { type, label: "Xizmat", units: ["PIECE", "PORTION"], features: f({ booking: true }), catalogTerm: "Xizmat" };
    default:
      return { type: "GENERAL", label: "Universal", units: ["PIECE", "KG", "PACK", "LITER", "PORTION"], features: f({ receiving: true, writeoff: true, weight: true, barcode: true }), catalogTerm: "Mahsulot / Xizmat" };
  }
}

// ───────────────────────── API ─────────────────────────

export const inventoryApi = {
  config: () => api.get<BusinessConfig>("/inventory/config"),
  stock: () => api.get<StockItem[]>("/inventory/stock"),
  movements: () => api.get<Movement[]>("/inventory/movements"),
  suppliers: () => api.get<Supplier[]>("/inventory/suppliers"),
  receiving: (body: { supplierId?: string; items: { productId: string; qty: number; costPrice?: number }[] }) =>
    api.post<{ success: boolean }>("/inventory/receiving", body),
  writeoff: (body: { reason: string; items: { productId: string; qty: number }[] }) =>
    api.post<{ success: boolean }>("/inventory/writeoff", body),
};

// ───────────────────────── Mock (demo / Pages rejimi) ─────────────────────────
// Oziq-ovqat do'koni — kg/dona/litr/pachka funksiyalarini ko'rsatish uchun

export const inventoryMock = {
  config: getBusinessConfigClient("GROCERY"),
  stock: [
    { id: "s1", name: "Olma", unit: "KG", category: "Mevalar", barcode: "2000001", sku: "", size: "", color: "", price: 18000, costPrice: 12000, stock: 45.5, minStock: 10, lowStock: false, stockValue: 546000 },
    { id: "s2", name: "Non", unit: "PIECE", category: "Nonbop", barcode: "2000002", sku: "", size: "", color: "", price: 4000, costPrice: 2500, stock: 8, minStock: 20, lowStock: true, stockValue: 20000 },
    { id: "s3", name: "Sut 1L", unit: "LITER", category: "Sut mahsulotlari", barcode: "2000003", sku: "", size: "", color: "", price: 12000, costPrice: 9000, stock: 60, minStock: 15, lowStock: false, stockValue: 540000 },
    { id: "s4", name: "Shakar", unit: "KG", category: "Bakaleya", barcode: "2000004", sku: "", size: "", color: "", price: 13000, costPrice: 10000, stock: 80, minStock: 20, lowStock: false, stockValue: 800000 },
    { id: "s5", name: "Tuxum (10 dona)", unit: "PACK", category: "Sut mahsulotlari", barcode: "2000005", sku: "", size: "", color: "", price: 16000, costPrice: 12000, stock: 35, minStock: 10, lowStock: false, stockValue: 420000 },
  ] as StockItem[],
  movements: [
    { id: "m1", productName: "Olma", unit: "KG", type: "RECEIVING", qty: 45.5, costPrice: 12000, reason: "", supplier: "Oziq-ovqat Baza", createdAt: new Date().toISOString() },
    { id: "m2", productName: "Non", unit: "PIECE", type: "WRITEOFF", qty: -5, costPrice: 0, reason: "Qotib qolgan", supplier: "", createdAt: new Date(Date.now() - 3600_000).toISOString() },
    { id: "m3", productName: "Sut 1L", unit: "LITER", type: "RECEIVING", qty: 60, costPrice: 9000, reason: "", supplier: "Oziq-ovqat Baza", createdAt: new Date(Date.now() - 86_400_000).toISOString() },
    { id: "m4", productName: "Shakar", unit: "KG", type: "ADJUSTMENT", qty: -1.5, costPrice: 0, reason: "Inventarizatsiya", supplier: "", createdAt: new Date(Date.now() - 2 * 86_400_000).toISOString() },
  ] as Movement[],
  suppliers: [
    { id: "sup1", name: "Oziq-ovqat Baza", phone: "+998 90 100 20 30" },
    { id: "sup2", name: "Sut Kombinati", phone: "+998 91 200 30 40" },
  ] as Supplier[],
};
