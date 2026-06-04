import 'package:flutter/material.dart';

/// Biznes storisi (asosiy ekran — gorizontal lenta).
@immutable
class StoryModel {
  const StoryModel({
    required this.id,
    required this.businessId,
    required this.businessName,
    required this.avatarColor,
    this.seen = false,
  });

  final String id;
  final String businessId;
  final String businessName;
  final int avatarColor;
  final bool seen;
}

/// Aksiya / reklama kontenti turi (Tab 3 — feed).
enum PromotionType { post, banner, video, story, contest }

@immutable
class PromotionModel {
  const PromotionModel({
    required this.id,
    required this.businessId,
    required this.businessName,
    required this.type,
    required this.title,
    required this.description,
    required this.gradientColors,
    required this.likes,
    this.discountPercent,
  });

  final String id;
  final String businessId;
  final String businessName;
  final PromotionType type;
  final String title;
  final String description;
  final List<int> gradientColors;
  final int likes;
  final int? discountPercent;
}

/// Bildirishnoma turi (Payme uslubidagi markaz).
enum NotificationType { promo, subscription, news, friend, review, system }

@immutable
class AppNotification {
  const AppNotification({
    required this.id,
    required this.type,
    required this.title,
    required this.body,
    required this.timeLabel,
    this.read = false,
  });

  final String id;
  final NotificationType type;
  final String title;
  final String body;
  final String timeLabel;
  final bool read;

  IconData get icon {
    switch (type) {
      case NotificationType.promo:
        return Icons.local_offer_outlined;
      case NotificationType.subscription:
        return Icons.access_time_rounded;
      case NotificationType.news:
        return Icons.campaign_outlined;
      case NotificationType.friend:
        return Icons.person_add_alt_1_outlined;
      case NotificationType.review:
        return Icons.star_outline_rounded;
      case NotificationType.system:
        return Icons.info_outline_rounded;
    }
  }
}
