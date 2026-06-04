import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/primary_button.dart';

/// Profil yaratish — ism (majburiy), familiya (ixtiyoriy), avatar (faqat kamera).
class ProfileSetupScreen extends StatefulWidget {
  const ProfileSetupScreen({super.key});

  @override
  State<ProfileSetupScreen> createState() => _ProfileSetupScreenState();
}

class _ProfileSetupScreenState extends State<ProfileSetupScreen> {
  final TextEditingController _name = TextEditingController();
  final TextEditingController _surname = TextEditingController();

  bool get _valid => _name.text.trim().isNotEmpty;

  void _pickAvatar() {
    // TZ: avatar FAQAT kamera orqali + yuz aniqlash (AI). Demo'da ogohlantirish.
    ScaffoldMessenger.of(context).showSnackBar(
      const SnackBar(
        content: Text('Kamera ochiladi — faqat yuz tasviri qabul qilinadi (liveness check)'),
      ),
    );
  }

  @override
  void dispose() {
    _name.dispose();
    _surname.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Profil yaratish')),
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(AppDimensions.paddingLg),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              const SizedBox(height: 8),
              Center(
                child: GestureDetector(
                  onTap: _pickAvatar,
                  child: Stack(
                    children: <Widget>[
                      Container(
                        width: AppDimensions.avatarSize,
                        height: AppDimensions.avatarSize,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: AppColors.card,
                          border: Border.all(color: AppColors.gold, width: 2),
                        ),
                        child: const Icon(Icons.person_rounded, size: 48, color: AppColors.textSecondary),
                      ),
                      Positioned(
                        right: 0,
                        bottom: 0,
                        child: Container(
                          padding: const EdgeInsets.all(8),
                          decoration: const BoxDecoration(
                            gradient: AppColors.goldGradient,
                            shape: BoxShape.circle,
                          ),
                          child: const Icon(Icons.photo_camera_rounded, size: 18, color: AppColors.background),
                        ),
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 12),
              Center(
                child: Text('Profil rasmini qo\'shing (ixtiyoriy)', style: AppTextStyles.caption),
              ),
              const SizedBox(height: 40),
              Text('Ismingiz', style: AppTextStyles.caption),
              const SizedBox(height: 8),
              TextField(
                controller: _name,
                style: AppTextStyles.body,
                cursorColor: AppColors.gold,
                onChanged: (_) => setState(() {}),
                decoration: const InputDecoration(hintText: 'Ismingiz'),
              ),
              const SizedBox(height: 20),
              Text('Familiyangiz (ixtiyoriy)', style: AppTextStyles.caption),
              const SizedBox(height: 8),
              TextField(
                controller: _surname,
                style: AppTextStyles.body,
                cursorColor: AppColors.gold,
                decoration: const InputDecoration(hintText: 'Familiyangiz'),
              ),
              const SizedBox(height: 40),
              PrimaryButton(
                label: 'Davom etish',
                enabled: _valid,
                onPressed: () => context.go(AppRoutes.permissions),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
