// Demo (mock) ma'lumotlar — backend ulanmaguncha dashboardni to'liq ko'rsatish uchun.

export interface RevenuePoint {
  label: string;
  revenue: number;
  visits: number;
}

export interface Activity {
  id: string;
  customer: string;
  amount: number;
  discount: number;
  paymentType: "Naqd" | "Karta" | "QR";
  time: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  visits: number;
  totalSpent: number;
  lastVisit: string;
  segment: "VIP" | "Muntazam" | "Yangi" | "Uxlayotgan";
}

export type PromotionStatus = "active" | "pending" | "rejected" | "ended";

export interface Promotion {
  id: string;
  title: string;
  type: string;
  discountPct: number;
  status: PromotionStatus;
  period: string;
  rejectReason?: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  barcode: string;
  stock: number;
  category: string;
  active: boolean;
}

export interface Employee {
  id: string;
  name: string;
  phone: string;
  role: "Kassir" | "Menejer" | "Buxgalter" | "Narxlovchi";
  active: boolean;
}

export const businessProfile = {
  name: "Caffe Mocco",
  category: "Kafe va Restoran",
  plan: "Pro",
  address: "Toshkent sh., Amir Temur ko'chasi 12",
};

export const kpis = {
  todayVisits: 84,
  weeklyRevenue: 12_450_000,
  activeCustomers: 1_240,
  activePromotions: 3,
};

export const revenueSeries: RevenuePoint[] = [
  { label: "Du", revenue: 1_650_000, visits: 62 },
  { label: "Se", revenue: 1_920_000, visits: 71 },
  { label: "Ch", revenue: 1_480_000, visits: 58 },
  { label: "Pa", revenue: 2_240_000, visits: 88 },
  { label: "Ju", revenue: 2_780_000, visits: 102 },
  { label: "Sh", revenue: 3_120_000, visits: 119 },
  { label: "Ya", revenue: 2_460_000, visits: 84 },
];

export const recentActivity: Activity[] = [
  { id: "t1", customer: "Aziz Karimov", amount: 45_000, discount: 13_500, paymentType: "Karta", time: "14:20" },
  { id: "t2", customer: "Dilnoza R.", amount: 78_000, discount: 23_400, paymentType: "Naqd", time: "13:58" },
  { id: "t3", customer: "Sardor M.", amount: 32_000, discount: 8_000, paymentType: "QR", time: "13:30" },
  { id: "t4", customer: "Kamola T.", amount: 120_000, discount: 24_000, paymentType: "Karta", time: "12:45" },
  { id: "t5", customer: "Jasur X.", amount: 56_000, discount: 14_000, paymentType: "Naqd", time: "12:10" },
];

export const customers: Customer[] = [
  { id: "c1", name: "Aziz Karimov", phone: "+998 90 123 45 67", visits: 47, totalSpent: 2_340_000, lastVisit: "Bugun", segment: "VIP" },
  { id: "c2", name: "Dilnoza Rahimova", phone: "+998 91 222 33 44", visits: 23, totalSpent: 980_000, lastVisit: "Kecha", segment: "Muntazam" },
  { id: "c3", name: "Sardor Maxmudov", phone: "+998 93 555 66 77", visits: 5, totalSpent: 210_000, lastVisit: "3 kun oldin", segment: "Yangi" },
  { id: "c4", name: "Kamola Tosheva", phone: "+998 94 111 22 33", visits: 31, totalSpent: 1_560_000, lastVisit: "Bugun", segment: "VIP" },
  { id: "c5", name: "Jasur Xolmatov", phone: "+998 97 888 99 00", visits: 12, totalSpent: 540_000, lastVisit: "1 hafta oldin", segment: "Uxlayotgan" },
];

export const promotions: Promotion[] = [
  { id: "p1", title: "Ikkinchi qahva sovg'a", type: "Sovg'a", discountPct: 50, status: "active", period: "01.06 – 30.06" },
  { id: "p2", title: "Nonushta menyusiga 20%", type: "Chegirma", discountPct: 20, status: "pending", period: "10.06 – 10.07" },
  { id: "p3", title: "Tavalludingiz bilan -30%", type: "Chegirma", discountPct: 30, status: "rejected", period: "05.06 – 05.07", rejectReason: "Rasm sifati past — yangilang" },
  { id: "p4", title: "Bahorgi aksiya", type: "Cashback", discountPct: 15, status: "ended", period: "01.03 – 31.03" },
];

export const products: Product[] = [
  { id: "pr1", name: "Kapuchino", price: 28_000, barcode: "4780001", stock: 999, category: "Ichimliklar", active: true },
  { id: "pr2", name: "Latte", price: 30_000, barcode: "4780002", stock: 999, category: "Ichimliklar", active: true },
  { id: "pr3", name: "Tiramisu", price: 42_000, barcode: "4780003", stock: 24, category: "Shirinliklar", active: true },
  { id: "pr4", name: "Klub sendvich", price: 55_000, barcode: "4780004", stock: 18, category: "Taomlar", active: true },
  { id: "pr5", name: "Fresh apelsin", price: 35_000, barcode: "4780005", stock: 0, category: "Ichimliklar", active: false },
];

export const employees: Employee[] = [
  { id: "e1", name: "Nodira Yusupova", phone: "+998 90 777 11 22", role: "Menejer", active: true },
  { id: "e2", name: "Bekzod Aliyev", phone: "+998 93 444 55 66", role: "Kassir", active: true },
  { id: "e3", name: "Malika Sobirova", phone: "+998 94 333 22 11", role: "Kassir", active: true },
  { id: "e4", name: "Rustam Qodirov", phone: "+998 97 222 88 99", role: "Buxgalter", active: false },
];

export const notifications = [
  { id: "n1", title: "Yangi aksiya tasdiqlandi", body: "‘Ikkinchi qahva sovg‘a’ aksiyasi faollashtirildi.", time: "5 daqiqa oldin", unread: true },
  { id: "n2", title: "Yangi sharh", body: "Aziz Karimov 5 yulduz qoldirdi.", time: "1 soat oldin", unread: true },
  { id: "n3", title: "Tarif muddati", body: "Pro tarifingiz 9 kundan keyin tugaydi.", time: "Kecha", unread: false },
];

export const topProducts = [
  { name: "Kapuchino", value: 320 },
  { name: "Latte", value: 280 },
  { name: "Tiramisu", value: 190 },
  { name: "Klub sendvich", value: 140 },
  { name: "Fresh apelsin", value: 90 },
];

export const customerSegments = [
  { name: "VIP", value: 18, color: "#C9A84C" },
  { name: "Muntazam", value: 42, color: "#2196F3" },
  { name: "Yangi", value: 28, color: "#4CAF50" },
  { name: "Uxlayotgan", value: 12, color: "#9E9E9E" },
];
