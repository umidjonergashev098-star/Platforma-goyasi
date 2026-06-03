import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_text_styles.dart';

/// Reyting ko'rsatkichi — yulduz + raqam (+ ixtiyoriy sharhlar soni).
class RatingStars extends StatelessWidget {
  const RatingStars({
    super.key,
    required this.rating,
    this.reviewCount,
    this.size = 14,
  });

  final double rating;
  final int? reviewCount;
  final double size;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: <Widget>[
        Icon(Icons.star_rounded, color: AppColors.gold, size: size + 2),
        const SizedBox(width: 3),
        Text(
          rating.toStringAsFixed(1),
          style: AppTextStyles.caption.copyWith(
            color: AppColors.white,
            fontWeight: FontWeight.w600,
            fontSize: size - 1,
          ),
        ),
        if (reviewCount != null) ...<Widget>[
          const SizedBox(width: 4),
          Text('($reviewCount)', style: AppTextStyles.caption.copyWith(fontSize: size - 2)),
        ],
      ],
    );
  }
}
