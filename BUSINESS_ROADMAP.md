# OnePass — Biznes platformasi yo'l xaritasi (1C / Linko.uz / REGOS darajasiga)

Bu hujjat biznes tomonini **to'liq ERP + loyalty platforma** darajasiga yetkazish rejasini ko'rsatadi.
Maqsad: 1C, Linko.uz, REGOS dasturlaridagi barcha asosiy funksiyalar + biznes turiga moslashtirilgan ish jarayonlari + platforma bo'limlari.

---

## ✅ 1-bosqich — BAJARILDI (Ombor asoslari + biznes turlari)

- **Biznes turlari (BusinessType):** GROCERY, CAFE_RESTAURANT, CLOTHING, PHARMACY, SERVICE, GENERAL
- **Birliklar (ProductUnit):** dona, kg, gramm, litr, pachka, metr, porsiya
- **Biznes-turiga moslashtirilgan config:** har bir turga mos birliklar + funksiyalar (`src/common/business-config.ts`)
  - Oziq-ovqat: kg/dona/pachka, prixod, spisaniye, shtrix-kod, muddat
  - Cafe: porsiya/kg, prixod, spisaniye, razdelka (production)
  - Kiyim: dona, o'lcham/rang (size/color), shtrix-kod
- **Ombor amallari:** Ostatka (qoldiq), **Prixod** (kirim), **Spisaniye** (hisobdan chiqarish), Harakatlar tarixi, Yetkazib beruvchilar
- **Mahsulot kartasi:** sotuv narxi + **tannarx (costPrice)**, SKU, minimal qoldiq (kam qolganda ogohlantirish)
- **Dashboard:** "Ombor" bo'limi (biznes turiga qarab tablar/birliklar/maydonlar o'zgaradi)

---

## 🔜 2-bosqich — Ombor/ERP to'liq pariteti (1C / Linko / REGOS)

### Mahsulot va ombor
- [ ] **Razdelka (ishlab chiqarish):** bitta mahsulotni bo'laklash (mol go'shti → bifshteks) — kirim/chiqim hisobi bilan
- [ ] **Texnologik karta (kalkulyatsiya):** cafe taomlari uchun retsept (porsiyaga sarflanadigan xomashyo) → avtomatik spisaniye
- [ ] **Partiya/seriya (batch) va muddat (expiry):** FIFO/FEFO, muddati o'tganlarni ogohlantirish
- [ ] **Inventarizatsiya (revizия):** real qoldiqni kiritib, farqni avtomatik korrektirovka
- [ ] **Ko'p ombor / filial:** filiallar orasida ko'chirish (transfer)
- [ ] **O'lchov birliklari konvertatsiyasi:** quti↔dona, kg↔gramm
- [ ] **Narx turlari:** ulgurji/chakana, mijoz toifasiga narx, aksiya narxi
- [ ] **Vazn tarozisi integratsiyasi:** kiloli mahsulotni shtrix-kodli tarozidan qabul qilish

### Fiskal va integratsiya (REGOS / Linko.uz)
- [ ] **Fiskal chek:** REGOS apparat/fiskal modul, chek seriyasi
- [ ] **Soliq integratsiyasi:** Linko.uz orqali mahsulot import (MXIK/IKPU kodlari), QQS, OAV hisoboti
- [ ] **1C eksport/import:** XML/CSV yoki 1C API orqali ombor va moliya sinxronizatsiyasi
- [ ] **To'lov terminallari:** Click/Payme/Uzum QR + bank terminal

### Hisobotlar
- [ ] Sotuv/foyda (margin) hisoboti, ABC-tahlil, eng ko'p/kam aylanuvchi tovar
- [ ] Kassa smenasi (X/Z hisobot), kassir bo'yicha
- [ ] Ombor aylanmasi, qoldiq qiymati, debitor/kreditor

---

## 🧩 3-bosqich — Biznes-turiga to'liq moslashtirilgan ish jarayonlari

Har bir biznesni biz **o'zimiz sozlab beramiz** (onboarding):

| Biznes turi | Maxsus funksiyalar |
|-------------|--------------------|
| **Oziq-ovqat** | kg/dona/pachka prixod, vazn tarozisi, muddat (FEFO), spisaniye, shtrix-kod, ulgurji/chakana |
| **Cafe/Restoran** | menyu + texnologik karta (retsept), stol/zal, ofitsiant, modifikatorlar, razdelka |
| **Kiyim-kechak** | o'lcham/rang matritsasi (SKU variantlari), kolleksiya/mavsum, qaytarish/almashtirish |
| **Dorixona** | seriya + muddat, retsept nazorati, MXIK |
| **Xizmat/Salon** | xizmatlar, band qilish (booking), usta jadvali, abonement |

Texnik yondashuv: `business-config.ts` ni kengaytirib, har bir turga **modul flaglari** va **maxsus maydonlar/ekranlar** biriktiriladi.

---

## 🏢 4-bosqich — Platforma bo'limlari (yangi panellar)

TZ va so'rovingiz bo'yicha qo'shiladigan bo'limlar (har biri RBAC roli + alohida panel):

| Bo'lim | Vazifasi |
|--------|----------|
| **Product Management** | Mahsulot/funksiya yo'l xaritasi, relizlar, biznes-turi shablonlari boshqaruvi |
| **Content Moderation** | Storis, sharh, banner, aksiya kontentini moderatsiya (tasdiq/rad/shikoyat) |
| **CRM / Sales** | Bizneslarni jalb qilish, lead/pipeline, shartnoma, onboarding, obuna sotuvi |
| **Legal** | Shartnomalar, oferta, maxfiylik, litsenziya, nizolar, hujjat shablonlari |
| **Support / QA** | Tiketlar, live-chat, bilim bazasi (FAQ), sifat nazorati, SLA kuzatuvi |
| **Security Operations** | Fraud aniqlash, audit log, kirish nazorati, hodisalar (incident), monitoring |
| **Franchise Management** | Filial/franshiza tarmog'i, rojalti, markazlashgan narx/aksiya, konsolidatsiya hisobotlari |

Bularning asosi allaqachon bor: **RBAC rollari**, **audit_logs**, **deleted_records (soft-delete)** schema'da tayyor.

---

## 🗓️ Tavsiya etilgan tartib
1. **2-bosqich** — texnologik karta (cafe) + partiya/muddat + inventarizatsiya (eng ko'p so'raladigan ERP funksiyalar)
2. **Fiskal/Linko/REGOS** integratsiyasi (real kalitlar kelganda)
3. **3-bosqich** — biznes-turi shablonlarini to'ldirish
4. **4-bosqich** — Super Admin ostida bo'lim panellarini bosqichma-bosqich qo'shish

---

**OOO ONEPASS NASIB** · INN: 312748513
