import '../../core/network/api_client.dart';
import '../models/business_model.dart';
import '../models/category_model.dart';

/// Kategoriya va bizneslar repozitoriysi.
class CatalogRepository {
  CatalogRepository(this._client);

  final ApiClient _client;

  Future<List<CategoryModel>> categories() async {
    final res = await _client.dio.get<dynamic>('/categories');
    final List<dynamic> list = res.data as List<dynamic>;
    return list
        .map((e) => CategoryModel.fromJson(Map<String, dynamic>.from(e as Map)))
        .toList();
  }

  Future<List<BusinessModel>> businesses({
    String? categoryId,
    String? search,
    String? sort,
    double? lat,
    double? lng,
  }) async {
    final res = await _client.dio.get<dynamic>(
      '/businesses',
      queryParameters: <String, dynamic>{
        if (categoryId != null) 'categoryId': categoryId,
        if (search != null) 'search': search,
        if (sort != null) 'sort': sort,
        if (lat != null) 'lat': lat,
        if (lng != null) 'lng': lng,
      },
    );
    final List<dynamic> list = res.data as List<dynamic>;
    return list
        .map((e) => BusinessModel.fromJson(Map<String, dynamic>.from(e as Map)))
        .toList();
  }

  Future<BusinessModel> business(String id) async {
    final res = await _client.dio.get<dynamic>('/businesses/$id');
    return BusinessModel.fromJson(Map<String, dynamic>.from(res.data as Map));
  }

  Future<void> toggleFavorite(String businessId, bool makeFavorite) async {
    if (makeFavorite) {
      await _client.dio.post<dynamic>('/businesses/$businessId/favorite');
    } else {
      await _client.dio.delete<dynamic>('/businesses/$businessId/favorite');
    }
  }
}
