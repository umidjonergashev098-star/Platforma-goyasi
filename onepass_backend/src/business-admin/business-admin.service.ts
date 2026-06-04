import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  Business,
  BusinessRole,
  PaymentType,
  PromotionStatus,
  PromotionType,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

const WEEKDAY_UZ = ['Ya', 'Du', 'Se', 'Ch', 'Pa', 'Ju', 'Sh'];

function payLabel(t: PaymentType): 'Naqd' | 'Karta' | 'QR' {
  if (t === PaymentType.CASH) return 'Naqd';
  if (t === PaymentType.QR) return 'QR';
  return 'Karta';
}

function hhmm(d: Date): string {
  return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
}

@Injectable()
export class BusinessAdminService {
  constructor(private readonly prisma: PrismaService) {}

  /** Joriy foydalanuvchiga tegishli biznesni topadi (egasi yoki menejer). */
  private async getOwnerBusiness(userId: string): Promise<Business> {
    let business = await this.prisma.business.findFirst({ where: { ownerId: userId } });
    if (!business) {
      const membership = await this.prisma.businessUser.findFirst({
        where: {
          userId,
          isActive: true,
          role: { in: [BusinessRole.OWNER, BusinessRole.MANAGER] },
        },
        include: { business: true },
      });
      business = membership?.business ?? null;
    }
    if (!business) {
      throw new ForbiddenException('Sizga biznes biriktirilmagan');
    }
    return business;
  }

  // ───────────────────────── Overview ─────────────────────────

  async overview(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const now = new Date();
    const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const weekAgo = new Date(now.getTime() - 7 * 86400000);

    const [todayVisits, weekTx, distinctCustomers, activePromotions, recentTx, notifications] =
      await Promise.all([
        this.prisma.transaction.count({
          where: { businessId: business.id, createdAt: { gte: startToday } },
        }),
        this.prisma.transaction.findMany({
          where: { businessId: business.id, createdAt: { gte: weekAgo } },
          select: { amount: true, createdAt: true },
        }),
        this.prisma.transaction.groupBy({
          by: ['userId'],
          where: { businessId: business.id },
        }),
        this.prisma.promotion.count({
          where: { businessId: business.id, status: PromotionStatus.ACTIVE },
        }),
        this.prisma.transaction.findMany({
          where: { businessId: business.id },
          orderBy: { createdAt: 'desc' },
          take: 5,
          include: { user: { select: { name: true, surname: true, phone: true } } },
        }),
        business.ownerId
          ? this.prisma.notification.findMany({
              where: { userId: business.ownerId },
              orderBy: { createdAt: 'desc' },
              take: 5,
            })
          : Promise.resolve([]),
      ]);

    const weeklyRevenue = weekTx.reduce((s, t) => s + t.amount, 0);

    // So'nggi 7 kun bo'yicha daromad seriyasi
    const series: { label: string; revenue: number; visits: number }[] = [];
    const dayIndex = new Map<string, number>();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(startToday.getTime() - i * 86400000);
      const key = d.toISOString().slice(0, 10);
      dayIndex.set(key, series.length);
      series.push({ label: WEEKDAY_UZ[d.getDay()], revenue: 0, visits: 0 });
    }
    for (const t of weekTx) {
      const key = t.createdAt.toISOString().slice(0, 10);
      const idx = dayIndex.get(key);
      if (idx != null) {
        series[idx].revenue += t.amount;
        series[idx].visits += 1;
      }
    }

    return {
      kpis: {
        todayVisits,
        weeklyRevenue,
        activeCustomers: distinctCustomers.length,
        activePromotions,
      },
      revenueSeries: series,
      recentActivity: recentTx.map((t) => ({
        id: t.id,
        customer: [t.user.name, t.user.surname].filter(Boolean).join(' ') || t.user.phone,
        amount: t.amount,
        discount: t.discountAmount,
        paymentType: payLabel(t.paymentType),
        time: hhmm(t.createdAt),
      })),
      notifications: notifications.map((n) => ({
        id: n.id,
        title: n.title,
        body: n.body,
        time: n.createdAt.toISOString(),
        unread: !n.read,
      })),
    };
  }

  // ───────────────────────── Customers ─────────────────────────

  async customers(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const grouped = await this.prisma.transaction.groupBy({
      by: ['userId'],
      where: { businessId: business.id },
      _count: { _all: true },
      _sum: { amount: true },
      _max: { createdAt: true },
    });
    if (grouped.length === 0) return [];

    const users = await this.prisma.user.findMany({
      where: { id: { in: grouped.map((g) => g.userId) } },
      select: { id: true, name: true, surname: true, phone: true },
    });
    const userMap = new Map(users.map((u) => [u.id, u]));
    const now = Date.now();

    return grouped
      .map((g) => {
        const u = userMap.get(g.userId);
        const visits = g._count._all;
        const last = g._max.createdAt ?? new Date(0);
        const daysSince = (now - last.getTime()) / 86400000;
        let segment: 'VIP' | 'Muntazam' | 'Yangi' | 'Uxlayotgan';
        if (daysSince > 30) segment = 'Uxlayotgan';
        else if (visits >= 30) segment = 'VIP';
        else if (visits >= 10) segment = 'Muntazam';
        else segment = 'Yangi';

        return {
          id: g.userId,
          name: u ? [u.name, u.surname].filter(Boolean).join(' ') || u.phone : 'Noma\'lum',
          phone: u?.phone ?? '',
          visits,
          totalSpent: g._sum.amount ?? 0,
          lastVisit: last.toISOString(),
          segment,
        };
      })
      .sort((a, b) => b.totalSpent - a.totalSpent);
  }

  // ───────────────────────── Products ─────────────────────────

  async products(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const items = await this.prisma.product.findMany({
      where: { businessId: business.id },
      orderBy: { createdAt: 'desc' },
    });
    return items.map((p) => ({
      id: p.id,
      name: p.nameUz,
      price: p.price,
      costPrice: p.costPrice,
      unit: p.unit,
      barcode: p.barcode ?? '',
      sku: p.sku ?? '',
      category: p.category ?? '-',
      size: p.size ?? '',
      color: p.color ?? '',
      stock: p.stock,
      active: p.isActive,
    }));
  }

  async createProduct(userId: string, dto: CreateProductDto) {
    const business = await this.getOwnerBusiness(userId);
    const p = await this.prisma.product.create({
      data: {
        businessId: business.id,
        nameUz: dto.name,
        price: dto.price,
        costPrice: dto.costPrice ?? 0,
        unit: dto.unit,
        category: dto.category,
        barcode: dto.barcode,
        sku: dto.sku,
        size: dto.size,
        color: dto.color,
        stock: dto.stock ?? 0,
        minStock: dto.minStock ?? 0,
      },
    });
    return { success: true, id: p.id };
  }

  async updateProduct(userId: string, id: string, dto: UpdateProductDto) {
    const business = await this.getOwnerBusiness(userId);
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing || existing.businessId !== business.id) {
      throw new NotFoundException('Mahsulot topilmadi');
    }
    await this.prisma.product.update({
      where: { id },
      data: {
        nameUz: dto.name,
        price: dto.price,
        category: dto.category,
        barcode: dto.barcode,
        stock: dto.stock,
        isActive: dto.isActive,
      },
    });
    return { success: true };
  }

  async deleteProduct(userId: string, id: string) {
    const business = await this.getOwnerBusiness(userId);
    const existing = await this.prisma.product.findUnique({ where: { id } });
    if (!existing || existing.businessId !== business.id) {
      throw new NotFoundException('Mahsulot topilmadi');
    }
    await this.prisma.product.delete({ where: { id } });
    return { success: true };
  }

  // ───────────────────────── Employees ─────────────────────────

  async employees(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const members = await this.prisma.businessUser.findMany({
      where: { businessId: business.id },
      include: { user: { select: { name: true, surname: true, phone: true } } },
      orderBy: { createdAt: 'desc' },
    });
    return members.map((m) => ({
      id: m.id,
      name: [m.user.name, m.user.surname].filter(Boolean).join(' ') || m.user.phone,
      phone: m.user.phone,
      role: m.role,
      active: m.isActive,
    }));
  }

  async createEmployee(userId: string, dto: CreateEmployeeDto) {
    const business = await this.getOwnerBusiness(userId);
    const phone = `+998${dto.phone.replace(/\D/g, '').slice(-9)}`;

    const user = await this.prisma.user.upsert({
      where: { phone },
      create: { phone, name: dto.name },
      update: { name: dto.name },
    });

    const membership = await this.prisma.businessUser.upsert({
      where: { businessId_userId: { businessId: business.id, userId: user.id } },
      create: {
        businessId: business.id,
        userId: user.id,
        role: dto.role,
        permissions: dto.permissions ?? undefined,
        createdById: userId,
      },
      update: { role: dto.role, isActive: true },
    });

    return { success: true, id: membership.id };
  }

  async deleteEmployee(userId: string, id: string) {
    const business = await this.getOwnerBusiness(userId);
    const member = await this.prisma.businessUser.findUnique({ where: { id } });
    if (!member || member.businessId !== business.id) {
      throw new NotFoundException('Xodim topilmadi');
    }
    await this.prisma.businessUser.update({ where: { id }, data: { isActive: false } });
    return { success: true };
  }

  // ───────────────────────── Promotions ─────────────────────────

  async promotions(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const items = await this.prisma.promotion.findMany({
      where: { businessId: business.id },
      orderBy: { createdAt: 'desc' },
    });
    return items.map((p) => ({
      id: p.id,
      title: p.titleUz,
      type: p.type,
      discountPct: p.discountPct,
      status: p.status.toLowerCase(),
      period: this.periodLabel(p.startsAt, p.endsAt),
      rejectReason: p.rejectReason ?? undefined,
    }));
  }

  async createPromotion(userId: string, dto: CreatePromotionDto) {
    const business = await this.getOwnerBusiness(userId);
    const p = await this.prisma.promotion.create({
      data: {
        businessId: business.id,
        type: dto.type as PromotionType,
        discountPct: dto.discountPct,
        titleUz: dto.title,
        description: dto.description,
        status: PromotionStatus.PENDING,
        startsAt: dto.startsAt ? new Date(dto.startsAt) : null,
        endsAt: dto.endsAt ? new Date(dto.endsAt) : null,
      },
    });
    return { success: true, id: p.id };
  }

  // ───────────────────────── Statistics ─────────────────────────

  async statistics(userId: string) {
    const business = await this.getOwnerBusiness(userId);
    const txs = await this.prisma.transaction.findMany({
      where: { businessId: business.id },
      select: { amount: true, paymentType: true, userId: true, createdAt: true },
    });

    // Mijoz segmentlari
    const byUser = new Map<string, { visits: number; last: number }>();
    for (const t of txs) {
      const cur = byUser.get(t.userId) ?? { visits: 0, last: 0 };
      cur.visits += 1;
      cur.last = Math.max(cur.last, t.createdAt.getTime());
      byUser.set(t.userId, cur);
    }
    const now = Date.now();
    const seg = { VIP: 0, Muntazam: 0, Yangi: 0, Uxlayotgan: 0 };
    for (const v of byUser.values()) {
      const days = (now - v.last) / 86400000;
      if (days > 30) seg.Uxlayotgan += 1;
      else if (v.visits >= 30) seg.VIP += 1;
      else if (v.visits >= 10) seg.Muntazam += 1;
      else seg.Yangi += 1;
    }
    const total = byUser.size || 1;
    const segments = [
      { name: 'VIP', value: Math.round((seg.VIP / total) * 100), color: '#C9A84C' },
      { name: 'Muntazam', value: Math.round((seg.Muntazam / total) * 100), color: '#2196F3' },
      { name: 'Yangi', value: Math.round((seg.Yangi / total) * 100), color: '#4CAF50' },
      { name: 'Uxlayotgan', value: Math.round((seg.Uxlayotgan / total) * 100), color: '#9E9E9E' },
    ];

    // To'lov turlari bo'yicha
    const pay = { Naqd: 0, Karta: 0, QR: 0 };
    for (const t of txs) pay[payLabel(t.paymentType)] += t.amount;
    const payTotal = pay.Naqd + pay.Karta + pay.QR || 1;
    const payments = [
      { name: 'Naqd', value: Math.round((pay.Naqd / payTotal) * 100), color: '#4CAF50' },
      { name: 'Karta', value: Math.round((pay.Karta / payTotal) * 100), color: '#2196F3' },
      { name: 'QR', value: Math.round((pay.QR / payTotal) * 100), color: '#C9A84C' },
    ];

    return { segments, payments };
  }

  private periodLabel(start: Date | null, end: Date | null): string {
    const fmt = (d: Date) =>
      `${d.getDate().toString().padStart(2, '0')}.${(d.getMonth() + 1).toString().padStart(2, '0')}`;
    if (start && end) return `${fmt(start)} – ${fmt(end)}`;
    if (start) return `${fmt(start)} dan`;
    return '—';
  }
}
