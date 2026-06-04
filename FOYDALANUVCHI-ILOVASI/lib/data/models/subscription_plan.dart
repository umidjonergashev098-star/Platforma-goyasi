import 'package:flutter/foundation.dart';

/// Obuna tarifi (TZ — 4 daraja: Standart / Pro / VIP / Eksklyuziv).
@immutable
class SubscriptionPlan {
  const SubscriptionPlan({
    required this.id,
    required this.name,
    required this.priceMonthly,
    required this.features,
    this.isPopular = false,
    this.isExclusive = false,
  });

  final String id;
  final String name;
  final int priceMonthly; // so'mda
  final List<String> features;
  final bool isPopular;
  final bool isExclusive;

  /// Yillik narx (2 oy tejam bilan — taxminiy).
  int get priceYearly => priceMonthly * 10;
}
