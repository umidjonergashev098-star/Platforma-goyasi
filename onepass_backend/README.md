# OnePass — Markaziy Backend API (NestJS)

OnePass Nasib platformasining **markaziy backend**'i. Barcha modullar (Foydalanuvchi ilovasi, Biznes, POS, Marketing, Moliya, Call Center, Super Admin) **shu bitta API va bitta ma'lumotlar bazasiga** ulanadi.

## Texnologiyalar
- **NestJS** (Node.js + TypeScript) — modulli arxitektura
- **PostgreSQL** + **Prisma** ORM
- **JWT** (access + refresh) autentifikatsiya
- **RBAC** — rollarga asoslangan kirish nazorati (8 modul uchun tayyor)
- **Throttler** — rate limiting

---

## 🚀 Ishga tushirish (eng oson — Docker)

Docker o'rnatilgan bo'lsa, bitta buyruq yetarli:

```bash
cd onepass_backend
docker compose up --build
```

Bu avtomatik:
1. PostgreSQL bazasini ko'taradi
2. Schema'ni bazaga yozadi (`prisma db push`)
3. Demo ma'lumot quyadi (kategoriyalar, bizneslar, tariflar, demo foydalanuvchi)
4. API'ni ishga tushiradi → **http://localhost:3000/api**

Tekshirish: **http://localhost:3000/api/health**

---

## 🛠️ Ishga tushirish (qo'lda, Docker'siz)

Talab: Node.js 20+, PostgreSQL 14+

```bash
cd onepass_backend
cp .env.example .env          # DATABASE_URL ni o'zingiznikiga moslang
npm install
npx prisma generate
npx prisma db push            # schema'ni bazaga yozadi
npm run prisma:seed           # demo ma'lumot
npm run start:dev             # http://localhost:3000/api
```

---

## 🔑 Demo bilan sinash (OTP dev rejim)

Haqiqiy SMS shart emas — **dev rejimda OTP kodi har doim `123456`**.

```bash
# 1) OTP yuborish
curl -X POST http://localhost:3000/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+998901234567"}'

# 2) Tasdiqlash (kod: 123456) -> accessToken oladi
curl -X POST http://localhost:3000/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phone":"+998901234567","code":"123456"}'

# 3) Himoyalangan endpoint (token bilan)
curl http://localhost:3000/api/users/me \
  -H "Authorization: Bearer <accessToken>"
```

---

## 📡 Asosiy endpointlar (`/api` prefiksi bilan)

| Metod | Yo'l | Tavsif | Auth |
|-------|------|--------|------|
| POST | `/auth/send-otp` | OTP yuborish | ❌ |
| POST | `/auth/verify-otp` | Tasdiqlash + JWT | ❌ |
| POST | `/auth/refresh` | Token yangilash | ❌ |
| POST | `/auth/logout` | Chiqish | ✅ |
| GET | `/users/me` | Profil + obuna | ✅ |
| PATCH | `/users/me` | Profilni yangilash | ✅ |
| GET | `/categories` | Kategoriyalar | ❌ |
| GET | `/businesses` | Bizneslar (filter/sort/search) | ✅ |
| GET | `/businesses/:id` | Biznes sahifasi | ✅ |
| GET | `/businesses/:id/stories` | Biznes storislari | ✅ |
| GET | `/businesses/favorites` | Sevimlilar | ✅ |
| POST/DELETE | `/businesses/:id/favorite` | Sevimliga qo'shish/olib tashlash | ✅ |
| GET | `/subscriptions/plans` | Tariflar | ❌ |
| GET | `/subscriptions/me` | Joriy obuna | ✅ |
| POST | `/subscriptions/buy` | Obuna sotib olish | ✅ |
| POST | `/qr/generate` | QR yaratish (geo + obuna tekshiruvi) | ✅ |
| POST | `/qr/validate` | QR tekshirish (kassir) | ✅ (rol) |
| GET | `/promotions` | Aksiyalar feed | ✅ |
| GET | `/transactions` | To'lov tarixi | ✅ |
| POST | `/reviews` | Baho qoldirish | ✅ |
| GET | `/stories` | Storislar lentasi | ✅ |
| GET | `/notifications` | Bildirishnomalar | ✅ |
| PATCH | `/notifications/read` | O'qilgan deb belgilash | ✅ |
| GET | `/statistics` | Tejash statistikasi | ✅ |

---

## 🗂️ Loyiha tuzilishi

```
src/
├── main.ts                 # bootstrap (global prefix 'api', CORS, validatsiya)
├── app.module.ts           # barcha modullar + global guard'lar
├── prisma/                 # PrismaService (DB)
├── common/                 # RBAC dekoratorlar, guard'lar, filtrlar, geo util
├── auth/                   # telefon+OTP, JWT access/refresh
├── users/  categories/  businesses/  subscriptions/
├── qr/  promotions/  transactions/  reviews/  notifications/  statistics/
prisma/
├── schema.prisma           # 15+ jadval (barcha modullar uchun)
└── seed.ts                 # demo ma'lumot
```

---

## 🔐 RBAC rollari (kelajakdagi dashbordlar uchun tayyor)

`USER`, `BUSINESS_OWNER`, `CASHIER`, `MANAGER`, `ACCOUNTANT`, `MARKETING`, `FINANCE`, `CALL_CENTER`, `SUPER_ADMIN`

---

## ⏭️ Keyingi bosqich (real ishlashi uchun)
- **Eskiz.uz** SMS integratsiyasi (`OTP_DEV_MODE=false`)
- **Payme / Click / Uzum** to'lov integratsiyasi (`/subscriptions/buy`)
- **Firebase FCM** push bildirishnoma
- **Redis** — OTP/QR sessiyalar uchun (ko'p instansiya)
- Boshqa dashbordlar (Biznes, POS, Admin) — shu API'ga ulanadi
- Server'ga deploy (Docker + VPS)

---

**OOO ONEPASS NASIB** · INN: 312748513


---

## 🏪 Biznes Dashboard endpointlari (`/business-admin/*`)

Faqat `BUSINESS_OWNER` / `MANAGER` / `SUPER_ADMIN` rollari uchun (RBAC).

| Metod | Yo'l | Tavsif |
|-------|------|--------|
| GET | `/business-admin/overview` | KPI, daromad grafigi, oxirgi faoliyat, bildirishnomalar |
| GET | `/business-admin/customers` | Mijozlar (tashriflar, xarid, segment) |
| GET | `/business-admin/statistics` | Segmentlar + to'lov turlari ulushi |
| GET / POST / PATCH / DELETE | `/business-admin/products` | Mahsulot katalogi (CRUD) |
| GET / POST / DELETE | `/business-admin/employees` | Xodimlar (RBAC) |
| GET / POST | `/business-admin/promotions` | Aksiyalar (yaratish → PENDING) |

**Demo biznes egasi:** telefon `+998901112233`, OTP `123456` → "Caffe Mocco" dashboardi (mahsulotlar, xodimlar, ~50 tranzaksiya bilan).


---

## 🧾 POS (Kassa) endpointlari (`/pos/*`)

Faqat `CASHIER` / `MANAGER` / `BUSINESS_OWNER` / `SUPER_ADMIN` rollari uchun.

| Metod | Yo'l | Tavsif |
|-------|------|--------|
| GET | `/pos/session` | Kassir biznesi + bugungi sotuv summasi |
| GET | `/pos/products` | Biznesning aktiv mahsulotlari |
| POST | `/pos/checkout` | Savat + QR → chegirma qo'llab, tranzaksiya yozadi |

`POST /pos/checkout` body: `{ qrHash, items: [{ productId, qty }], paymentType }`.
QR tekshiriladi (bir martalik, muddatli, shu biznesga tegishli), chegirma biznes foizidan hisoblanadi, QR yopiladi va chek qaytariladi.

**Demo kassir:** `+998934445566` / `+998943332211`, OTP `123456`.
