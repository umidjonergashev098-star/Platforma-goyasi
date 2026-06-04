import '../../core/network/api_client.dart';
import '../../core/network/token_storage.dart';

class AuthResult {
  const AuthResult({required this.isNewUser});
  final bool isNewUser;
}

/// Autentifikatsiya (telefon + OTP) repozitoriysi — backend bilan ishlaydi.
class AuthRepository {
  AuthRepository(this._client, this._storage);

  final ApiClient _client;
  final TokenStorage _storage;

  /// OTP yuboradi. Dev rejimda backend kodni qaytaradi (123456).
  Future<String?> sendOtp(String phone) async {
    final res = await _client.dio.post<dynamic>(
      '/auth/send-otp',
      data: <String, dynamic>{'phone': phone},
    );
    final Map<String, dynamic> data = Map<String, dynamic>.from(res.data as Map);
    return data['devCode'] as String?;
  }

  /// OTP'ni tasdiqlaydi, tokenlarni saqlaydi.
  Future<AuthResult> verifyOtp(String phone, String code) async {
    final res = await _client.dio.post<dynamic>(
      '/auth/verify-otp',
      data: <String, dynamic>{'phone': phone, 'code': code},
    );
    final Map<String, dynamic> data = Map<String, dynamic>.from(res.data as Map);
    await _storage.saveTokens(
      access: data['accessToken'] as String,
      refresh: data['refreshToken'] as String,
    );
    return AuthResult(isNewUser: (data['isNewUser'] as bool?) ?? false);
  }

  Future<bool> get isLoggedIn => _storage.isLoggedIn;

  Future<void> logout() async {
    try {
      await _client.dio.post<dynamic>('/auth/logout');
    } catch (_) {
      // tokenni baribir tozalaymiz
    }
    await _storage.clear();
  }
}
