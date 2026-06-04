import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_text_styles.dart';

/// OnePass brend logotipi — tilla gradient "1" belgisi + matn.
class BrandLogo extends StatelessWidget {
  const BrandLogo({super.key, this.size = 88, this.showText = true});

  final double size;
  final bool showText;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: <Widget>[
        Container(
          width: size,
          height: size,
          decoration: BoxDecoration(
            gradient: AppColors.goldGradient,
            borderRadius: BorderRadius.circular(size * 0.28),
            boxShadow: <BoxShadow>[
              BoxShadow(
                color: AppColors.gold.withOpacity(0.35),
                blurRadius: 24,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          alignment: Alignment.center,
          child: Text(
            '1',
            style: TextStyle(
              fontFamily: AppTextStyles.fontFamily,
              fontSize: size * 0.55,
              fontWeight: FontWeight.w900,
              color: AppColors.background,
              height: 1,
            ),
          ),
        ),
        if (showText) ...<Widget>[
          SizedBox(height: size * 0.18),
          Text.rich(
            TextSpan(
              children: <InlineSpan>[
                const TextSpan(text: 'One', style: TextStyle(color: AppColors.white)),
                TextSpan(text: 'Pass', style: TextStyle(color: AppColors.gold)),
              ],
            ),
            style: AppTextStyles.h1.copyWith(letterSpacing: 1.5),
          ),
        ],
      ],
    );
  }
}
