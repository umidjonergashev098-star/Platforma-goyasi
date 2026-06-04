import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/neu_box.dart';
import '../../core/widgets/primary_button.dart';

class _Permission {
  const _Permission(this.icon, this.title, this.subtitle, this.level);
  final IconData icon;
  final String title;
  final String subtitle;
  final String level; // MAJBURIY / TAVSIYA / IXTIYORIY
}

/// Ruxsatlar so'rash ekrani (TZ — geo va kamera majburiy).
class PermissionsScreen extends StatelessWidget {
  const PermissionsScreen({super.key});

  static const List<_Permission> _items = <_Permission>[
    _Permission(Icons.location_on_outlined, 'Geolokatsiya',
        'Eng yaqin bizneslarni aniqlash va QR geo-lock uchun', 'MAJBURIY'),
    _Permission(Icons.photo_camera_outlined, 'Kamera',
        'QR skanerlash va profil rasmini olish uchun', 'MAJBURIY'),
    _Permission(Icons.notifications_none_rounded, 'Push xabarnomalar',
        'Aksiyalar, obuna va yangiliklar haqida xabar', 'TAVSIYA'),
    _Permission(Icons.contacts_outlined, 'Kontaktlar',
        "Do'stlaringiz ilovadan foydalanayotganini ko'rish", 'IXTIYORIY'),
  ];

  Color _levelColor(String level) {
    switch (level) {
      case 'MAJBURIY':
        return AppColors.danger;
      case 'TAVSIYA':
        return AppColors.gold;
      default:
        return AppColors.textSecondary;
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: <Widget>[
            Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingLg),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  const SizedBox(height: 16),
                  Text('Ilova uchun ruxsatlar', style: AppTextStyles.h2),
                  const SizedBox(height: 8),
                  Text(
                    "OnePass to'liq ishlashi uchun quyidagi ruxsatlarni bering",
                    style: AppTextStyles.bodySecondary,
                  ),
                ],
              ),
            ),
            Expanded(
              child: ListView.separated(
                padding: const EdgeInsets.symmetric(horizontal: AppDimensions.paddingLg),
                itemCount: _items.length,
                separatorBuilder: (_, __) => const SizedBox(height: 14),
                itemBuilder: (_, int i) {
                  final _Permission p = _items[i];
                  return NeuBox(
                    child: Row(
                      children: <Widget>[
                        Container(
                          width: 48,
                          height: 48,
                          decoration: BoxDecoration(
                            color: AppColors.surface,
                            borderRadius: BorderRadius.circular(14),
                          ),
                          child: Icon(p.icon, color: AppColors.gold),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: <Widget>[
                              Row(
                                children: <Widget>[
                                  Expanded(child: Text(p.title, style: AppTextStyles.h3)),
                                  Container(
                                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                    decoration: BoxDecoration(
                                      color: _levelColor(p.level).withOpacity(0.15),
                                      borderRadius: BorderRadius.circular(6),
                                    ),
                                    child: Text(
                                      p.level,
                                      style: AppTextStyles.label.copyWith(
                                        color: _levelColor(p.level),
                                        fontSize: 9,
                                      ),
                                    ),
                                  ),
                                ],
                              ),
                              const SizedBox(height: 4),
                              Text(p.subtitle, style: AppTextStyles.caption),
                            ],
                          ),
                        ),
                      ],
                    ),
                  );
                },
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingLg),
              child: Column(
                children: <Widget>[
                  PrimaryButton(
                    label: 'Ruxsatlar berish',
                    // Demo: permission_handler haqiqiy build'da chaqiriladi.
                    onPressed: () => context.go(AppRoutes.subscription),
                  ),
                  const SizedBox(height: 8),
                  TextButton(
                    onPressed: () => context.go(AppRoutes.subscription),
                    child: Text('Keyinroq', style: AppTextStyles.caption),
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
