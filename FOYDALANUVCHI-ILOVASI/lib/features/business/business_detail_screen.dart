import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/business_cards.dart';
import '../../core/widgets/primary_button.dart';
import '../../core/widgets/rating_stars.dart';
import '../../data/mock_data.dart';
import '../../data/models/business_model.dart';

/// Biznes sahifasi — to'liq ma'lumot (TZ 6.3).
class BusinessDetailScreen extends StatefulWidget {
  const BusinessDetailScreen({super.key, required this.businessId});
  final String businessId;

  @override
  State<BusinessDetailScreen> createState() => _BusinessDetailScreenState();
}

class _BusinessDetailScreenState extends State<BusinessDetailScreen> {
  late bool _favorite;

  BusinessModel get _business => MockData.businesses.firstWhere(
        (BusinessModel b) => b.id == widget.businessId,
        orElse: () => MockData.businesses.first,
      );

  @override
  void initState() {
    super.initState();
    _favorite = _business.isFavorite;
  }

  Future<void> _call() async {
    final Uri uri = Uri(scheme: 'tel', path: _business.phone);
    try {
      await launchUrl(uri);
    } catch (_) {
      _snack("Qo'ng'iroq qilib bo'lmadi: ${_business.phone}");
    }
  }

  void _snack(String msg) {
    ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text(msg)));
  }

  void _openMapsSheet() {
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: AppColors.card,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusModal)),
      ),
      builder: (BuildContext ctx) {
        return SafeArea(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              const SizedBox(height: 12),
              Text('Xaritada ochish', style: AppTextStyles.h3),
              _mapTile(ctx, Icons.map_outlined, 'Yandex Maps',
                  'https://yandex.uz/maps/?pt=${_business.lng},${_business.lat}&z=17'),
              _mapTile(ctx, Icons.map_rounded, 'Google Maps',
                  'https://www.google.com/maps/search/?api=1&query=${_business.lat},${_business.lng}'),
              _mapTile(ctx, Icons.local_taxi_rounded, 'Yandex Taxi',
                  'https://3.redirect.appmetrica.yandex.com/route?end-lat=${_business.lat}&end-lon=${_business.lng}'),
              const SizedBox(height: 12),
            ],
          ),
        );
      },
    );
  }

  Widget _mapTile(BuildContext ctx, IconData icon, String title, String url) {
    return ListTile(
      leading: Icon(icon, color: AppColors.gold),
      title: Text(title, style: AppTextStyles.body),
      onTap: () async {
        Navigator.of(ctx).pop();
        try {
          await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
        } catch (_) {
          _snack('Ilovani ochib bo\'lmadi');
        }
      },
    );
  }

  void _showHours() {
    const List<String> days = <String>['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba', 'Yakshanba'];
    showModalBottomSheet<void>(
      context: context,
      backgroundColor: AppColors.card,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusModal)),
      ),
      builder: (_) => SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(AppDimensions.paddingLg),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: <Widget>[
              Text('Ish vaqti', style: AppTextStyles.h3),
              const SizedBox(height: 12),
              ...days.map((String d) => Padding(
                    padding: const EdgeInsets.symmetric(vertical: 6),
                    child: Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: <Widget>[
                        Text(d, style: AppTextStyles.bodySecondary),
                        Text(_business.todayHours, style: AppTextStyles.body),
                      ],
                    ),
                  )),
            ],
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final BusinessModel b = _business;
    final List<BusinessModel> similar =
        MockData.businesses.where((BusinessModel e) => e.id != b.id).take(4).toList();

    return Scaffold(
      body: CustomScrollView(
        slivers: <Widget>[
          SliverAppBar(
            expandedHeight: 220,
            pinned: true,
            backgroundColor: AppColors.background,
            flexibleSpace: FlexibleSpaceBar(
              background: Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.topCenter,
                    end: Alignment.bottomCenter,
                    colors: <Color>[Color(b.imageColor), AppColors.background],
                  ),
                ),
                child: Center(
                  child: Icon(Icons.storefront_rounded, size: 72, color: Colors.white.withOpacity(0.4)),
                ),
              ),
            ),
            actions: <Widget>[
              IconButton(
                icon: Icon(_favorite ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                    color: _favorite ? AppColors.danger : Colors.white),
                onPressed: () => setState(() => _favorite = !_favorite),
              ),
              IconButton(icon: const Icon(Icons.share_outlined), onPressed: () => _snack('Ulashish havolasi nusxalandi')),
            ],
          ),
          SliverToBoxAdapter(
            child: Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingLg),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Row(
                    children: <Widget>[
                      Expanded(child: Text(b.name, style: AppTextStyles.h1.copyWith(fontSize: 24))),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                        decoration: BoxDecoration(
                          gradient: AppColors.goldGradient,
                          borderRadius: BorderRadius.circular(10),
                        ),
                        child: Text('-${b.discountPercent}%',
                            style: AppTextStyles.button.copyWith(fontSize: 15)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Row(
                    children: <Widget>[
                      RatingStars(rating: b.rating, reviewCount: b.reviewCount),
                      const SizedBox(width: 12),
                      Icon(Icons.circle, size: 8, color: b.isOpen ? AppColors.success : AppColors.danger),
                      const SizedBox(width: 4),
                      Text(b.isOpen ? 'Ochiq' : 'Yopiq',
                          style: AppTextStyles.caption.copyWith(
                              color: b.isOpen ? AppColors.success : AppColors.danger)),
                    ],
                  ),
                  const SizedBox(height: 12),
                  Text(b.description, style: AppTextStyles.bodySecondary),
                  const SizedBox(height: 20),
                  Row(
                    children: <Widget>[
                      _action(Icons.directions_outlined, "Yo'nalish", _openMapsSheet),
                      _action(Icons.call_outlined, "Qo'ng'iroq", _call),
                      _action(
                          _favorite ? Icons.favorite_rounded : Icons.favorite_border_rounded,
                          'Sevimli',
                          () => setState(() => _favorite = !_favorite)),
                      _action(Icons.share_outlined, 'Ulashish', () => _snack('Havola nusxalandi')),
                    ],
                  ),
                  const SizedBox(height: 20),
                  _infoTile(Icons.access_time_rounded, 'Bugun: ${b.todayHours}', "To'liq jadval", _showHours),
                  const SizedBox(height: 10),
                  _infoTile(Icons.location_on_outlined, b.address, 'Xaritada', _openMapsSheet),
                  const SizedBox(height: 24),
                  Text('Chegirma shartlari', style: AppTextStyles.h3),
                  const SizedBox(height: 8),
                  Text(
                    'OnePass obunangiz orqali ushbu joyda ${b.discountPercent}% gacha chegirma. QR kodni kassada ko\'rsating.',
                    style: AppTextStyles.bodySecondary,
                  ),
                  const SizedBox(height: 24),
                  PrimaryButton(
                    label: 'QR kod olish',
                    icon: Icons.qr_code_2_rounded,
                    onPressed: () => _snack('QR tabiga o\'ting — joylashuv tekshiriladi'),
                  ),
                  const SizedBox(height: 28),
                  Text('O\'xshash joylar', style: AppTextStyles.h3),
                ],
              ),
            ),
          ),
          SliverToBoxAdapter(
            child: SizedBox(
              height: 210,
              child: ListView.builder(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.fromLTRB(16, 12, 16, 24),
                itemCount: similar.length,
                itemBuilder: (_, int i) => BusinessMiniCard(business: similar[i]),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _action(IconData icon, String label, VoidCallback onTap) {
    return Expanded(
      child: GestureDetector(
        onTap: onTap,
        child: Column(
          children: <Widget>[
            Container(
              width: 52,
              height: 52,
              decoration: BoxDecoration(
                color: AppColors.card,
                shape: BoxShape.circle,
                boxShadow: <BoxShadow>[
                  BoxShadow(color: AppColors.shadowDark, offset: const Offset(3, 3), blurRadius: 6),
                  BoxShadow(color: AppColors.shadowLight.withOpacity(0.4), offset: const Offset(-3, -3), blurRadius: 6),
                ],
              ),
              child: Icon(icon, color: AppColors.gold, size: 22),
            ),
            const SizedBox(height: 6),
            Text(label, style: AppTextStyles.caption.copyWith(fontSize: 11)),
          ],
        ),
      ),
    );
  }

  Widget _infoTile(IconData icon, String text, String action, VoidCallback onTap) {
    return Container(
      padding: const EdgeInsets.all(AppDimensions.paddingMd),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
      ),
      child: Row(
        children: <Widget>[
          Icon(icon, color: AppColors.gold, size: 20),
          const SizedBox(width: 12),
          Expanded(child: Text(text, style: AppTextStyles.body.copyWith(fontSize: 14))),
          GestureDetector(
            onTap: onTap,
            child: Text(action, style: AppTextStyles.caption.copyWith(color: AppColors.gold)),
          ),
        ],
      ),
    );
  }
}
