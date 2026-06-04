// ERP modullari uchun boy demo (mock) ma'lumotlar — "voooov" effekti uchun.
// Hammasi statik; backend ulanganda real API bilan almashtiriladi.

// ───────────────────────── Savdo ─────────────────────────
export const salesByDay = [
  { label: "Du", revenue: 1_650_000, visits: 62 },
  { label: "Se", revenue: 1_920_000, visits: 71 },
  { label: "Ch", revenue: 1_480_000, visits: 58 },
  { label: "Pa", revenue: 2_240_000, visits: 88 },
  { label: "Ju", revenue: 2_780_000, visits: 102 },
  { label: "Sh", revenue: 3_120_000, visits: 119 },
  { label: "Ya", revenue: 2_460_000, visits: 84 },
];

export const recentSales = [
  { id: "#10241", time: "14:20", cashier: "Bekzod", items: 4, total: 142_000, pay: "Karta" },
  { id: "#10240", time: "14:02", cashier: "Malika", items: 2, total: 58_000, pay: "Naqd" },
  { id: "#10239", time: "13:45", cashier: "Bekzod", items: 7, total: 263_000, pay: "QR" },
  { id: "#10238", time: "13:21", cashier: "Malika", items: 1, total: 30_000, pay: "Naqd" },
  { id: "#10237", time: "12:58", cashier: "Bekzod", items: 5, total: 187_000, pay: "Karta" },
];

export const shifts = [
  { id: "s-204", cashier: "Bekzod Aliyev", open: "Bugun 08:02", close: "—", sales: 38, revenue: 4_120_000, cash: 1_540_000, card: 2_580_000, status: "open" },
  { id: "s-203", cashier: "Malika Sobirova", open: "Kecha 08:00", close: "Kecha 21:10", sales: 64, revenue: 6_870_000, cash: 2_900_000, card: 3_970_000, status: "closed" },
  { id: "s-202", cashier: "Bekzod Aliyev", open: "01.06 08:05", close: "01.06 21:00", sales: 57, revenue: 5_980_000, cash: 2_410_000, card: 3_570_000, status: "closed" },
];

// ───────────────────────── Inventarizatsiya ─────────────────────────
export const stocktakes = [
  { id: "INV-014", date: "Bugun", responsible: "Nodira", items: 124, diff: -3, status: "draft" },
  { id: "INV-013", date: "01.06.2026", responsible: "Nodira", items: 120, diff: +2, status: "done" },
  { id: "INV-012", date: "20.05.2026", responsible: "Bekzod", items: 118, diff: -5, status: "done" },
];

export const stocktakeLines = [
  { name: "Olma", unit: "kg", system: 45.5, real: 44.0, diff: -1.5 },
  { name: "Non", unit: "dona", system: 120, real: 120, diff: 0 },
  { name: "Sut 1L", unit: "litr", system: 60, real: 58, diff: -2 },
  { name: "Shakar", unit: "kg", system: 80, real: 81, diff: +1 },
];

// ───────────────────────── Xaridlar / Yetkazuvchilar ─────────────────────────
export const suppliers = [
  { id: "sup1", name: "Oziq-ovqat Baza", phone: "+998 90 100 20 30", debt: 4_200_000, orders: 23 },
  { id: "sup2", name: "Sut Kombinati", phone: "+998 91 200 30 40", debt: 0, orders: 14 },
  { id: "sup3", name: "Coffee Import LLC", phone: "+998 93 300 40 50", debt: 1_800_000, orders: 9 },
];

export const purchases = [
  { id: "PO-088", date: "Bugun", supplier: "Oziq-ovqat Baza", items: 12, total: 8_400_000, status: "Qabul qilingan" },
  { id: "PO-087", date: "Kecha", supplier: "Coffee Import LLC", total: 1_800_000, items: 1, status: "To'lov kutilmoqda" },
  { id: "PO-086", date: "30.05.2026", supplier: "Sut Kombinati", total: 3_200_000, items: 6, status: "Qabul qilingan" },
];

// ───────────────────────── Texnologik karta (kalkulyatsiya) ─────────────────────────
export const recipes = [
  {
    id: "r1",
    name: "Kapuchino",
    output: "1 porsiya",
    cost: 8_900,
    price: 28_000,
    ingredients: [
      { name: "Qahva doni", qty: "18 g", cost: 1_620 },
      { name: "Sut", qty: "150 ml", cost: 1_800 },
      { name: "Stakan + qopqoq", qty: "1 dona", cost: 900 },
      { name: "Shakar", qty: "10 g", cost: 130 },
    ],
  },
  {
    id: "r2",
    name: "Klub sendvich",
    output: "1 porsiya",
    cost: 24_500,
    price: 55_000,
    ingredients: [
      { name: "Non (tost)", qty: "3 dona", cost: 4_500 },
      { name: "Tovuq filesi", qty: "120 g", cost: 12_000 },
      { name: "Pomidor/salat", qty: "60 g", cost: 3_000 },
      { name: "Sous", qty: "30 g", cost: 5_000 },
    ],
  },
];

// ───────────────────────── Moliya ─────────────────────────
export const cashflow = [
  { label: "Yan", revenue: 38_000_000, expense: 24_000_000 },
  { label: "Fev", revenue: 42_000_000, expense: 26_000_000 },
  { label: "Mar", revenue: 51_000_000, expense: 30_000_000 },
  { label: "Apr", revenue: 47_000_000, expense: 28_000_000 },
  { label: "May", revenue: 58_000_000, expense: 33_000_000 },
  { label: "Iyn", revenue: 63_000_000, expense: 35_000_000 },
];

export const pnl = {
  revenue: 63_000_000,
  cogs: 35_000_000, // tannarx
  gross: 28_000_000,
  opex: 11_000_000, // operatsion xarajat
  net: 17_000_000,
  margin: 27,
};

export const debtors = [
  { name: "Anvar (korporativ)", phone: "+998 90 111 22 33", amount: 1_250_000, due: "10.06.2026" },
  { name: "Catering buyurtma", phone: "+998 93 444 55 66", amount: 3_400_000, due: "15.06.2026" },
];
export const creditors = [
  { name: "Oziq-ovqat Baza", phone: "+998 90 100 20 30", amount: 4_200_000, due: "08.06.2026" },
  { name: "Coffee Import LLC", phone: "+998 93 300 40 50", amount: 1_800_000, due: "12.06.2026" },
];

// ───────────────────────── Soliq / Fiskal ─────────────────────────
export const fiscalReceipts = [
  { id: "FN-99231", time: "14:20", total: 142_000, vat: 17_040, status: "OFD'ga yuborilgan" },
  { id: "FN-99230", time: "14:02", total: 58_000, vat: 6_960, status: "OFD'ga yuborilgan" },
  { id: "FN-99229", time: "13:45", total: 263_000, vat: 31_560, status: "Navbatda" },
];

// ───────────────────────── Loyalty (UNIKAL) ─────────────────────────
export const loyaltyKpi = {
  members: 1_240,
  pointsIssued: 4_820_000,
  pointsRedeemed: 1_310_000,
  activeRate: 68,
};

export const loyaltyTiers = [
  { name: "Bronza", value: 54, color: "#9E9E9E" },
  { name: "Kumush", value: 28, color: "#B0BEC5" },
  { name: "Oltin", value: 14, color: "#C9A84C" },
  { name: "Platina", value: 4, color: "#80DEEA" },
];

export const topLoyalCustomers = [
  { name: "Aziz Karimov", tier: "Oltin", points: 4_820, visits: 47, spent: 2_340_000 },
  { name: "Kamola Tosheva", tier: "Oltin", points: 3_910, visits: 31, spent: 1_560_000 },
  { name: "Dilnoza Rahimova", tier: "Kumush", points: 2_140, visits: 23, spent: 980_000 },
  { name: "Jasur Xolmatov", tier: "Bronza", points: 540, visits: 12, spent: 540_000 },
];

export const pointsActivity = [
  { customer: "Aziz Karimov", type: "Keshbek (xarid)", points: +1_350, time: "14:20" },
  { customer: "Dilnoza R.", type: "Storis joyladi", points: +250, time: "13:40" },
  { customer: "Kamola T.", type: "Sovg'aga almashtirdi", points: -2_000, time: "12:10" },
  { customer: "Sardor M.", type: "Do'st taklif qildi", points: +500, time: "11:30" },
];

// ───────────────────────── Konkurslar (UNIKAL) ─────────────────────────
export const contests = [
  { id: "c1", title: "Eng faol mijoz — Iyun", prize: "iPhone 16 + 1 oy bepul", participants: 312, ends: "30.06.2026", status: "active" },
  { id: "c2", title: "Storis tanlovi", prize: "500 000 so'm sertifikat", participants: 148, ends: "20.06.2026", status: "active" },
  { id: "c3", title: "Bahorgi lototron", prize: "10 ta sovg'a", participants: 540, ends: "31.05.2026", status: "ended" },
];

// ───────────────────────── Mukofotlar / Sovg'alar (UNIKAL) ─────────────────────────
export const rewards = [
  { id: "rw1", name: "Bepul kapuchino", cost: 1_000, type: "Bepul mahsulot", claimed: 86, active: true },
  { id: "rw2", name: "−20% chegirma kuponi", cost: 1_500, type: "Chegirma", claimed: 142, active: true },
  { id: "rw3", name: "VIP tarifga 1 oy", cost: 5_000, type: "Tarif", claimed: 12, active: true },
  { id: "rw4", name: "Sovg'a to'plami", cost: 8_000, type: "Sovg'a", claimed: 4, active: false },
];

// ───────────────────────── Marketing (push/SMS) ─────────────────────────
export const campaigns = [
  { id: "cmp1", name: "Hafta oxiri −30%", channel: "Push", audience: "Barchasi", sent: 1_240, opened: 712, ctr: 31, status: "Yuborildi" },
  { id: "cmp2", name: "VIP maxsus taklif", channel: "Push + SMS", audience: "VIP (44)", sent: 44, opened: 39, ctr: 64, status: "Yuborildi" },
  { id: "cmp3", name: "Uxlayotgan mijozlar", channel: "SMS", audience: "Uxlayotgan (210)", sent: 0, opened: 0, ctr: 0, status: "Rejalashtirilgan" },
];

// ───────────────────────── Hisobotlar (ABC) ─────────────────────────
export const abcProducts = [
  { name: "Kapuchino", revenue: 12_400_000, share: 22, group: "A" },
  { name: "Latte", revenue: 9_800_000, share: 17, group: "A" },
  { name: "Klub sendvich", revenue: 7_200_000, share: 13, group: "A" },
  { name: "Tiramisu", revenue: 5_100_000, share: 9, group: "B" },
  { name: "Fresh apelsin", revenue: 3_400_000, share: 6, group: "B" },
  { name: "Choy", revenue: 1_900_000, share: 3, group: "C" },
];

export const topProductsBar = abcProducts.slice(0, 5).map((p) => ({ name: p.name, value: Math.round(p.revenue / 1000) }));
