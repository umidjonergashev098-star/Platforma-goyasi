import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../cards/cards_screen.dart';
import '../categories/categories_screen.dart';
import '../home/home_screen.dart';
import '../profile/profile_screen.dart';
import '../promotions/promotions_screen.dart';
import '../qr/qr_screen.dart';
import '../review/review_screen.dart';

/// Asosiy qobiq — 7 tabli pastki navigatsiya (IndexedStack bilan holat saqlanadi).
class MainShell extends StatefulWidget {
  const MainShell({super.key});

  @override
  State<MainShell> createState() => _MainShellState();
}

class _MainShellState extends State<MainShell> {
  int _index = 0;

  static const List<Widget> _screens = <Widget>[
    HomeScreen(),
    CategoriesScreen(),
    PromotionsScreen(),
    QrScreen(),
    CardsScreen(),
    ReviewScreen(),
    ProfileScreen(),
  ];

  static const List<_NavItem> _items = <_NavItem>[
    _NavItem(Icons.home_rounded, 'Asosiy'),
    _NavItem(Icons.grid_view_rounded, 'Katalog'),
    _NavItem(Icons.campaign_rounded, 'Aksiya'),
    _NavItem(Icons.qr_code_scanner_rounded, 'QR'),
    _NavItem(Icons.credit_card_rounded, 'Kartalar'),
    _NavItem(Icons.star_rounded, 'Baho'),
    _NavItem(Icons.person_rounded, 'Profil'),
  ];

  void _onTap(int i) {
    HapticFeedback.selectionClick();
    setState(() => _index = i);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(index: _index, children: _screens),
      bottomNavigationBar: _BottomNav(items: _items, index: _index, onTap: _onTap),
    );
  }
}

class _NavItem {
  const _NavItem(this.icon, this.label);
  final IconData icon;
  final String label;
}

class _BottomNav extends StatelessWidget {
  const _BottomNav({required this.items, required this.index, required this.onTap});
  final List<_NavItem> items;
  final int index;
  final ValueChanged<int> onTap;

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: BoxDecoration(
        color: AppColors.card,
        border: const Border(top: BorderSide(color: AppColors.border)),
        boxShadow: <BoxShadow>[
          BoxShadow(color: Colors.black.withOpacity(0.4), blurRadius: 12, offset: const Offset(0, -2)),
        ],
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: AppDimensions.bottomNavHeight,
          child: Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: List<Widget>.generate(items.length, (int i) {
              final bool isCenter = i == 3;
              return isCenter
                  ? _CenterButton(active: index == i, onTap: () => onTap(i))
                  : _NavButton(item: items[i], active: index == i, onTap: () => onTap(i));
            }),
          ),
        ),
      ),
    );
  }
}

class _NavButton extends StatelessWidget {
  const _NavButton({required this.item, required this.active, required this.onTap});
  final _NavItem item;
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    final Color color = active ? AppColors.gold : AppColors.textSecondary;
    return Expanded(
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: onTap,
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: <Widget>[
            AnimatedScale(
              scale: active ? 1.15 : 1.0,
              duration: AppDimensions.animFast,
              child: Icon(item.icon, color: color, size: 24),
            ),
            const SizedBox(height: 4),
            Text(item.label,
                style: AppTextStyles.label.copyWith(
                  color: color,
                  fontSize: 9,
                  fontWeight: active ? FontWeight.bold : FontWeight.w500,
                )),
          ],
        ),
      ),
    );
  }
}

/// Markaziy QR tugmasi — ko'tarilgan tilla doira.
class _CenterButton extends StatelessWidget {
  const _CenterButton({required this.active, required this.onTap});
  final bool active;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: GestureDetector(
        behavior: HitTestBehavior.opaque,
        onTap: onTap,
        child: Center(
          child: Container(
            width: 54,
            height: 54,
            decoration: BoxDecoration(
              gradient: AppColors.goldGradient,
              shape: BoxShape.circle,
              boxShadow: <BoxShadow>[
                BoxShadow(
                  color: AppColors.gold.withOpacity(active ? 0.6 : 0.35),
                  blurRadius: 16,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: const Icon(Icons.qr_code_scanner_rounded, color: AppColors.background, size: 28),
          ),
        ),
      ),
    );
  }
}
