import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../data/models/business_model.dart';
import '../router/app_routes.dart';
import '../theme/app_colors.dart';
import '../theme/app_dimensions.dart';
import '../theme/app_text_styles.dart';
import 'rating_stars.dart';

/// Rasm o'rnida ishlatiladigan gradient placeholder (assetsiz demo).
class _ImagePlaceholder extends StatelessWidget {
  const _ImagePlaceholder({required this.color, required this.height, this.radius = 0});
  final int color;
  final double height;
  final double radius;

  @override
  Widget build(BuildContext context) {
    final Color base = Color(color);
    return Container(
      height: height,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(radius),
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: <Color>[base.withOpacity(0.9), base.withOpacity(0.45)],
        ),
      ),
      child: Center(
        child: Icon(Icons.storefront_rounded, color: Colors.white.withOpacity(0.5), size: 36),
      ),
    );
  }
}

Widget _discountBadge(int percent) {
  return Container(
    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
    decoration: BoxDecoration(
      gradient: AppColors.goldGradient,
      borderRadius: BorderRadius.circular(8),
    ),
    child: Text('-$percent%',
        style: AppTextStyles.label.copyWith(color: AppColors.background, fontSize: 11)),
  );
}

/// Gorizontal lentalarda ishlatiladigan ixcham karta (AI tavsiya, yangi joylar).
class BusinessMiniCard extends StatelessWidget {
  const BusinessMiniCard({super.key, required this.business});
  final BusinessModel business;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push('${AppRoutes.business}/${business.id}'),
      child: Container(
        width: 168,
        margin: const EdgeInsets.only(right: 12),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
          boxShadow: <BoxShadow>[
            BoxShadow(color: AppColors.shadowDark, offset: const Offset(4, 4), blurRadius: 10),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Stack(
              children: <Widget>[
                ClipRRect(
                  borderRadius: const BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusCard)),
                  child: _ImagePlaceholder(color: business.imageColor, height: 96),
                ),
                Positioned(top: 8, left: 8, child: _discountBadge(business.discountPercent)),
                if (business.isNew)
                  Positioned(
                    top: 8,
                    right: 8,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                      decoration: BoxDecoration(
                        color: AppColors.success,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text('YANGI', style: AppTextStyles.label.copyWith(fontSize: 9)),
                    ),
                  ),
              ],
            ),
            Padding(
              padding: const EdgeInsets.all(10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text(business.name,
                      maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTextStyles.h3.copyWith(fontSize: 15)),
                  const SizedBox(height: 4),
                  Text(business.categoryName,
                      maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTextStyles.caption.copyWith(fontSize: 11)),
                  const SizedBox(height: 8),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: <Widget>[
                      RatingStars(rating: business.rating, size: 12),
                      Text(business.distanceLabel, style: AppTextStyles.caption.copyWith(fontSize: 11)),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// Vertikal ro'yxatlarda ishlatiladigan keng karta (kategoriya ichidagi bizneslar).
class BusinessRowCard extends StatelessWidget {
  const BusinessRowCard({super.key, required this.business, this.onFavorite});
  final BusinessModel business;
  final VoidCallback? onFavorite;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push('${AppRoutes.business}/${business.id}'),
      child: Container(
        margin: const EdgeInsets.only(bottom: 14),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
          boxShadow: <BoxShadow>[
            BoxShadow(color: AppColors.shadowDark, offset: const Offset(5, 5), blurRadius: 12),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Stack(
              children: <Widget>[
                ClipRRect(
                  borderRadius: const BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusCard)),
                  child: _ImagePlaceholder(color: business.imageColor, height: 140),
                ),
                Positioned(top: 10, left: 10, child: _discountBadge(business.discountPercent)),
                Positioned(
                  top: 8,
                  right: 8,
                  child: GestureDetector(
                    onTap: onFavorite,
                    child: Container(
                      padding: const EdgeInsets.all(8),
                      decoration: BoxDecoration(
                        color: Colors.black.withOpacity(0.35),
                        shape: BoxShape.circle,
                      ),
                      child: Icon(
                        business.isFavorite ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                        color: business.isFavorite ? AppColors.danger : Colors.white,
                        size: 20,
                      ),
                    ),
                  ),
                ),
              ],
            ),
            Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingMd),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Row(
                    children: <Widget>[
                      Expanded(
                        child: Text(business.name,
                            maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTextStyles.h3),
                      ),
                      Icon(
                        business.isOpen ? Icons.circle : Icons.circle,
                        color: business.isOpen ? AppColors.success : AppColors.danger,
                        size: 9,
                      ),
                      const SizedBox(width: 4),
                      Text(business.isOpen ? 'Ochiq' : 'Yopiq',
                          style: AppTextStyles.caption.copyWith(
                            color: business.isOpen ? AppColors.success : AppColors.danger,
                          )),
                    ],
                  ),
                  const SizedBox(height: 6),
                  Text('${business.categoryName} • ${business.address}',
                      maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTextStyles.caption),
                  const SizedBox(height: 10),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: <Widget>[
                      RatingStars(rating: business.rating, reviewCount: business.reviewCount),
                      Row(
                        children: <Widget>[
                          const Icon(Icons.near_me_outlined, size: 14, color: AppColors.textSecondary),
                          const SizedBox(width: 4),
                          Text(business.distanceLabel, style: AppTextStyles.caption),
                        ],
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
