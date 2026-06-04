/// Formatlovchi yordamchilar (valyuta, raqamlar).
abstract class Formatters {
  /// 152000 -> "152 000 so'm"
  static String sum(int value) => '${_grouped(value)} so\'m';

  /// 152000 -> "152 000"
  static String number(int value) => _grouped(value);

  static String _grouped(int value) {
    final String digits = value.abs().toString();
    final StringBuffer buffer = StringBuffer();
    for (int i = 0; i < digits.length; i++) {
      if (i != 0 && (digits.length - i) % 3 == 0) {
        buffer.write(' ');
      }
      buffer.write(digits[i]);
    }
    final String sign = value < 0 ? '-' : '';
    return '$sign$buffer';
  }
}
