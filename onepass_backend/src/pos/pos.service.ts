import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Business } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CheckoutDto } from './dto/checkout.dto';

@Injectable()
export class PosService {
  constructor(private readonly prisma: PrismaService) {}

  /** Kassirga (yoki egasiga) biriktirilgan biznesni topadi. */
  private async getCashierBusiness(userId: string): Promise<Business> {
    const owned = await this.prisma.business.findFirst({ where: { ownerId: userId } });
    if (owned) return owned;

    const membership = await this.prisma.businessUser.findFirst({
      where: { userId, isActive: true },
      include: { business: true },
    });
    if (membership?.business) return membership.business;

    throw new ForbiddenException('Sizga biznes biriktirilmagan');
  }

  async session(userId: string) {
    const business = await this.getCashierBusiness(userId);
    const startToday = new Date();
    startToday.setHours(0, 0, 0, 0);

    const todaySales = await this.prisma.transaction.findMany({
      where: { businessId: business.id, cashierId: userId, createdAt: { gte: startToday } },
      select: { amount: true },
    });

    return {
      business: { id: business.id, name: business.name, discountPercent: business.discountPercent },
      today: {
        count: todaySales.length,
        total: todaySales.reduce((s, t) => s + t.amount, 0),
      },
    };
  }

  async products(userId: string) {
    const business = await this.getCashierBusiness(userId);
    const items = await this.prisma.product.findMany({
      where: { businessId: business.id, isActive: true },
      orderBy: { nameUz: 'asc' },
    });
    return items.map((p) => ({
      id: p.id,
      name: p.nameUz,
      price: p.price,
      category: p.category ?? '-',
      barcode: p.barcode ?? '',
      stock: p.stock,
    }));
  }

  async checkout(cashierId: string, dto: CheckoutDto) {
    const business = await this.getCashierBusiness(cashierId);

    // 1) QR sessiyani tekshirish
    const session = await this.prisma.qrSession.findUnique({ where: { hash: dto.qrHash } });
    if (!session) throw new NotFoundException('QR kod topilmadi');
    if (session.businessId !== business.id) {
      throw new BadRequestException('QR kod boshqa biznesga tegishli');
    }
    if (session.usedAt) throw new BadRequestException('Bu QR kod allaqachon ishlatilgan');
    if (session.expiresAt < new Date()) throw new BadRequestException('QR kod muddati tugagan');

    // 2) Savatni hisoblash
    const ids = dto.items.map((i) => i.productId);
    const products = await this.prisma.product.findMany({
      where: { id: { in: ids }, businessId: business.id },
    });
    const pmap = new Map(products.map((p) => [p.id, p]));

    let subtotal = 0;
    const lines = dto.items.map((it) => {
      const p = pmap.get(it.productId);
      if (!p) throw new BadRequestException('Mahsulot topilmadi');
      const total = p.price * it.qty;
      subtotal += total;
      return { name: p.nameUz, qty: it.qty, price: p.price, total };
    });

    const discount = Math.round((subtotal * business.discountPercent) / 100);

    // 3) QR ni yopish + tranzaksiya yozish (atomik)
    const [, tx] = await this.prisma.$transaction([
      this.prisma.qrSession.update({
        where: { id: session.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.transaction.create({
        data: {
          userId: session.userId,
          businessId: business.id,
          cashierId,
          amount: subtotal,
          discountAmount: discount,
          paymentType: dto.paymentType,
          qrSessionId: session.id,
        },
      }),
    ]);

    const customer = await this.prisma.user.findUnique({
      where: { id: session.userId },
      select: { name: true, surname: true, phone: true },
    });

    return {
      success: true,
      transactionId: tx.id,
      lines,
      subtotal,
      discountPercent: business.discountPercent,
      discount,
      total: subtotal - discount,
      paymentType: dto.paymentType,
      customer: {
        name: customer ? [customer.name, customer.surname].filter(Boolean).join(' ') : '',
        phone: customer?.phone ?? '',
      },
    };
  }
}
