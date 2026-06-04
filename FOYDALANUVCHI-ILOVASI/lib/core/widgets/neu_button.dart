import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../theme/app_dimensions.dart';
import 'neu_box.dart';

/// Bosilganda scale-down (0.95x) + haptic beradigan Neumorphic tugma.
///
/// TZ: "Har qanday tugma bosilganda — Scale down (0.95x) + haptic feedback, 150ms".
class NeuButton extends StatefulWidget {
  const NeuButton({
    super.key,
    required this.child,
    required this.onTap,
    this.padding = const EdgeInsets.all(AppDimensions.paddingMd),
    this.radius = AppDimensions.radiusButton,
    this.color,
    this.enableHaptic = true,
  });

  final Widget child;
  final VoidCallback? onTap;
  final EdgeInsetsGeometry padding;
  final double radius;
  final Color? color;
  final bool enableHaptic;

  @override
  State<NeuButton> createState() => _NeuButtonState();
}

class _NeuButtonState extends State<NeuButton> {
  bool _pressed = false;

  void _setPressed(bool value) {
    if (widget.onTap == null) return;
    setState(() => _pressed = value);
  }

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTapDown: (_) => _setPressed(true),
      onTapCancel: () => _setPressed(false),
      onTapUp: (_) => _setPressed(false),
      onTap: widget.onTap == null
          ? null
          : () {
              if (widget.enableHaptic) HapticFeedback.lightImpact();
              widget.onTap!.call();
            },
      child: AnimatedScale(
        scale: _pressed ? 0.95 : 1.0,
        duration: AppDimensions.animFast,
        curve: Curves.easeOut,
        child: NeuBox(
          pressed: _pressed,
          radius: widget.radius,
          color: widget.color,
          padding: widget.padding,
          child: widget.child,
        ),
      ),
    );
  }
}
