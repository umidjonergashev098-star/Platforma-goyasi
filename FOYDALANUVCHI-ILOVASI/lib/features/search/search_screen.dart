import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/widgets/business_cards.dart';
import '../../data/mock_data.dart';
import '../../data/models/business_model.dart';

/// Qidiruv ekrani — biznes, kategoriya, xizmat bo'yicha.
class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  final TextEditingController _controller = TextEditingController();
  String _query = '';

  static const List<String> _recent = <String>['Kafe', 'Pizza', 'Salon', 'Fitnes'];

  List<BusinessModel> get _results {
    if (_query.trim().isEmpty) return <BusinessModel>[];
    final String q = _query.toLowerCase();
    return MockData.businesses
        .where((BusinessModel b) =>
            b.name.toLowerCase().contains(q) || b.categoryName.toLowerCase().contains(q))
        .toList();
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final List<BusinessModel> results = _results;
    return Scaffold(
      appBar: AppBar(
        titleSpacing: 0,
        title: Container(
          margin: const EdgeInsets.only(right: 16),
          padding: const EdgeInsets.symmetric(horizontal: 12),
          decoration: BoxDecoration(
            color: AppColors.surface,
            borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
          ),
          child: TextField(
            controller: _controller,
            autofocus: true,
            style: AppTextStyles.body,
            cursorColor: AppColors.gold,
            onChanged: (String v) => setState(() => _query = v),
            decoration: const InputDecoration(
              hintText: 'Biznes yoki kategoriya qidirish',
              filled: false,
              border: InputBorder.none,
              enabledBorder: InputBorder.none,
              focusedBorder: InputBorder.none,
              prefixIcon: Icon(Icons.search_rounded, color: AppColors.textSecondary),
            ),
          ),
        ),
      ),
      body: _query.trim().isEmpty
          ? Padding(
              padding: const EdgeInsets.all(AppDimensions.paddingLg),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: <Widget>[
                  Text('Yaqinda qidirilgan', style: AppTextStyles.h3),
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: _recent
                        .map((String s) => GestureDetector(
                              onTap: () {
                                _controller.text = s;
                                setState(() => _query = s);
                              },
                              child: Chip(
                                backgroundColor: AppColors.card,
                                label: Text(s, style: AppTextStyles.caption),
                                side: const BorderSide(color: AppColors.border),
                              ),
                            ))
                        .toList(),
                  ),
                ],
              ),
            )
          : results.isEmpty
              ? Center(
                  child: Text("'$_query' bo'yicha natija topilmadi", style: AppTextStyles.bodySecondary),
                )
              : ListView.builder(
                  padding: const EdgeInsets.all(AppDimensions.paddingMd),
                  itemCount: results.length,
                  itemBuilder: (_, int i) => BusinessRowCard(business: results[i]),
                ),
    );
  }
}
