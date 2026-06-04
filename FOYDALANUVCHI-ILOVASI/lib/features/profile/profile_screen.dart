import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/utils/formatters.dart';
import '../../data/mock_data.dart';

/// Profil (Tab 7) — shaxsiy kabinet, tarif, statistika, menyu.
class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
        children: <Widget>[
          _header(),
          const SizedBox(height: 20),
          _tariffCard(context),
          const SizedBox(height: 16),
          _statsRow(),
          const SizedBox(height: 20),
          _menu(context),
          const SizedBox(height: 20),
          Center(
            child: Text('Akkauntdan chiqish',
                style: AppTextStyles.body.copyWith(color: AppColors.danger, fontWeight: FontWeight.w600)),
          ),
          const SizedBox(height: 24),
          Text(
            'OOO ONEPASS NASIB  |  INN: 312748513\nFarg\'ona sh., Qirguli mfy, Yangi Asr ko\'chasi 138a',
            textAlign: TextAlign.center,
            style: AppTextStyles.caption.copyWith(fontSize: 10, color: AppColors.textHint),
          ),
        ],
      ),
    );
  }

  Widget _header() {
    return Row(
      children: <Widget>[
        Container(
          width: 72,
          height: 72,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: AppColors.card,
            border: Border.all(color: AppColors.gold, width: 2),
          ),
          child: const Icon(Icons.person_rounded, color: AppColors.textSecondary, size: 36),
        ),
        const SizedBox(width: 16),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              Text('Aziz Karimov', style: AppTextStyles.h2),
              const SizedBox(height: 4),
              Text('+998 90 123 45 67', style: AppTextStyles.bodySecondary),
              const SizedBox(height: 6),
              Row(
                children: <Widget>[
                  const Icon(Icons.verified_rounded, color: AppColors.success, size: 16),
                  const SizedBox(width: 4),
                  Text('Tasdiqlangan',
                      style: AppTextStyles.caption.copyWith(color: AppColors.success)),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }

  Widget _tariffCard(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(AppDimensions.paddingLg),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: <Color>[Color(0xFF2A2415), Color(0xFF1A1A1A)],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
        border: Border.all(color: AppColors.gold.withOpacity(0.5)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            children: <Widget>[
              const Icon(Icons.workspace_premium_rounded, color: AppColors.gold),
              const SizedBox(width: 8),
              Text('Pro tarifi', style: AppTextStyles.h3.copyWith(color: AppColors.gold)),
              const Spacer(),
              GestureDetector(
                onTap: () => context.push(AppRoutes.subscription),
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                  decoration: BoxDecoration(
                    gradient: AppColors.goldGradient,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text('Yangilash', style: AppTextStyles.label.copyWith(color: AppColors.background)),
                ),
              ),
            ],
          ),
          const SizedBox(height: 14),
          Text('12.06.2026 gacha amal qiladi', style: AppTextStyles.caption),
          const SizedBox(height: 8),
          ClipRRect(
            borderRadius: BorderRadius.circular(8),
            child: const LinearProgressIndicator(
              value: 0.65,
              minHeight: 8,
              backgroundColor: AppColors.surface,
              valueColor: AlwaysStoppedAnimation<Color>(AppColors.gold),
            ),
          ),
          const SizedBox(height: 6),
          Text('9 kun qoldi', style: AppTextStyles.caption.copyWith(color: AppColors.gold)),
        ],
      ),
    );
  }

  Widget _statsRow() {
    return Row(
      children: <Widget>[
        _statCard('Bu oy tejagan', Formatters.sum(MockData.monthlySavingsTotal), Icons.savings_outlined),
        const SizedBox(width: 12),
        _statCard('Tashriflar', '${MockData.monthlyUsageCount}', Icons.storefront_outlined),
      ],
    );
  }

  Widget _statCard(String label, String value, IconData icon) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(AppDimensions.paddingMd),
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
            Icon(icon, color: AppColors.gold, size: 22),
            const SizedBox(height: 10),
            Text(value, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTextStyles.h3.copyWith(fontSize: 16)),
            const SizedBox(height: 2),
            Text(label, style: AppTextStyles.caption.copyWith(fontSize: 11)),
          ],
        ),
      ),
    );
  }

  Widget _menu(BuildContext context) {
    final List<_MenuItem> items = <_MenuItem>[
      _MenuItem(Icons.insights_rounded, 'Statistikam', () => context.push(AppRoutes.statistics)),
      _MenuItem(Icons.favorite_border_rounded, 'Sevimli joylarim', () {}),
      _MenuItem(Icons.receipt_long_outlined, 'Tranzaksiyalar', () {}),
      _MenuItem(Icons.workspace_premium_outlined, 'Tariflar', () => context.push(AppRoutes.subscription)),
      _MenuItem(Icons.settings_outlined, 'Sozlamalar', () {}),
      _MenuItem(Icons.support_agent_outlined, 'Qo\'llab-quvvatlash', () {}),
    ];
    return Container(
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
      ),
      child: Column(
        children: List<Widget>.generate(items.length, (int i) {
          final _MenuItem item = items[i];
          return Column(
            children: <Widget>[
              ListTile(
                leading: Icon(item.icon, color: AppColors.gold),
                title: Text(item.title, style: AppTextStyles.body),
                trailing: const Icon(Icons.chevron_right_rounded, color: AppColors.textSecondary),
                onTap: item.onTap,
              ),
              if (i != items.length - 1)
                const Divider(height: 1, indent: 56, endIndent: 16),
            ],
          );
        }),
      ),
    );
  }
}

class _MenuItem {
  const _MenuItem(this.icon, this.title, this.onTap);
  final IconData icon;
  final String title;
  final VoidCallback onTap;
}
