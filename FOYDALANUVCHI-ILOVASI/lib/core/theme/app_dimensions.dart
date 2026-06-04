/// O'lcham va masofa standartlari (TZ — Neumorphism komponentlari).
abstract class AppDimensions {
  // Border radius
  static const double radiusInput = 12;
  static const double radiusButton = 16;
  static const double radiusCard = 20;
  static const double radiusModal = 24;

  // Padding / margin
  static const double paddingXs = 4;
  static const double paddingSm = 8;
  static const double paddingMd = 16;
  static const double paddingLg = 24;
  static const double paddingXl = 32;

  // Komponentlar
  static const double buttonHeight = 56;
  static const double bottomNavHeight = 80;
  static const double iconSize = 24;
  static const double avatarSize = 96;

  // Animatsiya davomiyligi (TZ — majburiy animatsiyalar)
  static const Duration animFast = Duration(milliseconds: 150);
  static const Duration animMedium = Duration(milliseconds: 300);
  static const Duration animSlow = Duration(milliseconds: 600);
}
