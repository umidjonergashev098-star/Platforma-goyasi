# OnePass — Biznes Dashboard (Next.js)

OnePass Nasib platformasining **biznes egasi uchun web boshqaruv paneli**. Markaziy backend (`onepass_backend`) bilan ulanadi.

## Texnologiyalar
- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** — Neumorphism Dark dizayn (qora/kulrang/tilla)
- **Recharts** — diagrammalar
- **lucide-react** — ikonlar

## Sahifalar
- **Login** — telefon + OTP (backend `/auth` yoki demo)
- **Asosiy** — 4 KPI karta, haftalik daromad grafigi, oxirgi faoliyat, bildirishnomalar
- **Mijozlar** — tashrif tarixi, segmentlar, eksport
- **Aksiyalar** — holat bo'yicha (aktiv/kutilmoqda/rad/tugagan) + **Yangi aksiya** formasi (1–70% validatsiya)
- **Mahsulotlar** — kassa katalogi
- **Xodimlar** — RBAC akkauntlar
- **Statistika** — TOP mahsulotlar (bar), mijoz segmentlari (pie)
- **Sozlamalar** — biznes profili, tarif, til, huquqiy

## 🚀 Ishga tushirish

```bash
cd onepass_business_dashboard
npm install
npm run dev
# http://localhost:3000
```

Demo rejimda (`NEXT_PUBLIC_USE_MOCK=true`, default) backend shart emas — login'da istalgan raqam, kod **123456**.

## 🔌 Backendga ulash

`.env.local` yarating:

```bash
NEXT_PUBLIC_USE_MOCK=false
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
```

> Eslatma: backendda biznes-dashboard endpointlari (KPI, mijozlar, mahsulotlar, xodimlar) keyingi bosqichda qo'shiladi. Auth (`/auth/*`) allaqachon tayyor. Hozircha sahifalar demo ma'lumot bilan ishlaydi; har bir sahifa `useMock` orqali bosqichma-bosqich real API'ga ko'chiriladi.

## 🗂️ Tuzilish
```
src/
├── app/
│   ├── layout.tsx            # root (AuthProvider)
│   ├── login/page.tsx
│   └── (dashboard)/          # himoyalangan shell (sidebar + topbar)
│       ├── dashboard/  customers/  promotions/(+new)  products/  employees/  statistics/  settings/
├── components/
│   ├── ui/                   # NeuCard, Button, Badge, Input, PageHeader
│   ├── layout/               # Sidebar, Topbar
│   ├── dashboard/            # KpiCard, RevenueChart, StatsCharts
│   └── providers/            # AuthProvider
├── lib/                      # config, api (fetch), format, cn
└── data/mock.ts              # demo ma'lumot
```

---

**OOO ONEPASS NASIB** · INN: 312748513


---

## 🔌 Real backend bilan ishlatish (to'liq ulangan)

Barcha sahifalar `business-admin` API'ga ulangan (demo fallback bilan). Jonli sinash:

1. Backendni ishga tushiring:
   ```bash
   cd ../onepass_backend && docker compose up --build
   ```
2. Dashboard uchun `.env.local`:
   ```bash
   NEXT_PUBLIC_USE_MOCK=false
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
   ```
3. `npm run dev` → **biznes egasi** bilan kiring:
   - Telefon: `+998901112233`
   - OTP: `123456`

Dashboard real ma'lumotni ko'rsatadi: KPI, mijozlar, mahsulotlar (qo'shish/o'chirish), xodimlar (qo'shish), aksiyalar (yaratish → marketing tasdig'i), statistika.

> `NEXT_PUBLIC_USE_MOCK=true` (default) bo'lsa — backend shart emas, demo ma'lumot ishlatiladi.


---

## 🧾 POS (Kassa) paneli — `/pos`

Biznes dashboard bilan **bitta loyihada**, lekin **to'liq alohida bo'lim**: o'zining kassir login'i (`/pos/login`) va fullscreen (sidebarsiz, planshetbop) interfeysi bilan. Kassir faqat sotuv ekranini ko'radi.

**Ishlash oqimi:**
1. Kassir kiradi (`/pos/login`) — telefon + OTP (`CASHIER` roli)
2. Mahsulot katalogidan savatga qo'shadi (miqdor +/-)
3. Mijozning **QR kodini** kiritadi/skanerlaydi
4. To'lov turini tanlaydi (Naqd / Karta / QR)
5. "To'lovni qabul qilish" → chegirma avtomatik qo'llanadi, chek chiqadi, tranzaksiya yoziladi

**Demo kassir:** `+998934445566` yoki `+998943332211`, OTP `123456`.

> Real rejimda QR checkout uchun mijoz (mobil ilovada) Caffe Mocco'da QR generatsiya qilishi kerak. Demo rejimda QR maydoniga istalgan matn kiritsangiz, sotuv simulyatsiya qilinadi.
