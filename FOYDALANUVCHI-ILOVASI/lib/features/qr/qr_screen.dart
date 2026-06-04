import 'dart:async';
import 'dart:math';

import 'package:flutter/material.dart';
import 'package:qr_flutter/qr_flutter.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';

enum _QrState { loading, ready, outOfArea }

enum _PayType { cash, card }

/// QR kod ekrani (Tab 4) — dinamik, geo-tasdiqlangan, bir martalik (TZ 8).
class QrScreen extends StatefulWidget {
  const QrScreen({super.key});

  @override
  State<QrScreen> createState() => _QrScreenState();
}

class _QrScreenState extends State<QrScreen> {
  _QrState _state = _QrState.loading;
  _PayType _payType = _PayType.cash;
  int _seconds = 60;
  String _payload = '';
  Timer? _timer;

  static const String _businessName = 'Caffe Mocco';

  @override
  void initState() {
    super.initState();
    _simulateGeoCheck();
  }

  Future<void> _simulateGeoCheck() async {
    setState(() => _state = _QrState.loading);
    // TZ: GPS tekshiruvi → biznes hududida ekanligini aniqlash.
    await Future<void>.delayed(const Duration(milliseconds: 1200));
    if (!mounted) return;
    setState(() => _state = _QrState.ready);
    _regenerate();
    _startCountdown();
  }

  void _startCountdown() {
    _timer?.cancel();
    _timer = Timer.periodic(const Duration(seconds: 1), (_) {
      if (_seconds <= 1) {
        _regenerate();
      } else {
        setState(() => _seconds--);
      }
    });
  }

  void _regenerate() {
    // Demo payload: user + biznes + vaqt + tasodifiy hash (real loyihada — JWT, backend).
    final String rnd = (Random().nextInt(900000) + 100000).toString();
    setState(() {
      _payload = 'onepass://qr?u=U12345&b=B001&t=${DateTime.now().millisecondsSinceEpoch}&h=$rnd&pay=${_payType.name}';
      _seconds = 60;
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: Padding(
        padding: const EdgeInsets.all(AppDimensions.paddingLg),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            const SizedBox(height: 8),
            Text('QR Kod', style: AppTextStyles.h1),
            const SizedBox(height: 4),
            Text('Kassada ko\'rsating — chegirma avtomatik qo\'llanadi',
                style: AppTextStyles.bodySecondary),
            Expanded(child: Center(child: _buildBody())),
          ],
        ),
      ),
    );
  }

  Widget _buildBody() {
    switch (_state) {
      case _QrState.loading:
        return Column(
          mainAxisSize: MainAxisSize.min,
          children: <Widget>[
            const CircularProgressIndicator(valueColor: AlwaysStoppedAnimation<Color>(AppColors.gold)),
            const SizedBox(height: 16),
            Text('Joylashuvingiz aniqlanmoqda...', style: AppTextStyles.bodySecondary),
          ],
        );
      case _QrState.outOfArea:
        return _OutOfArea(onRetry: _simulateGeoCheck);
      case _QrState.ready:
        return _buildQr();
    }
  }

  Widget _buildQr() {
    return SingleChildScrollView(
      child: Column(
        children: <Widget>[
          _payToggle(),
          const SizedBox(height: 20),
          TweenAnimationBuilder<double>(
            tween: Tween<double>(begin: 0.8, end: 1),
            duration: const Duration(milliseconds: 400),
            curve: Curves.easeOutBack,
            builder: (_, double scale, Widget? child) => Transform.scale(scale: scale, child: child),
            child: Container(
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
                border: Border.all(color: AppColors.gold, width: 3),
                boxShadow: <BoxShadow>[
                  BoxShadow(color: AppColors.gold.withOpacity(0.3), blurRadius: 24),
                ],
              ),
              child: QrImageView(
                data: _payload,
                version: QrVersions.auto,
                size: 220,
                gapless: false,
                eyeStyle: const QrEyeStyle(eyeShape: QrEyeShape.square, color: AppColors.background),
                dataModuleStyle: const QrDataModuleStyle(
                  dataModuleShape: QrDataModuleShape.square,
                  color: AppColors.background,
                ),
              ),
            ),
          ),
          const SizedBox(height: 16),
          Row(
            mainAxisAlignment: MainAxisAlignment.center,
            children: <Widget>[
              const Icon(Icons.location_on, color: AppColors.success, size: 18),
              const SizedBox(width: 6),
              Text('Joylashuv: $_businessName',
                  style: AppTextStyles.body.copyWith(color: AppColors.success)),
            ],
          ),
          const SizedBox(height: 12),
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
            decoration: BoxDecoration(
              color: AppColors.surface,
              borderRadius: BorderRadius.circular(20),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: <Widget>[
                const Icon(Icons.timer_outlined, color: AppColors.gold, size: 18),
                const SizedBox(width: 6),
                Text('Yangilanishga: 00:${_seconds.toString().padLeft(2, '0')}',
                    style: AppTextStyles.body.copyWith(color: AppColors.gold)),
              ],
            ),
          ),
          const SizedBox(height: 8),
          Text('Har QR bir martalik va 60 soniyada yangilanadi',
              style: AppTextStyles.caption.copyWith(fontSize: 11)),
        ],
      ),
    );
  }

  Widget _payToggle() {
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(14),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: <Widget>[
          _payOption('Naqd', Icons.payments_outlined, _PayType.cash),
          _payOption('Plastik karta', Icons.credit_card_rounded, _PayType.card),
        ],
      ),
    );
  }

  Widget _payOption(String label, IconData icon, _PayType type) {
    final bool active = _payType == type;
    return GestureDetector(
      onTap: () {
        setState(() => _payType = type);
        _regenerate();
      },
      child: AnimatedContainer(
        duration: AppDimensions.animFast,
        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 10),
        decoration: BoxDecoration(
          gradient: active ? AppColors.goldGradient : null,
          borderRadius: BorderRadius.circular(10),
        ),
        child: Row(
          children: <Widget>[
            Icon(icon, size: 18, color: active ? AppColors.background : AppColors.textSecondary),
            const SizedBox(width: 6),
            Text(label,
                style: AppTextStyles.caption.copyWith(
                  color: active ? AppColors.background : AppColors.textSecondary,
                  fontWeight: FontWeight.w600,
                )),
          ],
        ),
      ),
    );
  }
}

class _OutOfArea extends StatelessWidget {
  const _OutOfArea({required this.onRetry});
  final VoidCallback onRetry;

  @override
  Widget build(BuildContext context) {
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: <Widget>[
        const Icon(Icons.location_off_rounded, color: AppColors.danger, size: 64),
        const SizedBox(height: 16),
        Text('Siz biznes joylashuvida emassiz', style: AppTextStyles.h3, textAlign: TextAlign.center),
        const SizedBox(height: 8),
        Text('Chegirma olish uchun hamkor do\'konga yaqinlashing',
            style: AppTextStyles.bodySecondary, textAlign: TextAlign.center),
        const SizedBox(height: 20),
        OutlinedButton(
          onPressed: onRetry,
          style: OutlinedButton.styleFrom(
            side: const BorderSide(color: AppColors.gold),
            foregroundColor: AppColors.gold,
          ),
          child: const Text('Qayta tekshirish'),
        ),
      ],
    );
  }
}
