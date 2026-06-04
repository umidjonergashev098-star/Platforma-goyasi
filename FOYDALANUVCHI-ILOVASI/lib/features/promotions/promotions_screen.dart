import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../data/mock_data.dart';
import '../../data/models/content_models.dart';

/// Aksiyalar (Tab 3) — reklama feed (post/banner/video/storis/konkurs).
class PromotionsScreen extends StatefulWidget {
  const PromotionsScreen({super.key});

  @override
  State<PromotionsScreen> createState() => _PromotionsScreenState();
}

class _PromotionsScreenState extends State<PromotionsScreen> {
  int _filter = 0;

  static const List<String> _filters = <String>['Barchasi', 'Aksiya', 'Post', 'Video', 'Storis', 'Konkurs'];

  List<PromotionModel> get _items {
    if (_filter == 0) return MockData.promotions;
    final PromotionType? type = <int, PromotionType>{
      1: PromotionType.banner,
      2: PromotionType.post,
      3: PromotionType.video,
      4: PromotionType.story,
      5: PromotionType.contest,
    }[_filter];
    return MockData.promotions.where((PromotionModel p) => p.type == type).toList();
  }

  String _typeLabel(PromotionType t) {
    switch (t) {
      case PromotionType.banner:
        return 'AKSIYA';
      case PromotionType.post:
        return 'POST';
      case PromotionType.video:
        return 'VIDEO';
      case PromotionType.story:
        return 'STORIS';
      case PromotionType.contest:
        return 'KONKURS';
    }
  }

  @override
  Widget build(BuildContext context) {
    final List<PromotionModel> items = _items;
    return SafeArea(
      bottom: false,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Padding(
            padding: const EdgeInsets.fromLTRB(16, 16, 16, 8),
            child: Text('Aksiyalar', style: AppTextStyles.h1),
          ),
          SizedBox(
            height: 44,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: _filters.length,
              separatorBuilder: (_, __) => const SizedBox(width: 8),
              itemBuilder: (_, int i) {
                final bool active = i == _filter;
                return GestureDetector(
                  onTap: () => setState(() => _filter = i),
                  child: Container(
                    alignment: Alignment.center,
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    decoration: BoxDecoration(
                      color: active ? AppColors.gold : AppColors.surface,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: active ? AppColors.gold : AppColors.border),
                    ),
                    child: Text(_filters[i],
                        style: AppTextStyles.caption.copyWith(
                          color: active ? AppColors.background : AppColors.textSecondary,
                          fontWeight: FontWeight.w600,
                        )),
                  ),
                );
              },
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
              itemCount: items.length,
              itemBuilder: (_, int i) => _PromoCard(promo: items[i], typeLabel: _typeLabel(items[i].type)),
            ),
          ),
        ],
      ),
    );
  }
}

class _PromoCard extends StatelessWidget {
  const _PromoCard({required this.promo, required this.typeLabel});
  final PromotionModel promo;
  final String typeLabel;

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push('${AppRoutes.business}/${promo.businessId}'),
      child: Container(
        margin: const EdgeInsets.only(bottom: 16),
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
                Container(
                  height: 170,
                  decoration: BoxDecoration(
                    borderRadius: const BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusCard)),
                    gradient: LinearGradient(
                      colors: promo.gradientColors.map((int c) => Color(c)).toList(),
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                  ),
                  child: Center(
                    child: Icon(
                      promo.type == PromotionType.video ? Icons.play_circle_fill_rounded : Icons.campaign_rounded,
                      color: Colors.white.withOpacity(0.5),
                      size: 48,
                    ),
                  ),
                ),
                Positioned(
                  top: 10,
                  left: 10,
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: Colors.black.withOpacity(0.4),
                      borderRadius: BorderRadius.circular(6),
                    ),
                    child: Text(typeLabel, style: AppTextStyles.label.copyWith(fontSize: 9)),
                  ),
                ),
                if (promo.discountPercent != null)
                  Positioned(
                    top: 10,
                    right: 10,
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 5),
                      decoration: BoxDecoration(
                        gradient: AppColors.goldGradient,
                        borderRadius: BorderRadius.circular(8),
                      ),
                      child: Text('-${promo.discountPercent}%',
                          style: AppTextStyles.label.copyWith(color: AppColors.background, fontSize: 11)),
                    ),
                  ),
              ],
            ),
            Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingMd),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text(promo.businessName, style: AppTextStyles.caption.copyWith(color: AppColors.gold)),
                  const SizedBox(height: 4),
                  Text(promo.title, style: AppTextStyles.h3),
                  const SizedBox(height: 4),
                  Text(promo.description,
                      maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTextStyles.bodySecondary),
                  const SizedBox(height: 12),
                  Row(
                    children: <Widget>[
                      const Icon(Icons.favorite_border_rounded, size: 18, color: AppColors.textSecondary),
                      const SizedBox(width: 4),
                      Text('${promo.likes}', style: AppTextStyles.caption),
                      const SizedBox(width: 16),
                      const Icon(Icons.chat_bubble_outline_rounded, size: 16, color: AppColors.textSecondary),
                      const SizedBox(width: 16),
                      const Icon(Icons.share_outlined, size: 16, color: AppColors.textSecondary),
                      const Spacer(),
                      Text('Batafsil', style: AppTextStyles.caption.copyWith(color: AppColors.gold)),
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
