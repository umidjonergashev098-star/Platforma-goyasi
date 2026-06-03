import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';

import '../../core/theme/app_colors.dart';
import '../../core/theme/app_dimensions.dart';
import '../../core/theme/app_text_styles.dart';
import '../../core/utils/formatters.dart';
import '../../data/mock_data.dart';

/// To'liq tejash statistikasi (TZ — killer feature).
class StatisticsScreen extends StatefulWidget {
  const StatisticsScreen({super.key});

  @override
  State<StatisticsScreen> createState() => _StatisticsScreenState();
}

class _StatisticsScreenState extends State<StatisticsScreen> {
  int _period = 0;
  static const List<String> _periods = <String>['Bu oy', 'Bu yil', 'Barcha vaqt'];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Statistikam')),
      body: ListView(
        padding: const EdgeInsets.all(AppDimensions.paddingMd),
        children: <Widget>[
          _periodSelector(),
          const SizedBox(height: 20),
          _totalCard(),
          const SizedBox(height: 16),
          Row(
            children: <Widget>[
              _smallStat('Naqd tejov', MockData.monthlySavingsCash, AppColors.success),
              const SizedBox(width: 12),
              _smallStat('Plastik tejov', MockData.monthlySavingsCard, AppColors.info),
            ],
          ),
          const SizedBox(height: 24),
          Text('Oylar bo\'yicha tejov', style: AppTextStyles.h3),
          const SizedBox(height: 16),
          _barChart(),
          const SizedBox(height: 28),
          Text('Kategoriyalar bo\'yicha', style: AppTextStyles.h3),
          const SizedBox(height: 16),
          _pieChart(),
        ],
      ),
    );
  }

  Widget _periodSelector() {
    return Container(
      padding: const EdgeInsets.all(4),
      decoration: BoxDecoration(
        color: AppColors.surface,
        borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
      ),
      child: Row(
        children: List<Widget>.generate(_periods.length, (int i) {
          final bool active = i == _period;
          return Expanded(
            child: GestureDetector(
              onTap: () => setState(() => _period = i),
              child: AnimatedContainer(
                duration: AppDimensions.animFast,
                padding: const EdgeInsets.symmetric(vertical: 10),
                alignment: Alignment.center,
                decoration: BoxDecoration(
                  gradient: active ? AppColors.goldGradient : null,
                  borderRadius: BorderRadius.circular(10),
                ),
                child: Text(_periods[i],
                    style: AppTextStyles.caption.copyWith(
                      color: active ? AppColors.background : AppColors.textSecondary,
                      fontWeight: FontWeight.w600,
                    )),
              ),
            ),
          );
        }),
      ),
    );
  }

  Widget _totalCard() {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(AppDimensions.paddingLg),
      decoration: BoxDecoration(
        color: AppColors.card,
        borderRadius: BorderRadius.circular(AppDimensions.radiusCard),
        border: Border.all(color: AppColors.gold.withOpacity(0.4)),
      ),
      child: Column(
        children: <Widget>[
          Text('Umumiy tejov', style: AppTextStyles.bodySecondary),
          const SizedBox(height: 8),
          Text(Formatters.sum(MockData.monthlySavingsTotal),
              style: AppTextStyles.displayGold.copyWith(fontSize: 36)),
          const SizedBox(height: 4),
          Text('${MockData.monthlyUsageCount} ta tashrif', style: AppTextStyles.caption),
        ],
      ),
    );
  }

  Widget _smallStat(String label, int value, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(AppDimensions.paddingMd),
        decoration: BoxDecoration(
          color: AppColors.card,
          borderRadius: BorderRadius.circular(AppDimensions.radiusInput),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: <Widget>[
            Row(
              children: <Widget>[
                Container(width: 8, height: 8, decoration: BoxDecoration(color: color, shape: BoxShape.circle)),
                const SizedBox(width: 6),
                Text(label, style: AppTextStyles.caption.copyWith(fontSize: 11)),
              ],
            ),
            const SizedBox(height: 6),
            Text(Formatters.sum(value), style: AppTextStyles.body.copyWith(fontWeight: FontWeight.w600, fontSize: 14)),
          ],
        ),
      ),
    );
  }

  Widget _barChart() {
    final double maxVal = MockData.monthlySavingsChart.reduce((double a, double b) => a > b ? a : b);
    return SizedBox(
      height: 200,
      child: BarChart(
        BarChartData(
          alignment: BarChartAlignment.spaceAround,
          maxY: maxVal * 1.2,
          gridData: FlGridData(
            show: true,
            drawVerticalLine: false,
            getDrawingHorizontalLine: (double v) => const FlLine(color: AppColors.border, strokeWidth: 0.5),
          ),
          borderData: FlBorderData(show: false),
          titlesData: FlTitlesData(
            leftTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            bottomTitles: AxisTitles(
              sideTitles: SideTitles(
                showTitles: true,
                getTitlesWidget: (double value, TitleMeta meta) {
                  final int i = value.toInt();
                  if (i < 0 || i >= MockData.chartMonths.length) return const SizedBox.shrink();
                  return Padding(
                    padding: const EdgeInsets.only(top: 6),
                    child: Text(MockData.chartMonths[i], style: AppTextStyles.caption.copyWith(fontSize: 10)),
                  );
                },
              ),
            ),
          ),
          barGroups: List<BarChartGroupData>.generate(MockData.monthlySavingsChart.length, (int i) {
            final bool last = i == MockData.monthlySavingsChart.length - 1;
            return BarChartGroupData(
              x: i,
              barRods: <BarChartRodData>[
                BarChartRodData(
                  toY: MockData.monthlySavingsChart[i],
                  width: 18,
                  borderRadius: BorderRadius.circular(6),
                  gradient: LinearGradient(
                    begin: Alignment.bottomCenter,
                    end: Alignment.topCenter,
                    colors: last
                        ? <Color>[AppColors.gold, AppColors.goldLight]
                        : <Color>[AppColors.gold.withOpacity(0.3), AppColors.gold.withOpacity(0.6)],
                  ),
                ),
              ],
            );
          }),
        ),
      ),
    );
  }

  Widget _pieChart() {
    final List<_Slice> slices = <_Slice>[
      const _Slice('Kafe', 40, AppColors.gold),
      const _Slice('Salon', 25, AppColors.info),
      const _Slice('Fitnes', 20, AppColors.success),
      const _Slice('Boshqa', 15, AppColors.textSecondary),
    ];
    return Row(
      children: <Widget>[
        SizedBox(
          width: 150,
          height: 150,
          child: PieChart(
            PieChartData(
              sectionsSpace: 2,
              centerSpaceRadius: 38,
              sections: slices
                  .map((_Slice s) => PieChartSectionData(
                        value: s.value,
                        color: s.color,
                        title: '${s.value.toInt()}%',
                        radius: 34,
                        titleStyle: AppTextStyles.label.copyWith(color: AppColors.background, fontSize: 11),
                      ))
                  .toList(),
            ),
          ),
        ),
        const SizedBox(width: 20),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: slices
                .map((_Slice s) => Padding(
                      padding: const EdgeInsets.symmetric(vertical: 6),
                      child: Row(
                        children: <Widget>[
                          Container(width: 12, height: 12, decoration: BoxDecoration(color: s.color, borderRadius: BorderRadius.circular(3))),
                          const SizedBox(width: 8),
                          Text(s.label, style: AppTextStyles.bodySecondary),
                        ],
                      ),
                    ))
                .toList(),
          ),
        ),
      ],
    );
  }
}

class _Slice {
  const _Slice(this.label, this.value, this.color);
  final String label;
  final double value;
  final Color color;
}
