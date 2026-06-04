# Flutter ilovasini backendga ulash

Bu hujjat OnePass mobil ilovasini **markaziy backend** (`onepass_backend`) bilan ulashni tushuntiradi.

Hozir ilova **demo (mock) rejimda** ishlaydi (`ApiConfig.useMock = true`) — backend shart emas.
Quyidagi qadamlar bilan uni **haqiqiy API**'ga ulash mumkin.

---

## 1. Backendni ishga tushiring

```bash
cd ../onepass_backend
docker compose up --build
# API: http://localhost:3000/api  (tekshirish: /api/health)
```

## 2. Ilovani backendga yo'naltiring

Ilovani `--dart-define` bilan ishga tushiring:

```bash
# Android emulator (xost = 10.0.2.2)
flutter run --dart-define=USE_MOCK=false --dart-define=API_BASE_URL=http://10.0.2.2:3000/api

# iOS simulator
flutter run --dart-define=USE_MOCK=false --dart-define=API_BASE_URL=http://localhost:3000/api

# Haqiqiy telefon (kompyuteringiz IP manzili, bir Wi-Fi'da)
flutter run --dart-define=USE_MOCK=false --dart-define=API_BASE_URL=http://192.168.X.X:3000/api
```

## 3. Demo bilan kirish

- Telefon: `+998901234567`
- OTP kodi: `123456` (dev rejim — backend kodni qaytaradi)

---

## Tarmoq qatlami (allaqachon tayyor)

```
lib/core/network/
├── api_config.dart       # baseUrl + useMock (dart-define)
├── token_storage.dart    # JWT saqlash (shared_preferences)
├── api_client.dart       # dio + Authorization + 401 auto-refresh
└── api_providers.dart    # Riverpod: apiClient, authRepository, catalogRepository

lib/data/repositories/
├── auth_repository.dart      # sendOtp / verifyOtp / logout
└── catalog_repository.dart   # categories / businesses / favorite
```

Modellarga `fromJson` qo'shilgan (`CategoryModel`, `BusinessModel`).

---

## Ekranni mock'dan API'ga ko'chirish (namuna)

Misol — Kategoriyalar ekrani. `ConsumerWidget` + `FutureProvider` ishlatamiz:

```dart
// 1) Provider (api_providers.dart yoniga yoki ekran faylida)
final categoriesProvider = FutureProvider<List<CategoryModel>>((ref) async {
  if (ApiConfig.useMock) return MockData.categories;          // demo
  return ref.read(catalogRepositoryProvider).categories();    // real API
});

// 2) Ekranda
class CategoriesScreen extends ConsumerWidget {
  const CategoriesScreen({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final async = ref.watch(categoriesProvider);
    return async.when(
      data: (cats) => /* grid */,
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (e, _) => Center(child: Text('Xato: $e')),
    );
  }
}
```

Xuddi shu naqsh bilan qolgan ekranlar ham ulanadi:
`businesses`, `subscriptions/plans`, `qr/generate`, `transactions`, `statistics`,
`promotions`, `stories`, `notifications`.

> `useMock` flagi tufayli demo va real rejim bir vaqtda saqlanadi — istalgan paytda almashtirish mumkin.

---

## Auth oqimini ulash (login → OTP)

`login_screen.dart` / `otp_screen.dart` da:

```dart
// Login: SMS yuborish
final repo = ref.read(authRepositoryProvider);
final devCode = await repo.sendOtp('+998$phoneDigits');

// OTP: tasdiqlash
final result = await repo.verifyOtp(phone, code);
// result.isNewUser -> Onboarding/Profil yoki Home
```

`useMock == true` bo'lsa, hozirgi soxta oqim ishlaydi (o'zgarmaydi).

---

**Keyingi qadam:** backend ishga tushgach, ekranlarni yuqoridagi naqsh bo'yicha birma-bir real API'ga ko'chiramiz.
