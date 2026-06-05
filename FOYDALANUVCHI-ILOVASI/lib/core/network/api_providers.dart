import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../../data/repositories/auth_repository.dart';
import '../../data/repositories/catalog_repository.dart';
import 'api_client.dart';
import 'token_storage.dart';

/// Tarmoq qatlami uchun Riverpod provayderlari.
///
/// Ekranlarda ishlatish:
///   final repo = ref.read(catalogRepositoryProvider);
///   final cats = await repo.categories();

final Provider<TokenStorage> tokenStorageProvider =
    Provider<TokenStorage>((ref) => TokenStorage());

final Provider<ApiClient> apiClientProvider =
    Provider<ApiClient>((ref) => ApiClient(ref.read(tokenStorageProvider)));

final Provider<AuthRepository> authRepositoryProvider = Provider<AuthRepository>(
  (ref) => AuthRepository(ref.read(apiClientProvider), ref.read(tokenStorageProvider)),
);

final Provider<CatalogRepository> catalogRepositoryProvider =
    Provider<CatalogRepository>(
  (ref) => CatalogRepository(ref.read(apiClientProvider)),
);
