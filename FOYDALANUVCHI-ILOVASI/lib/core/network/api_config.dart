/// Backend API konfiguratsiyasi.
///
/// Qiymatlarni `--dart-define` orqali berish mumkin:
///   flutter run --dart-define=API_BASE_URL=http://10.0.2.2:3000/api --dart-define=USE_MOCK=false
abstract class ApiConfig {
  /// Backend manzili.
  /// - Android emulator:  http://10.0.2.2:3000/api  (xost mashina)
  /// - iOS simulator:     http://localhost:3000/api
  /// - Haqiqiy qurilma:   http://<kompyuter-IP>:3000/api
  static const String baseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:3000/api',
  );

  /// true bo'lsa — demo (mock) ma'lumot ishlatiladi, backend shart emas.
  /// false bo'lsa — haqiqiy API'ga ulanadi.
  static const bool useMock = bool.fromEnvironment('USE_MOCK', defaultValue: true);

  static const Duration connectTimeout = Duration(seconds: 15);
  static const Duration receiveTimeout = Duration(seconds: 20);
}
