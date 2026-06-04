import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/utils/formatters.dart';
import '../../core/widgets/primary_button.dart';
import '../../data/mock_data.dart';
import '../../data/models/transaction_model.dart';

class _BankCard {
  const _BankCard(this.bank, this.last4, this.system, this.colors);
  final String bank;
  final String last4;
  final String system; // UzCard / Humo / Visa
  final List<Color> colors;
}

/// Mening kartalarim (Tab 5) — plastik kartalar va to'lov tarixi.
class CardsScreen extends StatelessWidget {
  const CardsScreen({super.key});

  static const List<_BankCard> _cards = <_BankCard>[
    _BankCard('Kapital Bank', '4278', 'UzCard', <Color>[Color(0xFF2D3561), Color(0xFF1A1A35)]),
    _BankCard('Ipak Yuli', '8812', 'Humo', <Color>[Color(0xFF4A2545), Color(0xFF1A1A35)]),
  ];

  void _addCard(BuildContext context) {
    showModalBottomSheet<void>(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.card,
      shape: const RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(top: Radius.circular(AppDimensions.radiusModal)),
      ),
      builder: (BuildContext ctx) => Padding(
        padding: EdgeInsets.only(
          left: 24,
          right: 24,
          top: 24,
          bottom: MediaQuery.of(ctx).viewInsets.bottom + 24,
        ),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Text('Yangi karta qo\'shish', style: AppTextStyles.h3),
            const SizedBox(height: 16),
            const TextField(decoration: InputDecoration(hintText: 'XXXX XXXX XXXX XXXX'), keyboardType: TextInputType.number),
            const SizedBox(height: 12),
            const Row(
              children: <Widget>[
                Expanded(child: TextField(decoration: InputDecoration(hintText: 'MM/YY'))),
                SizedBox(width: 12),
                Expanded(child: TextField(decoration: InputDecoration(hintText: 'CVV'), obscureText: true)),
              ],
            ),
            const SizedBox(height: 20),
            PrimaryButton(
              label: 'Qo\'shish',
              onPressed: () {
                Navigator.of(ctx).pop();
                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(content: Text('Karta Payme/Click orqali tasdiqlanadi')),
                );
              },
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return SafeArea(
      bottom: false,
      child: ListView(
        padding: const EdgeInsets.fromLTRB(16, 16, 16, 24),
        children: <Widget>[
          Text('Mening kartalarim', style: AppTextStyles.h1),
          const SizedBox(height: 16),
          SizedBox(
            height: 190,
            child: PageView.builder(
              controller: PageController(viewportFraction: 0.88),
              itemCount: _cards.length,
              itemBuilder: (_, int i) => _CardView(card: _cards[i]),
            ),
          ),
          const SizedBox(height: 16),
          OutlinedButton.icon(
            onPressed: () => _addCard(context),
            icon: const Icon(Icons.add_rounded, color: AppColors.gold),
            label: Text('Yangi karta qo\'shish', style: AppTextStyles.body.copyWith(color: AppColors.gold)),
            style: OutlinedButton.styleFrom(
              minimumSize: const Size.fromHeight(52),
              side: const BorderSide(color: AppColors.gold),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(AppDimensions.radiusButton)),
            ),
          ),
          const SizedBox(height: 28),
          Text('So\'nggi to\'lovlar', style: AppTextStyles.h3),
          const SizedBox(height: 12),
          ...MockData.transactions.map((TransactionModel t) => _TxTile(tx: t)),
        ],
      ),
    );
  }
}

class _CardView extends StatelessWidget {
  const _CardView({required this.card});
  final _BankCard card;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(right: 14),
      padding: const EdgeInsets.all(AppDimensions.paddingLg),
      decoration: BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
          colors: card.colors,
        ),
        borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
        border: Border.all(color: AppColors.gold.withOpacity(0.3)),
        boxShadow: <BoxShadow>[
          BoxShadow(color: Colors.black.withOpacity(0.5), blurRadius: 16, offset: const Offset(0, 8)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: <Widget>[
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: <Widget>[
              Text(card.bank, style: AppTextStyles.body.copyWith(fontWeight: FontWeight.w600)),
              Text(card.system, style: AppTextStyles.caption.copyWith(color: AppColors.gold)),
            ],
          ),
          const Spacer(),
          Icon(Icons.memory_rounded, color: AppColors.gold.withOpacity(0.8), size: 32),
          const SizedBox(height: 10),
          Text('**** **** **** ${card.last4}',
              style: AppTextStyles.h3.copyWith(letterSpacing: 2, fontWeight: FontWeight.w500)),
          const SizedBox(height: 8),
          Text('OnePass foydalanuvchi', style: AppTextStyles.caption),
        ],
      ),
    );
  }
}

class _TxTile extends StatelessWidget {
  const _TxTile({required this.tx});
  final TransactionModel tx;

  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(AppDimensions.paddingMd),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
      ),
      child: Row(
        children: <Widget>[
          Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(color: AppColors.surface, borderRadius: BorderRadius.circular(12)),
            child: const Icon(Icons.receipt_long_outlined, color: AppColors.gold, size: 20),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: <Widget>[
                Text(tx.businessName, style: AppTextStyles.body.copyWith(fontSize: 15)),
                const SizedBox(height: 2),
                Text('${tx.dateLabel} • ${tx.paymentLabel}', style: AppTextStyles.caption),
              ],
            ),
          ),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: <Widget>[
              Text(Formatters.sum(tx.amount), style: AppTextStyles.body.copyWith(fontSize: 14)),
              const SizedBox(height: 2),
              Text('-${Formatters.sum(tx.discountAmount)}',
                  style: AppTextStyles.caption.copyWith(color: AppColors.success)),
            ],
          ),
        ],
      ),
    );
  }
}
