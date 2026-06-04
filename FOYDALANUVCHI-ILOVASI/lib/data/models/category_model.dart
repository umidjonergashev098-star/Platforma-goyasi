import 'package:flutter/material.dart';

/// Biznes kategoriyasi (TZ — "Kategoriyalar" bo'limi).
@immutable
class CategoryModel {
  const CategoryModel({
    required this.id,
    required this.name,
    required this.icon,
    required this.businessCount,
  });

  final String id;
  final String name;
  final IconData icon;
  final int businessCount;

  /// Backend (`GET /categories`) javobidan model yasaydi.
  factory CategoryModel.fromJson(Map<String, dynamic> json) {
    return CategoryModel(
      id: json['id'] as String,
      name: (json['nameUz'] ?? json['name'] ?? '') as String,
      icon: iconFromName(json['icon'] as String?),
      businessCount: (json['businessCount'] as num?)?.toInt() ?? 0,
    );
  }

  /// Backend ikon nomini (string) Material ikonkasiga aylantiradi.
  static IconData iconFromName(String? name) {
    switch (name) {
      case 'restaurant':
        return Icons.restaurant_rounded;
      case 'shopping_bag':
        return Icons.shopping_bag_outlined;
      case 'local_hospital':
        return Icons.local_hospital_outlined;
      case 'spa':
        return Icons.spa_outlined;
      case 'fitness_center':
        return Icons.fitness_center_rounded;
      case 'school':
        return Icons.school_outlined;
      case 'directions_car':
        return Icons.directions_car_filled_outlined;
      case 'celebration':
        return Icons.celebration_outlined;
      case 'hotel':
        return Icons.hotel_outlined;
      default:
        return Icons.more_horiz_rounded;
    }
  }
}
