import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';

@Injectable()
export class ReviewsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateReviewDto) {
    const business = await this.prisma.business.findUnique({
      where: { id: dto.businessId },
    });
    if (!business) throw new NotFoundException('Biznes topilmadi');

    const review = await this.prisma.review.create({
      data: {
        userId,
        businessId: dto.businessId,
        rating: dto.rating,
        comment: dto.comment,
        mediaUrl: dto.mediaUrl,
      },
    });

    // Biznes reytingini qayta hisoblash
    const agg = await this.prisma.review.aggregate({
      where: { businessId: dto.businessId },
      _avg: { rating: true },
      _count: true,
    });
    await this.prisma.business.update({
      where: { id: dto.businessId },
      data: {
        rating: Math.round((agg._avg.rating ?? 0) * 10) / 10,
        reviewCount: agg._count,
      },
    });

    // Storisga joylash (24 soat)
    if (dto.createStory) {
      await this.prisma.story.create({
        data: {
          userId,
          businessId: dto.businessId,
          rating: dto.rating,
          mediaUrl: dto.mediaUrl,
          expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
        },
      });
    }

    return { success: true, review };
  }

  getFeed() {
    return this.prisma.story.findMany({
      where: { expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      include: {
        business: { select: { id: true, name: true, imageColor: true } },
        user: { select: { id: true, name: true, photoUrl: true } },
      },
    });
  }
}
