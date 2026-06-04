import 'package:flutter/foundation.dart';

/// Biznes (hamkor) modeli.
///
/// TZ — biznes sahifasi: rasm, reyting, chegirma, ish vaqti, manzil, lokatsiya.
@immutable
class BusinessModel {
  const BusinessModel({
    required this.id,
    required this.name,
    required this.categoryId,
    required this.categoryName,
    required this.imageColor,
    required this.rating,
    required this.reviewCount,
    required this.discountPercent,
    required this.distanceMeters,
    required this.address,
    required this.phone,
    required this.lat,
    required this.lng,
    required this.isOpen,
    required this.todayHours,
    required this.description,
    this.isNew = false,
    this.isFavorite = false,
  });

  /// Backend (`GET /businesses`, `GET /businesses/:id`) javobidan model yasaydi.
  factory BusinessModel.fromJson(Map<String, dynamic> json) {
    return BusinessModel(
      id: json['id'] as String,
      name: (json['name'] ?? '') as String,
      categoryId: (json['categoryId'] ?? '') as String,
      categoryName: (json['categoryName'] ?? '') as String,
      imageColor: (json['imageColor'] as num?)?.toInt() ?? 0xFF455A64,
      rating: (json['rating'] as num?)?.toDouble() ?? 0,
      reviewCount: (json['reviewCount'] as num?)?.toInt() ?? 0,
      discountPercent: (json['discountPercent'] as num?)?.toInt() ?? 0,
      distanceMeters: (json['distanceMeters'] as num?)?.toInt() ?? 0,
      address: (json['address'] ?? '') as String,
      phone: (json['phone'] ?? '') as String,
      lat: (json['lat'] as num?)?.toDouble() ?? 0,
      lng: (json['lng'] as num?)?.toDouble() ?? 0,
      isOpen: (json['isOpen'] as bool?) ?? true,
      todayHours: (json['todayHours'] ?? '') as String,
      description: (json['description'] ?? '') as String,
      isNew: (json['isNew'] as bool?) ?? false,
      isFavorite: (json['isFavorite'] as bool?) ?? false,
    );
  }

  final String id;
  final String name;
  final String categoryId;
  final String categoryName;

  /// Demo rejimida rasm o'rniga gradient rang ishlatiladi (assetsiz ishlashi uchun).
  final int imageColor;

  final double rating;
  final int reviewCount;
  final int discountPercent;
  final int distanceMeters;
  final String address;
  final String phone;
  final double lat;
  final double lng;
  final bool isOpen;
  final String todayHours;
  final String description;
  final bool isNew;
  final bool isFavorite;

  String get distanceLabel => distanceMeters < 1000
      ? '$distanceMeters m'
      : '${(distanceMeters / 1000).toStringAsFixed(1)} km';

  BusinessModel copyWith({bool? isFavorite}) {
    return BusinessModel(
      id: id,
      name: name,
      categoryId: categoryId,
      categoryName: categoryName,
      imageColor: imageColor,
      rating: rating,
      reviewCount: reviewCount,
      discountPercent: discountPercent,
      distanceMeters: distanceMeters,
      address: address,
      phone: phone,
      lat: lat,
      lng: lng,
      isOpen: isOpen,
      todayHours: todayHours,
      description: description,
      isNew: isNew,
      isFavorite: isFavorite ?? this.isFavorite,
    );
  }
}
