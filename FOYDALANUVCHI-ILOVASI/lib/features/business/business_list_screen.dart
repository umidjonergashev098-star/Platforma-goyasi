import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/business_cards.dart';
import '../../data/mock_data.dart';
import '../../data/models/business_model.dart';
import '../../data/models/category_model.dart';

/// Kategoriya ichidagi bizneslar ro'yxati (filter chiplari bilan).
class BusinessListScreen extends StatefulWidget {
  const BusinessListScreen({super.key, required this.categoryId});
  final String categoryId;

  @override
  State<BusinessListScreen> createState() => _BusinessListScreenState();
}

class _BusinessListScreenState extends State<BusinessListScreen> {
  static const List<String> _filters = <String>['Eng yaqin', 'Yuqori reyting', 'Yangi', 'Chegirma %'];
  int _selected = 0;

  CategoryModel get _category => MockData.categories.firstWhere(
        (CategoryModel c) => c.id == widget.categoryId,
        orElse: () => MockData.categories.first,
      );

  List<BusinessModel> get _businesses {
    final List<BusinessModel> list = MockData.businesses
        .where((BusinessModel b) => b.categoryId == widget.categoryId)
        .toList();
    final List<BusinessModel> base = list.isEmpty ? List<BusinessModel>.from(MockData.businesses) : list;
    switch (_selected) {
      case 0:
        base.sort((BusinessModel a, BusinessModel b) => a.distanceMeters.compareTo(b.distanceMeters));
        break;
      case 1:
        base.sort((BusinessModel a, BusinessModel b) => b.rating.compareTo(a.rating));
        break;
      case 3:
        base.sort((BusinessModel a, BusinessModel b) => b.discountPercent.compareTo(a.discountPercent));
        break;
    }
    return base;
  }

  @override
  Widget build(BuildContext context) {
    final List<BusinessModel> businesses = _businesses;
    return Scaffold(
      appBar: AppBar(title: Text(_category.name)),
      body: Column(
        children: <Widget>[
          SizedBox(
            height: 48,
            child: ListView.separated(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              itemCount: _filters.length,
              separatorBuilder: (_, __) => const SizedBox(width: 8),
              itemBuilder: (_, int i) {
                final bool active = i == _selected;
                return GestureDetector(
                  onTap: () => setState(() => _selected = i),
                  child: Container(
                    alignment: Alignment.center,
                    padding: const EdgeInsets.symmetric(horizontal: 16),
                    decoration: BoxDecoration(
                      color: active ? AppColors.gold : AppColors.surface,
                      borderRadius: BorderRadius.circular(20),
                      border: Border.all(color: active ? AppColors.gold : AppColors.border),
                    ),
                    child: Text(
                      _filters[i],
                      style: AppTextStyles.caption.copyWith(
                        color: active ? AppColors.background : AppColors.textSecondary,
                        fontWeight: FontWeight.w600,
                      ),
                    ),
                  ),
                );
              },
            ),
          ),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 24),
              itemCount: businesses.length,
              itemBuilder: (_, int i) => BusinessRowCard(business: businesses[i]),
            ),
          ),
        ],
      ),
    );
  }
}
