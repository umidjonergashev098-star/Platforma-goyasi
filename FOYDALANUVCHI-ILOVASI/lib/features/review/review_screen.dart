import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/primary_button.dart';

/// Baho berish (Tab 6) — yulduz baholash + sharh turi (matn/rasm/video/storis).
class ReviewScreen extends StatefulWidget {
  const ReviewScreen({super.key});

  @override
  State<ReviewScreen> createState() => _ReviewScreenState();
}

class _ReviewScreenState extends State<ReviewScreen> {
  int _rating = 0;
  int _type = 0;
  final TextEditingController _comment = TextEditingController();

  static const List<String> _labels = <String>['', 'Yomon', 'Qoniqarsiz', "O'rtacha", 'Yaxshi', "A'lo!"];
  static const List<_ReviewType> _types = <_ReviewType>[
    _ReviewType(Icons.edit_outlined, 'Matn'),
    _ReviewType(Icons.photo_camera_outlined, 'Rasm'),
    _ReviewType(Icons.videocam_outlined, 'Video'),
    _ReviewType(Icons.auto_stories_outlined, 'Storis'),
  ];

  void _submit() {
    showDialog<void>(
      context: context,
      builder: (BuildContext ctx) => AlertDialog(
        backgroundColor: AppColors.card,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppDimensions.radiusModal)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            const Icon(Icons.check_circle_rounded, color: AppColors.success, size: 56),
            const SizedBox(height: 12),
            Text('Rahmat! Bahongiz qabul qilindi', style: AppTextStyles.h3, textAlign: TextAlign.center),
            const SizedBox(height: 8),
            Text('Sharhingiz biznes storisiga joylandi', style: AppTextStyles.caption, textAlign: TextAlign.center),
          ],
        ),
        actions: <Widget>[
          TextButton(
            onPressed: () {
              Navigator.of(ctx).pop();
              setState(() {
                _rating = 0;
                _comment.clear();
              });
            },
            child: Text('Yopish', style: AppTextStyles.body.copyWith(color: AppColors.gold)),
          ),
        ],
      ),
    );
  }

  @override
  void dispose() {
    _comment.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: ListView(
        padding: const EdgeInsets.all(AppDimensions.paddingLg),
        children: <Widget>[
          Text('Baho berish', style: AppTextStyles.h1),
          const SizedBox(height: 4),
          Text('Caffe Mocco ni baholang', style: AppTextStyles.bodySecondary),
          const SizedBox(height: 32),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: List<Widget>.generate(5, (int i) {
              final bool filled = i < _rating;
              return GestureDetector(
                onTap: () => setState(() => _rating = i + 1),
                child: AnimatedScale(
                  scale: filled ? 1.1 : 1.0,
                  duration: AppDimensions.animFast,
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 6),
                    child: Icon(
                      filled ? Icons.star_rounded : Icons.star_outline_rounded,
                      color: filled ? AppColors.gold : AppColors.border,
                      size: 44,
                    ),
                  ),
                ),
              );
            }),
          ),
          const SizedBox(height: 12),
          Center(
            child: Text(
              _rating == 0 ? 'Yulduzlarni tanlang' : _labels[_rating],
              style: AppTextStyles.h3.copyWith(color: _rating == 0 ? AppColors.textSecondary : AppColors.gold),
            ),
          ),
          const SizedBox(height: 32),
          Text('Sharh turi', style: AppTextStyles.h3),
          const SizedBox(height: 12),
          Row(
            children: List<Widget>.generate(_types.length, (int i) {
              final bool active = i == _type;
              return Expanded(
                child: GestureDetector(
                  onTap: () => setState(() => _type = i),
                  child: Container(
                    margin: const EdgeInsets.symmetric(horizontal: 4),
                    padding: const EdgeInsets.symmetric(vertical: 16),
                    decoration: BoxDecoration(
                      color: active ? AppColors.gold.withOpacity(0.15) : AppColors.card,
                      borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
                      border: Border.all(color: active ? AppColors.gold : AppColors.border),
                    ),
                    child: Column(
                      children: <Widget>[
                        Icon(_types[i].icon, color: active ? AppColors.gold : AppColors.textSecondary),
                        const SizedBox(height: 6),
                        Text(_types[i].label,
                            style: AppTextStyles.caption.copyWith(
                                color: active ? AppColors.gold : AppColors.textSecondary, fontSize: 11)),
                      ],
                    ),
                  ),
                ),
              );
            }),
          ),
          const SizedBox(height: 20),
          TextField(
            controller: _comment,
            maxLines: 4,
            maxLength: 500,
            style: AppTextStyles.body,
            cursorColor: AppColors.gold,
            decoration: const InputDecoration(hintText: 'Fikringizni yozing...', alignLabelWithHint: true),
          ),
          const SizedBox(height: 16),
          PrimaryButton(
            label: 'Yuborish',
            enabled: _rating > 0,
            onPressed: _submit,
          ),
          const SizedBox(height: 16),
          Container(
            padding: const EdgeInsets.all(AppDimensions.paddingMd),
            decoration: BoxDecoration(
              color: AppColors.gold.withOpacity(0.08),
              borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
            ),
            child: Row(
              children: <Widget>[
                const Icon(Icons.info_outline_rounded, color: AppColors.gold, size: 18),
                const SizedBox(width: 10),
                Expanded(
                  child: Text('Baho faqat QR orqali tashrif buyurgan joyga qo\'yiladi (kuniga 1 marta)',
                      style: AppTextStyles.caption.copyWith(fontSize: 11)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ReviewType {
  const _ReviewType(this.icon, this.label);
  final IconData icon;
  final String label;
}
