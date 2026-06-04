import 'package:flutter/material.dart';

/// Neumorphism Dark rang palitasi (OnePass TZ bo'yicha).
///
/// Asosiy uslub: 3D, qorong'u fon, tilla aksent va kulrang soyalar.
abstract class AppColors {
  // Asosiy fonlar
  static const Color background = Color(0xFF1A1A1A); // Asosiy fon
  static const Color surface = Color(0xFF222222); // Oraliq sirt
  static const Color card = Color(0xFF2D2D2D); // Kartalar, modallar foni

  // Tilla (premium aksent)
  static const Color gold = Color(0xFFC9A84C); // Tugmalar, sarlavhalar, ikon
  static const Color goldLight = Color(0xFFF5E6C8); // Highlight, badge, selected

  static const LinearGradient goldGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: <Color>[Color(0xFFE2C06A), Color(0xFFC9A84C), Color(0xFFA9883A)],
  );

  static const LinearGradient darkGradient = LinearGradient(
    begin: Alignment.topCenter,
    end: Alignment.bottomCenter,
    colors: <Color>[Color(0xFF1F1F1F), Color(0xFF141414)],
  );

  // Matnlar
  static const Color white = Color(0xFFFFFFFF); // Asosiy matn
  static const Color textSecondary = Color(0xFF9E9E9E); // Ikkinchi darajali matn
  static const Color textHint = Color(0xFF6E6E6E);

  // Holat ranglari
  static const Color success = Color(0xFF4CAF50);
  static const Color danger = Color(0xFFF44336);
  static const Color info = Color(0xFF2196F3);

  // Neumorphism soyalari
  static const Color shadowDark = Color(0xFF141414); // ichki/quyuq soya
  static const Color shadowLight = Color(0xFF303030); // tashqi/yorug' soya

  // Chegara
  static const Color border = Color(0xFF353535);
}
