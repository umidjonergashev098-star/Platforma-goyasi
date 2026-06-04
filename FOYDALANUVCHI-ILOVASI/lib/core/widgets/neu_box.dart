import 'package:flutter/material.dart';

import '../theme/app_colors.dart';
import '../theme/app_dimensions.dart';

/// Neumorphism konteyner — ikki tomonlama soya (quyuq + yorug').
///
/// [pressed] true bo'lganda ichki (inset) soya effekti beradi.
class NeuBox extends StatelessWidget {
  const NeuBox({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.all(AppDimensions.paddingMd),
    this.radius = AppDimensions.radiusCard,
    this.color,
    this.pressed = false,
    this.intensity = 1,
    this.gradient,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double radius;
  final Color? color;
  final bool pressed;
  final double intensity;
  final Gradient? gradient;

  @override
  Widget build(BuildContext context) {
    final double blur = 8 * intensity;
    final double offset = 4 * intensity;

    return AnimatedContainer(
      duration: AppDimensions.animFast,
      curve: Curves.easeOut,
      padding: padding,
      decoration: BoxDecoration(
        color: gradient == null ? (color ?? AppColors.card) : null,
        gradient: gradient,
        borderRadius: BorderRadius.circular(radius),
        boxShadow: pressed
            ? null // inset soya BoxShadow bilan ifodalanmaydi; bosilgan holatda tekis
            : <BoxShadow>[
                BoxShadow(
                  color: AppColors.shadowDark,
                  offset: Offset(offset, offset),
                  blurRadius: blur,
                ),
                BoxShadow(
                  color: AppColors.shadowLight.withOpacity(0.55),
                  offset: Offset(-offset, -offset),
                  blurRadius: blur,
                ),
              ],
        border: pressed
            ? Border.all(color: AppColors.shadowDark, width: 1.2)
            : null,
      ),
      child: child,
    );
  }
}
