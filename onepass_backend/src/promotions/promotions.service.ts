import { Injectable } from '@nestjs/common';
import { Prisma, PromotionType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PromotionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(type?: string) {
    const where: Prisma.PromotionWhereInput = { status: 'ACTIVE' };
    if (type && (Object.values(PromotionType) as string[]).includes(type)) {
      where.type = type as PromotionType;
    }

    const promotions = await this.prisma.promotion.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { business: { select: { id: true, name: true } } },
    });

    return promotions.map((p) => ({
      id: p.id,
      businessId: p.businessId,
      businessName: p.business.name,
      type: p.type,
      title: p.titleUz,
      description: p.description,
      discountPercent: p.discountPct,
      imageColor: p.imageColor,
      imageUrl: p.imageUrl,
      likes: p.likes,
    }));
  }
}
