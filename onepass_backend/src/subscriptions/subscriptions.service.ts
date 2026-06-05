import { BadRequestException, Injectable } from '@nestjs/common';
import { PlanType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { BuySubscriptionDto } from './dto/buy-subscription.dto';

@Injectable()
export class SubscriptionsService {
  constructor(private readonly prisma: PrismaService) {}

  getPlans() {
    return this.prisma.plan.findMany({ orderBy: { sortOrder: 'asc' } });
  }

  getMine(userId: string) {
    return this.prisma.subscription.findFirst({
      where: { userId, isActive: true },
      orderBy: { endsAt: 'desc' },
    });
  }

  async buy(userId: string, dto: BuySubscriptionDto) {
    const plan = await this.prisma.plan.findUnique({ where: { code: dto.plan } });
    if (!plan) throw new BadRequestException('Bunday tarif mavjud emas');

    // TODO: bu yerda Payme/Click/Uzum to'lov tasdig'i amalga oshiriladi.
    // Hozircha to'lov muvaffaqiyatli deb hisoblanadi (dev rejim).

    // Oldingi aktiv obunalarni nofaol qilamiz
    await this.prisma.subscription.updateMany({
      where: { userId, isActive: true },
      data: { isActive: false },
    });

    const now = new Date();
    const endsAt = new Date(now.getTime());
    endsAt.setMonth(endsAt.getMonth() + 1);

    const subscription = await this.prisma.subscription.create({
      data: {
        userId,
        plan: plan.code as PlanType,
        price: plan.priceMonthly,
        paymentMethod: dto.paymentMethod,
        startsAt: now,
        endsAt,
        isTrial: false,
        isActive: true,
      },
    });

    return { success: true, subscription };
  }
}
