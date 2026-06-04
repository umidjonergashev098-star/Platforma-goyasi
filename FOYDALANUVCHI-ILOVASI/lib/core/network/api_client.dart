import 'package:dio/dio.dart';

import 'api_config.dart';
import 'token_storage.dart';

/// Markaziy HTTP mijoz (dio).
///
/// - Har bir so'rovga avtomatik `Authorization: Bearer <token>` qo'shadi
/// - 401 (token muddati tugagan) holatda refresh token orqali yangilab,
///   so'rovni qayta yuboradi.
class ApiClient {
  ApiClient(this._tokenStorage) {
    _dio = Dio(
      BaseOptions(
        baseUrl: ApiConfig.baseUrl,
        connectTimeout: ApiConfig.connectTimeout,
        receiveTimeout: ApiConfig.receiveTimeout,
        headers: <String, String>{'Content-Type': 'application/json'},
      ),
    );

    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (RequestOptions options, RequestInterceptorHandler handler) async {
          final String? token = await _tokenStorage.accessToken;
          if (token != null && token.isNotEmpty) {
            options.headers['Authorization'] = 'Bearer $token';
          }
          handler.next(options);
        },
        onError: (DioException error, ErrorInterceptorHandler handler) async {
          final bool isAuthPath = error.requestOptions.path.contains('/auth/');
          if (error.response?.statusCode == 401 && !isAuthPath) {
            final bool refreshed = await _tryRefresh();
            if (refreshed) {
              try {
                final String? token = await _tokenStorage.accessToken;
                final RequestOptions req = error.requestOptions;
                req.headers['Authorization'] = 'Bearer $token';
                final Response<dynamic> retried = await _dio.fetch<dynamic>(req);
                return handler.resolve(retried);
              } catch (_) {
                // pastga tushadi
              }
            }
          }
          handler.next(error);
        },
      ),
    );
  }

  late final Dio _dio;
  final TokenStorage _tokenStorage;

  Dio get dio => _dio;

  /// Refresh token orqali access tokenni yangilaydi.
  Future<bool> _tryRefresh() async {
    final String? refresh = await _tokenStorage.refreshToken;
    if (refresh == null || refresh.isEmpty) return false;
    try {
      // Interceptorsiz alohida mijoz — rekursiyani oldini olish uchun
      final Dio plain = Dio(BaseOptions(baseUrl: ApiConfig.baseUrl));
      final Response<dynamic> res = await plain.post<dynamic>(
        '/auth/refresh',
        data: <String, dynamic>{'refreshToken': refresh},
      );
      final Map<String, dynamic> data = Map<String, dynamic>.from(res.data as Map);
      await _tokenStorage.saveTokens(
        access: data['accessToken'] as String,
        refresh: data['refreshToken'] as String,
      );
      return true;
    } catch (_) {
      await _tokenStorage.clear();
      return false;
    }
  }
}
