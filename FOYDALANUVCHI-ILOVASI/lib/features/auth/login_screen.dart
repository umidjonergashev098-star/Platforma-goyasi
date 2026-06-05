import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/brand_logo.dart';
import '../../core/widgets/primary_button.dart';

/// Telefon raqamini "XX XXX XX XX" ko'rinishida formatlovchi.
class _UzPhoneFormatter extends TextInputFormatter {
  @override
  TextEditingValue formatEditUpdate(TextEditingValue oldValue, TextEditingValue newValue) {
    final String digits = newValue.text.replaceAll(RegExp(r'\D'), '');
    final String capped = digits.length > 9 ? digits.substring(0, 9) : digits;
    final StringBuffer out = StringBuffer();
    for (int i = 0; i < capped.length; i++) {
      if (i == 2 || i == 5 || i == 7) out.write(' ');
      out.write(capped[i]);
    }
    final String text = out.toString();
    return TextEditingValue(
      text: text,
      selection: TextSelection.collapsed(offset: text.length),
    );
  }
}

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final TextEditingController _controller = TextEditingController();
  bool _loading = false;

  bool get _valid => _controller.text.replaceAll(RegExp(r'\D'), '').length == 9;

  Future<void> _submit() async {
    if (!_valid) return;
    setState(() => _loading = true);
    // Demo: OTP yuborishni taqlid qilamiz (backend ulanmagunicha).
    await Future<void>.delayed(const Duration(milliseconds: 700));
    if (!mounted) return;
    setState(() => _loading = false);
    final String phone = '+998 ${_controller.text}';
    context.push('${AppRoutes.otp}?phone=${Uri.encodeComponent(phone)}');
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
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(AppDimensions.paddingLg),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              const SizedBox(height: 32),
              const Center(child: BrandLogo(size: 64)),
              const SizedBox(height: 48),
              Text("Kirish yoki Ro'yxatdan o'tish", style: AppTextStyles.h2),
              const SizedBox(height: 8),
              Text('Telefon raqamingizni kiriting', style: AppTextStyles.bodySecondary),
              const SizedBox(height: 32),
              _PhoneField(controller: _controller, onChanged: () => setState(() {})),
              const SizedBox(height: 32),
              PrimaryButton(
                label: 'SMS yuborish',
                loading: _loading,
                enabled: _valid,
                onPressed: _submit,
              ),
              const SizedBox(height: 24),
              Center(
                child: Text(
                  "Davom etish orqali siz Foydalanish shartlari va\nMaxfiylik siyosatiga rozilik bildirasiz",
                  textAlign: TextAlign.center,
                  style: AppTextStyles.caption.copyWith(fontSize: 12),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _PhoneField extends StatelessWidget {
  const _PhoneField({required this.controller, required this.onChanged});
  final TextEditingController controller;
  final VoidCallback onChanged;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
        border: Border.all(color: AppColors.border),
      ),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: <Widget>[
          const Text('🇺🇿', style: TextStyle(fontSize: 22)),
          const SizedBox(width: 8),
          Text('+998', style: AppTextStyles.body.copyWith(fontWeight: FontWeight.w600)),
          Container(
            width: 1,
            height: 28,
            margin: const EdgeInsets.symmetric(horizontal: 12),
            color: AppColors.border,
          ),
          Expanded(
            child: TextField(
              controller: controller,
              autofocus: true,
              keyboardType: TextInputType.number,
              style: AppTextStyles.body.copyWith(letterSpacing: 1.5),
              cursorColor: AppColors.gold,
              inputFormatters: <TextInputFormatter>[_UzPhoneFormatter()],
              onChanged: (_) => onChanged(),
              decoration: const InputDecoration(
                hintText: 'XX XXX XX XX',
                filled: false,
                border: InputBorder.none,
                enabledBorder: InputBorder.none,
                focusedBorder: InputBorder.none,
                contentPadding: EdgeInsets.symmetric(vertical: 16),
              ),
            ),
          ),
        ],
      ),
    );
  }
}
