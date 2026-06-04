import 'package:flutter/foundation.dart';

enum PaymentType { cash, card, qr }

@immutable
class TransactionModel {
  const TransactionModel({
    required this.id,
    required this.businessName,
    required this.amount,
    required this.discountAmount,
    required this.paymentType,
    required this.dateLabel,
  });

  final String id;
  final String businessName;
  final int amount; // to'langan summa, so'm
  final int discountAmount; // tejalgan summa, so'm
  final PaymentType paymentType;
  final String dateLabel;

  String get paymentLabel {
    switch (paymentType) {
      case PaymentType.cash:
        return 'Naqd';
      case PaymentType.card:
        return 'Plastik karta';
      case PaymentType.qr:
        return 'QR';
    }
  }
}
