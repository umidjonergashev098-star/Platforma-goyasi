import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:go_router/go_router.dart';

import '../../core/router/app_routes.dart';
import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';

/// SMS kod tasdiqlash — 6 ta katakcha, avtomatik tekshiruv.
class OtpScreen extends StatefulWidget {
  const OtpScreen({super.key, required this.phone});
  final String phone;

  @override
  State<OtpScreen> createState() => _OtpScreenState();
}

class _OtpScreenState extends State<OtpScreen> {
  static const int _length = 6;
  final List<TextEditingController> _controllers =
      List<TextEditingController>.generate(_length, (_) => TextEditingController());
  final List<FocusNode> _nodes = List<FocusNode>.generate(_length, (_) => FocusNode());

  Timer? _timer;
  int _seconds = 90;
  bool _error = false;
  bool _verifying = false;

  String get _code => _controllers.map((TextEditingController c) => c.text).join();

  @override
  void initState() {
    super.initState();
    _startTimer();
    WidgetsBinding.instance.addPostFrameCallback((_) => _nodes.first.requestFocus());
  }

  void _startTimer() {
    _seconds = 90;
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (Timer t) {
      if (_seconds == 0) {
        t.cancel();
        setState(() {});
      } else {
        setState(() => _seconds--);
      }
    });
  }

  void _onChanged(int i, String value) {
    setState(() => _error = false);
    if (value.isNotEmpty && i < _length - 1) {
      _nodes[i + 1].requestFocus();
    } else if (value.isEmpty && i > 0) {
      _nodes[i - 1].requestFocus();
    }
    if (_code.length == _length) _verify();
  }

  Future<void> _verify() async {
    FocusScope.of(context).unfocus();
    setState(() => _verifying = true);
    await Future<void>.delayed(const Duration(milliseconds: 600));
    if (!mounted) return;
    setState(() => _verifying = false);
    // Demo: har qanday 6 raqamli kod qabul qilinadi.
    context.go(AppRoutes.profileSetup);
  }

  String get _timerLabel {
    final String m = (_seconds ~/ 60).toString().padLeft(2, '0');
    final String s = (_seconds % 60).toString().padLeft(2, '0');
    return '$m:$s';
  }

  @override
  void dispose() {
    _timer?.cancel();
    for (final TextEditingController c in _controllers) {
      c.dispose();
    }
    for (final FocusNode n in _nodes) {
      n.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(leading: const BackButton()),
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(AppDimensions.paddingLg),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              const SizedBox(height: 16),
              Text('SMS kodni kiriting', style: AppTextStyles.h2),
              const SizedBox(height: 8),
              Text(
                '${widget.phone} raqamiga 6 xonali kod yuborildi',
                style: AppTextStyles.bodySecondary,
              ),
              const SizedBox(height: 40),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: List<Widget>.generate(_length, _buildBox),
              ),
              const SizedBox(height: 16),
              if (_error)
                Text("Noto'g'ri kod. Qayta urinib ko'ring",
                    style: AppTextStyles.caption.copyWith(color: AppColors.danger)),
              const SizedBox(height: 24),
              Center(
                child: _seconds > 0
                    ? Text('Qayta yuborish: $_timerLabel',
                        style: AppTextStyles.bodySecondary.copyWith(color: AppColors.gold))
                    : TextButton(
                        onPressed: () {
                          for (final TextEditingController c in _controllers) {
                            c.clear();
                          }
                          _nodes.first.requestFocus();
                          _startTimer();
                        },
                        child: Text('Qayta yuborish',
                            style: AppTextStyles.body.copyWith(color: AppColors.gold)),
                      ),
              ),
              const Spacer(),
              if (_verifying)
                const Center(
                  child: CircularProgressIndicator(
                    valueColor: AlwaysStoppedAnimation<Color>(AppColors.gold),
                  ),
                ),
              const SizedBox(height: 24),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildBox(int i) {
    final bool filled = _controllers[i].text.isNotEmpty;
    return SizedBox(
      width: 48,
      height: 58,
      child: TextField(
        controller: _controllers[i],
        focusNode: _nodes[i],
        textAlign: TextAlign.center,
        keyboardType: TextInputType.number,
        maxLength: 1,
        cursorColor: AppColors.gold,
        style: AppTextStyles.h2,
        inputFormatters: <TextInputFormatter>[FilteringTextInputFormatter.digitsOnly],
        decoration: InputDecoration(
          counterText: '',
          filled: true,
          fillColor: AppColors.surface,
          contentPadding: EdgeInsets.zero,
          enabledBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
            borderSide: BorderSide(
              color: _error
                  ? AppColors.danger
                  : (filled ? AppColors.gold : AppColors.border),
            ),
          ),
          focusedBorder: OutlineInputBorder(
            borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
            borderSide: const BorderSide(color: AppColors.gold, width: 1.6),
          ),
        ),
        onChanged: (String v) => _onChanged(i, v),
      ),
    );
  }
}
