import 'dart:async';

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/utils/formatters.dart';
import '../../core/widgets/business_cards.dart';
import '../../core/widgets/section_header.dart';
import '../../data/mock_data.dart';
import '../../data/models/business_model.dart';
import '../../data/models/content_models.dart';

/// Asosiy ekran (Home) — barcha bloklar TZ 4-bo'lim bo'yicha.
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: Column(
        children: <Widget>[
          const _HomeHeader(),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
              children: <Widget>[
                const _StoriesRow(),
                const SizedBox(height: 20),
                const _BannerCarousel(),
                const SizedBox(height: 20),
                const _SavingsCard(),
                const SizedBox(height: 16),
                Row(
                  children: <Widget>[
                    Expanded(child: _UsageCard()),
                    const SizedBox(width: 12),
                    Expanded(child: _FavoritesCard()),
                  ],
                ),
                const SizedBox(height: 8),
                SectionHeader(title: 'Sizga yoqishi mumkin', actionLabel: "Ko'proq", onAction: () {}),
                _HorizontalBusinessList(items: MockData.businesses),
                const SizedBox(height: 8),
                SectionHeader(title: "Yangi qo'shildi", actionLabel: 'Barchasi', onAction: () {}),
                _HorizontalBusinessList(
                  items: MockData.businesses.where((BusinessModel b) => b.isNew).toList(),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// ─────────────────────────── Header ───────────────────────────
class _HomeHeader extends StatelessWidget {
  const _HomeHeader();

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
      child: Row(
        children: <Widget>[
          const Icon(Icons.location_on, color: AppColors.gold, size: 20),
          const SizedBox(width: 4),
          Text('Toshkent, Yunusobod',
              style: AppTextStyles.body.copyWith(fontWeight: FontWeight.w600)),
          const Icon(Icons.keyboard_arrow_down_rounded, color: AppColors.textSecondary, size: 20),
          const Spacer(),
          _circleButton(Icons.search_rounded, () => context.push(AppRoutes.search)),
          const SizedBox(width: 10),
          Stack(
            children: <Widget>[
              _circleButton(Icons.notifications_none_rounded, () => context.push(AppRoutes.notifications)),
              Positioned(
                right: 6,
                top: 6,
                child: Container(
                  width: 16,
                  height: 16,
                  decoration: const BoxDecoration(color: AppColors.danger, shape: BoxShape.circle),
                  alignment: Alignment.center,
                  child: Text('2', style: AppTextStyles.label.copyWith(fontSize: 9)),
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _circleButton(IconData icon, VoidCallback onTap) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 44,
        height: 44,
        decoration: BoxDecoration(
          color: AppColors.card,
          shape: BoxShape.circle,
          boxShadow: <BoxShadow>[
            BoxShadow(color: AppColors.shadowDark, offset: const Offset(3, 3), blurRadius: 6),
            BoxShadow(color: AppColors.shadowLight.withOpacity(0.4), offset: const Offset(-3, -3), blurRadius: 6),
          ],
        ),
        child: Icon(icon, color: AppColors.white, size: 22),
      ),
    );
  }
}

// ─────────────────────────── Stories ───────────────────────────
class _StoriesRow extends StatelessWidget {
  const _StoriesRow();

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 92,
      child: ListView.separated(
        scrollDirection: Axis.horizontal,
        itemCount: MockData.stories.length,
        separatorBuilder: (_, __) => const SizedBox(width: 14),
        itemBuilder: (_, int i) {
          final StoryModel s = MockData.stories[i];
          return Column(
            children: <Widget>[
              Container(
                padding: const EdgeInsets.all(2.5),
                decoration: BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: s.seen ? null : AppColors.goldGradient,
                  border: s.seen ? Border.all(color: AppColors.border, width: 2) : null,
                ),
                child: CircleAvatar(
                  radius: 30,
                  backgroundColor: Color(s.avatarColor),
                  child: const Icon(Icons.storefront_rounded, color: Colors.white70, size: 24),
                ),
              ),
              const SizedBox(height: 6),
              SizedBox(
                width: 64,
                child: Text(s.businessName,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    textAlign: TextAlign.center,
                    style: AppTextStyles.caption.copyWith(fontSize: 11)),
              ),
            ],
          );
        },
      ),
    );
  }
}

// ─────────────────────────── Banner carousel ───────────────────────────
class _BannerCarousel extends StatefulWidget {
  const _BannerCarousel();

  @override
  State<_BannerCarousel> createState() => _BannerCarouselState();
}

class _BannerCarouselState extends State<_BannerCarousel> {
  final PageController _controller = PageController(viewportFraction: 0.92);
  Timer? _timer;
  int _index = 0;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(seconds: 4), (_) {
      if (!_controller.hasClients) return;
      final int next = (_index + 1) % MockData.banners.length;
      _controller.animateToPage(next, duration: AppDimensions.animMedium, curve: Curves.easeOut);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: <Widget>[
        SizedBox(
          height: 150,
          child: PageView.builder(
            controller: _controller,
            itemCount: MockData.banners.length,
            onPageChanged: (int i) => setState(() => _index = i),
            itemBuilder: (_, int i) {
              final PromotionModel b = MockData.banners[i];
              return GestureDetector(
                onTap: () => context.push('${AppRoutes.business}/${b.businessId}'),
                child: Container(
                  margin: const EdgeInsets.symmetric(horizontal: 4),
                  padding: const EdgeInsets.all(AppDimensions.paddingLg),
                  decoration: BoxDecoration(
                    borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
                    gradient: LinearGradient(
                      colors: b.gradientColors.map((int c) => Color(c)).toList(),
                      begin: Alignment.topLeft,
                      end: Alignment.bottomRight,
                    ),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: <Widget>[
                      Text(b.businessName, style: AppTextStyles.caption.copyWith(color: Colors.white70)),
                      const SizedBox(height: 6),
                      Text(b.title,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: AppTextStyles.h2.copyWith(fontSize: 20)),
                      const SizedBox(height: 6),
                      Text(b.description,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: AppTextStyles.caption.copyWith(color: Colors.white)),
                    ],
                  ),
                ),
              );
            },
          ),
        ),
        const SizedBox(height: 10),
        Row(
          mainAxisAlignment: MainAxisAlignment.center,
          children: List<Widget>.generate(MockData.banners.length, (int i) {
            final bool active = i == _index;
            return AnimatedContainer(
              duration: AppDimensions.animFast,
              margin: const EdgeInsets.symmetric(horizontal: 3),
              width: active ? 20 : 7,
              height: 7,
              decoration: BoxDecoration(
                color: active ? AppColors.gold : AppColors.border,
                borderRadius: BorderRadius.circular(4),
              ),
            );
          }),
        ),
      ],
    );
  }
}

// ─────────────────────────── Savings card ───────────────────────────
class _SavingsCard extends StatelessWidget {
  const _SavingsCard();

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: () => context.push(AppRoutes.statistics),
      child: Container(
        padding: const EdgeInsets.all(AppDimensions.paddingLg),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
          border: Border.all(color: AppColors.gold.withOpacity(0.4)),
          boxShadow: <BoxShadow>[
            BoxShadow(color: AppColors.shadowDark, offset: const Offset(5, 5), blurRadius: 12),
          ],
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: <Widget>[
                Text('Bu oy tejagan summangiz', style: AppTextStyles.bodySecondary),
                const Icon(Icons.chevron_right_rounded, color: AppColors.textSecondary),
              ],
            ),
            const SizedBox(height: 8),
            Text(Formatters.sum(MockData.monthlySavingsTotal), style: AppTextStyles.displayGold),
            const SizedBox(height: 16),
            Row(
              children: <Widget>[
                _miniStat('Naqd', MockData.monthlySavingsCash, AppColors.success),
                const SizedBox(width: 12),
                _miniStat('Plastik', MockData.monthlySavingsCard, AppColors.info),
              ],
            ),
            const SizedBox(height: 16),
            _MiniBarChart(values: MockData.monthlySavingsChart, labels: MockData.chartMonths),
          ],
        ),
      ),
    );
  }

  Widget _miniStat(String label, int value, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(
          color: AppColors.surface,
          borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Row(
              children: <Widget>[
                Container(width: 8, height: 8, decoration: BoxDecoration(color: color, shape: BoxShape.circle)),
                const SizedBox(width: 6),
                Text(label, style: AppTextStyles.caption),
              ],
            ),
            const SizedBox(height: 4),
            Text(Formatters.sum(value),
                style: AppTextStyles.body.copyWith(fontWeight: FontWeight.w600, fontSize: 14)),
          ],
        ),
      ),
    );
  }
}

class _MiniBarChart extends StatelessWidget {
  const _MiniBarChart({required this.values, required this.labels});
  final List<double> values;
  final List<String> labels;

  @override
  Widget build(BuildContext context) {
    final double maxVal = values.reduce((double a, double b) => a > b ? a : b);
    return SizedBox(
      height: 70,
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.end,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: List<Widget>.generate(values.length, (int i) {
          final bool last = i == values.length - 1;
          final double h = 46 * (values[i] / maxVal);
          return Column(
            mainAxisAlignment: MainAxisAlignment.end,
            children: <Widget>[
              TweenAnimationBuilder<double>(
                tween: Tween<double>(begin: 0, end: h),
                duration: AppDimensions.animSlow,
                curve: Curves.easeOut,
                builder: (_, double value, __) => Container(
                  width: 18,
                  height: value,
                  decoration: BoxDecoration(
                    gradient: last
                        ? AppColors.goldGradient
                        : LinearGradient(
                            begin: Alignment.bottomCenter,
                            end: Alignment.topCenter,
                            colors: <Color>[AppColors.gold.withOpacity(0.25), AppColors.gold.withOpacity(0.5)],
                          ),
                    borderRadius: BorderRadius.circular(6),
                  ),
                ),
              ),
              const SizedBox(height: 6),
              Text(labels[i], style: AppTextStyles.caption.copyWith(fontSize: 10)),
            ],
          );
        }),
      ),
    );
  }
}

// ─────────────────────────── Usage + Favorites ───────────────────────────
class _UsageCard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppDimensions.paddingMd),
      decoration: _boxDecoration(),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          const Icon(Icons.local_offer_rounded, color: AppColors.gold),
          const SizedBox(height: 10),
          Text('${MockData.monthlyUsageCount} marta', style: AppTextStyles.h2.copyWith(fontSize: 22)),
          const SizedBox(height: 2),
          Text('Bu oy chegirmalar', style: AppTextStyles.caption),
        ],
      ),
    );
  }
}

class _FavoritesCard extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppDimensions.paddingMd),
      decoration: _boxDecoration(),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          const Icon(Icons.favorite_rounded, color: AppColors.danger),
          const SizedBox(height: 10),
          Text('${MockData.favoritesCount} ta', style: AppTextStyles.h2.copyWith(fontSize: 22)),
          const SizedBox(height: 2),
          Text('Sevimli joylarim', style: AppTextStyles.caption),
        ],
      ),
    );
  }
}

BoxDecoration _boxDecoration() {
  return BoxDecoration(
    color: AppColors.card,
    borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
    boxShadow: <BoxShadow>[
      BoxShadow(color: AppColors.shadowDark, offset: const Offset(4, 4), blurRadius: 10),
    ],
  );
}

// ─────────────────────────── Horizontal business list ───────────────────────────
class _HorizontalBusinessList extends StatelessWidget {
  const _HorizontalBusinessList({required this.items});
  final List<BusinessModel> items;

  @override
  Widget build(BuildContext context) {
    if (items.isEmpty) {
      return Padding(
        padding: const EdgeInsets.symmetric(vertical: 16),
        child: Text("Hozircha bo'sh", style: AppTextStyles.caption),
      );
    }
    return SizedBox(
      height: 210,
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        itemCount: items.length,
        itemBuilder: (_, int i) => BusinessMiniCard(business: items[i]),
      ),
    );
  }
}
