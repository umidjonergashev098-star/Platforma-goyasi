import 'package:shared_preferences/shared_preferences.dart';

/// JWT tokenlarni qurilmada saqlash.
///
/// Eslatma: production'da `flutter_secure_storage` (shifrlangan) tavsiya etiladi.
class TokenStorage {
  static const String _accessKey = 'onepass_access_token';
  static const String _refreshKey = 'onepass_refresh_token';

  Future<void> saveTokens({required String access, required String refresh}) async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    await prefs.setString(_accessKey, access);
    await prefs.setString(_refreshKey, refresh);
  }

  Future<String?> get accessToken async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    return prefs.getString(_accessKey);
  }

  Future<String?> get refreshToken async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    return prefs.getString(_refreshKey);
  }

  Future<bool> get isLoggedIn async => (await accessToken) != null;

  Future<void> clear() async {
    final SharedPreferences prefs = await SharedPreferences.getInstance();
    await prefs.remove(_accessKey);
    await prefs.remove(_refreshKey);
  }
}
