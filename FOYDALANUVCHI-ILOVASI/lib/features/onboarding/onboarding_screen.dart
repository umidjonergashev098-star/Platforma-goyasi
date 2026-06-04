import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/primary_button.dart';

class _Slide {
  const _Slide(this.icon, this.title, this.subtitle);
  final IconData icon;
  final String title;
  final String subtitle;
}

/// Onboarding — ilova imkoniyatlarini tanishtiruvchi slaydlar.
class OnboardingScreen extends StatefulWidget {
  const OnboardingScreen({super.key});

  @override
  State<OnboardingScreen> createState() => _OnboardingScreenState();
}

class _OnboardingScreenState extends State<OnboardingScreen> {
  final PageController _controller = PageController();
  int _index = 0;

  static const List<_Slide> _slides = <_Slide>[
    _Slide(Icons.qr_code_2_rounded, 'QR bilan tejang',
        'Bitta obuna — yuzlab hamkor bizneslarda chegirma. QR kod orqali oson va xavfsiz.'),
    _Slide(Icons.insights_rounded, 'Statistikangizni ko\'ring',
        'Har oy qancha tejayotganingizni real vaqtda kuzating — naqd va karta alohida.'),
    _Slide(Icons.auto_awesome_rounded, 'AI tavsiyalar',
        'Ilova qiziqishlaringizni o\'rganib, siz uchun eng mos joylarni taklif qiladi.'),
    _Slide(Icons.celebration_rounded, 'Boshlang!',
        'Ro\'yxatdan o\'ting va birinchi obunangizni bepul sinab ko\'ring.'),
  ];

  bool get _isLast => _index == _slides.length - 1;

  void _next() {
    if (_isLast) {
      context.go(AppRoutes.login);
    } else {
      _controller.nextPage(
        duration: AppDimensions.animMedium,
        curve: Curves.easeOut,
      );
    }
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Column(
          children: <Widget>[
            Align(
              alignment: Alignment.centerRight,
              child: Padding(
                padding: const EdgeInsets.all(AppDimensions.paddingMd),
                child: TextButton(
                  onPressed: () => context.go(AppRoutes.login),
                  child: Text(
                    "O'tkazib yuborish",
                    style: AppTextStyles.caption.copyWith(color: AppColors.textSecondary),
                  ),
                ),
              ),
            ),
            Expanded(
              child: PageView.builder(
                controller: _controller,
                itemCount: _slides.length,
                onPageChanged: (int i) => setState(() => _index = i),
                itemBuilder: (_, int i) => _SlideView(slide: _slides[i]),
              ),
            ),
            _Dots(count: _slides.length, index: _index),
            const SizedBox(height: AppDimensions.paddingLg),
            Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingLg),
              child: PrimaryButton(
                label: _isLast ? "Ro'yxatdan o'tish" : 'Keyingisi',
                onPressed: _next,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _SlideView extends StatelessWidget {
  const _SlideView({required this.slide});
  final _Slide slide;

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: AppDimensions.paddingXl),
      child: Column(
        mainAxisAlignment: MainAxisAlignment.center,
        children: <Widget>[
          Container(
            width: 180,
            height: 180,
            decoration: BoxDecoration(
              shape: BoxShape.circle,
              color: AppColors.card,
              boxShadow: <BoxShadow>[
                BoxShadow(color: AppColors.shadowDark, offset: const Offset(8, 8), blurRadius: 18),
                BoxShadow(color: AppColors.shadowLight.withOpacity(0.5), offset: const Offset(-8, -8), blurRadius: 18),
              ],
            ),
            child: Icon(slide.icon, size: 78, color: AppColors.gold),
          ),
          const SizedBox(height: 48),
          Text(slide.title, style: AppTextStyles.h1, textAlign: TextAlign.center),
          const SizedBox(height: 16),
          Text(
            slide.subtitle,
            style: AppTextStyles.bodySecondary,
            textAlign: TextAlign.center,
          ),
        ],
      ),
    );
  }
}

class _Dots extends StatelessWidget {
  const _Dots({required this.count, required this.index});
  final int count;
  final int index;

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.center,
      children: List<Widget>.generate(count, (int i) {
        final bool active = i == index;
        return AnimatedContainer(
          duration: AppDimensions.animFast,
          margin: const EdgeInsets.symmetric(horizontal: 4),
          width: active ? 24 : 8,
          height: 8,
          decoration: BoxDecoration(
            color: active ? AppColors.gold : AppColors.border,
            borderRadius: BorderRadius.circular(4),
          ),
        );
      }),
    );
  }
}
