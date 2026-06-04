import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/utils/formatters.dart';
import '../../core/widgets/primary_button.dart';
import '../../data/mock_data.dart';
import '../../data/models/subscription_plan.dart';

/// Obuna tanlash — 4 tarif. Birinchi kirishda 10 daqiqa bepul Standart.
class SubscriptionScreen extends StatelessWidget {
  const SubscriptionScreen({super.key});

  void _select(BuildContext context, SubscriptionPlan plan) {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: AppColors.card,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusModal)),
      ),
      builder: (BuildContext ctx) {
        return Padding(
          padding: const EdgeInsets.all(AppDimensions.paddingLg),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              const Icon(Icons.workspace_premium_rounded, color: AppColors.gold, size: 48),
              const SizedBox(height: 12),
              Text('${plan.name} tarifi', style: AppTextStyles.h2),
              const SizedBox(height: 8),
              Text(
                'To\'lov usulini tanlang: Payme / Click / Uzum / Karta',
                style: AppTextStyles.bodySecondary,
                textAlign: TextAlign.center,
              ),
              const SizedBox(height: 24),
              PrimaryButton(
                label: '${Formatters.sum(plan.priceMonthly)} / oy — to\'lash',
                onPressed: () {
                  Navigator.of(ctx).pop();
                  context.go(AppRoutes.home);
                },
              ),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Tarif tanlang'),
        actions: <Widget>[
          TextButton(
            onPressed: () => context.go(AppRoutes.home),
            child: Text("O'tkazib yuborish", style: AppTextStyles.caption),
          ),
        ],
      ),
      body: SafeArea(
        child: Column(
          children: <Widget>[
            Container(
              margin: const EdgeInsets.all(AppDimensions.paddingMd),
              padding: const EdgeInsets.all(AppDimensions.paddingMd),
              decoration: BoxDecoration(
                color: AppColors.gold.withOpacity(0.12),
                borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
                border: Border.all(color: AppColors.gold.withOpacity(0.4)),
              ),
              child: Row(
                children: <Widget>[
                  const Icon(Icons.card_giftcard_rounded, color: AppColors.gold),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Text(
                      'Birinchi kirish — 10 daqiqa bepul Standart sinov!',
                      style: AppTextStyles.caption.copyWith(color: AppColors.goldLight),
                    ),
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.all(AppDimensions.paddingMd),
                itemCount: MockData.plans.length,
                separatorBuilder: (_, __) => const SizedBox(height: 16),
                itemBuilder: (_, int i) => _PlanCard(
                  plan: MockData.plans[i],
                  onSelect: () => _select(context, MockData.plans[i]),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _PlanCard extends StatelessWidget {
  const _PlanCard({required this.plan, required this.onSelect});
  final SubscriptionPlan plan;
  final VoidCallback onSelect;

  @override
  Widget build(BuildContext context) {
    final bool highlight = plan.isPopular || plan.isExclusive;
    return Container(
      padding: const EdgeInsets.all(AppDimensions.paddingLg),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
        border: Border.all(
          color: highlight ? AppColors.gold : AppColors.border,
          width: highlight ? 1.6 : 1,
        ),
        boxShadow: <BoxShadow>[
          BoxShadow(color: AppColors.shadowDark, offset: const Offset(6, 6), blurRadius: 14),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            children: <Widget>[
              Text(plan.name, style: AppTextStyles.h2.copyWith(color: AppColors.gold)),
              const SizedBox(width: 8),
              if (plan.isPopular) _badge('TAVSIYA ETILADI'),
              if (plan.isExclusive) _badge('PREMIUM'),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            crossAxisAlignment: CrossAxisAlignment.baseline,
            textBaseline: TextBaseline.alphabetic,
            children: <Widget>[
              Text(Formatters.number(plan.priceMonthly), style: AppTextStyles.h1),
              const SizedBox(width: 4),
              Text("so'm / oy", style: AppTextStyles.caption),
            ],
          ),
          const SizedBox(height: 16),
          ...plan.features.map(
            (String f) => Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: Row(
                children: <Widget>[
                  const Icon(Icons.check_circle_rounded, color: AppColors.success, size: 18),
                  const SizedBox(width: 10),
                  Expanded(child: Text(f, style: AppTextStyles.bodySecondary)),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          PrimaryButton(label: 'Tanlash', onPressed: onSelect),
        ],
      ),
    );
  }

  Widget _badge(String text) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        gradient: AppColors.goldGradient,
        borderRadius: BorderRadius.circular(8),
      ),
      child: Text(text, style: AppTextStyles.label.copyWith(color: AppColors.background, fontSize: 9)),
    );
  }
}
