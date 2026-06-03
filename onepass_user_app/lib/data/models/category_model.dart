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
}
