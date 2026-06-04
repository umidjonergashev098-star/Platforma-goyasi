import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const MONTHS_UZ = ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyn', 'Iyl', 'Avg', 'Sen', 'Okt', 'Noy', 'Dek'];

@Injectable()
export class StatisticsService {
  constructor(private readonly prisma: PrismaService) {}

  async getMine(userId: string) {
    const txs = await this.prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'asc' },
      include: { business: { include: { category: true } } },
    });

    let savedCash = 0;
    let savedCard = 0;
    for (const t of txs) {
      if (t.paymentType === 'CASH') savedCash += t.discountAmount;
      else savedCard += t.discountAmount;
    }
    const totalSaved = savedCash + savedCard;

    // Oxirgi 6 oy bo'yicha tejov
    const monthly = this.buildMonthlySeries(txs);

    // Kategoriyalar bo'yicha ulush
    const byCategory = this.buildCategoryBreakdown(txs);

    return {
      totalSaved,
      savedCash,
      savedCard,
      visitCount: txs.length,
      monthly,
      byCategory,
    };
  }

  private buildMonthlySeries(
    txs: { createdAt: Date; discountAmount: number }[],
  ) {
    const now = new Date();
    const series: { key: string; label: string; value: number }[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      series.push({
        key: `${d.getFullYear()}-${d.getMonth()}`,
        label: MONTHS_UZ[d.getMonth()],
        value: 0,
      });
    }
    const index = new Map(series.map((s, i) => [s.key, i]));
    for (const t of txs) {
      const key = `${t.createdAt.getFullYear()}-${t.createdAt.getMonth()}`;
      const i = index.get(key);
      if (i != null) series[i].value += t.discountAmount;
    }
    return series.map((s) => ({ label: s.label, value: s.value }));
  }

  private buildCategoryBreakdown(
    txs: { discountAmount: number; business: { category: { nameUz: string } | null } }[],
  ) {
    const map = new Map<string, number>();
    let total = 0;
    for (const t of txs) {
      const name = t.business.category?.nameUz ?? 'Boshqa';
      map.set(name, (map.get(name) ?? 0) + t.discountAmount);
      total += t.discountAmount;
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({
        name,
        value,
        percent: total > 0 ? Math.round((value / total) * 100) : 0,
      }))
      .sort((a, b) => b.value - a.value);
  }
}
