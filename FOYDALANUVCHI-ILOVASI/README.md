# OnePass — Foydalanuvchi mobil ilovasi (Flutter)

**OnePass Nasib** platformasining foydalanuvchi mobil ilovasi. Bitta kod bazasidan **iOS + Android** (barcha mobil qurilmalar) uchun chiqadi.

> Subscription-based Loyalty & Discount Platform — obuna, geolokatsiya, dinamik QR, tejash statistikasi, AI tavsiyalar va storis ekotizimi.

---

## Dizayn

- **Uslub:** Neumorphism Dark (3D)
- **Ranglar:** Qora `#1A1A1A` · Kulrang · Tilla `#C9A84C`
- **Animatsiyalar:** tugma bosilganda scale + haptic, ekranlar orasida slide+fade, banner auto-carousel, QR glow, diagrammalar animatsiyasi
- **Tipografiya:** Roboto / SF Pro (system)

## Texnologiyalar

| Qatlam | Texnologiya |
|--------|-------------|
| Framework | Flutter 3.19+ (Dart 3.3+) |
| State management | Riverpod |
| Navigatsiya | go_router |
| Diagrammalar | fl_chart |
| QR | qr_flutter |
| Tarmoq (kelajakda) | dio |
| Lokal saqlash | hive, flutter_secure_storage, shared_preferences |
| Qurilma | geolocator, camera, image_picker, local_auth, url_launcher, permission_handler |
| Push | firebase_messaging |

## Loyiha tuzilishi

```
lib/
├── main.dart                 # Kirish nuqtasi (ProviderScope, portret rejim)
├── app.dart                  # MaterialApp.router + Neumorphism Dark tema
├── core/
│   ├── theme/                # Ranglar, tipografiya, o'lchamlar, tema
│   ├── router/               # go_router (appRouterProvider, marshrutlar)
│   ├── widgets/              # NeuBox, NeuButton, PrimaryButton, BrandLogo, kartalar...
│   └── utils/                # Formatlovchilar (valyuta)
├── data/
│   ├── models/               # Business, Category, Story, Promotion, Plan, Transaction
│   └── mock_data.dart        # Demo ma'lumotlar (backend o'rniga)
└── features/
    ├── splash/  onboarding/  auth/  subscription/
    ├── main/                 # MainShell — 7 tabli pastki navigatsiya
    ├── home/                 # Asosiy ekran (stories, banner, statistika, AI tavsiya)
    ├── categories/  business/  promotions/
    ├── qr/                   # Dinamik geo-QR + countdown + to'lov tanlovi
    ├── cards/  review/  profile/  statistics/  notifications/  search/
```

## Amalga oshirilgan ekranlar

**Auth oqimi:** Splash → Onboarding (4 slayd) → Login (telefon) → OTP (6 katak) → Profil → Ruxsatlar → Obuna tanlash (4 tarif, 10 daqiqa bepul sinov)

**Asosiy (7 tab):**
1. **Asosiy** — joylashuv, qidiruv, bildirishnoma; storislar; banner carousel; tejash statistikasi (naqd/karta + mini diagramma); foydalanish hisoblagichi; sevimlilar; AI tavsiyalar; yangi joylar
2. **Katalog** — kategoriyalar grid + biznes ro'yxati (filter) + biznes sahifasi (xarita/taxi/qo'ng'iroq/ish vaqti)
3. **Aksiya** — feed (post/banner/video/storis/konkurs) + filter
4. **QR** — geo tekshiruv, dinamik bir martalik QR, 60s countdown, naqd/karta tanlovi
5. **Kartalar** — plastik kartalar (3D), karta qo'shish, to'lov tarixi
6. **Baho** — yulduz baholash + sharh turlari (matn/rasm/video/storis)
7. **Profil** — header, tarif kartasi, statistika, menyu

**Qo'shimcha:** to'liq Statistika (fl_chart bar + pie), Bildirishnomalar, Qidiruv.

---

## Ishga tushirish

> **Eslatma:** Repozitoriyada faqat `lib/` va konfiguratsiya fayllari bor. Platforma papkalari (`android/`, `ios/`) generatsiya qilinishi kerak.

### 1. Talablar
- [Flutter SDK 3.19+](https://docs.flutter.dev/get-started/install) o'rnatilgan bo'lishi kerak
- `flutter doctor` orqali muhitni tekshiring

### 2. Platforma papkalarini generatsiya qilish
Loyiha papkasida quyidagini bajaring (mavjud `lib/` va `pubspec.yaml` saqlanadi):

```bash
cd FOYDALANUVCHI-ILOVASI
flutter create . --org uz.onepass --project-name onepass_user_app
```

### 3. Paketlarni o'rnatish

```bash
flutter pub get
```

### 4. Ishga tushirish

```bash
flutter run            # ulangan qurilma yoki emulyatorda
flutter run -d chrome  # tez ko'rish uchun (web)
```

### 5. Build (release)

```bash
flutter build apk --release      # Android APK
flutter build appbundle          # Google Play uchun (.aab)
flutter build ios --release      # iOS (macOS + Xcode kerak)
```

---

## Hozirgi holat va keyingi qadamlar

✅ **Tayyor:** to'liq UI/UX oqimi, Neumorphism Dark dizayn tizimi, 7 tab + 11 ekran, demo (mock) ma'lumotlar bilan to'liq navigatsiya.

⏳ **Keyingi bosqich (backend ulanganda):**
- NestJS REST API ulash (`dio`) — mock_data o'rniga
- Telefon + OTP real autentifikatsiya (JWT)
- Real geolokatsiya (geolocator) va kamera (yuz aniqlash)
- To'lov integratsiyasi (Payme / Click / Uzum)
- Firebase push bildirishnomalar
- Ko'p tillilik (uz-latn / uz-cyrl / ru / en) — `intl` / i18n
- Yandex / Google Maps SDK

---

**OOO ONEPASS NASIB** · INN: 312748513
