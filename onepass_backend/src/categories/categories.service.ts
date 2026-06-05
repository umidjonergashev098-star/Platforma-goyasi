import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const categories = await this.prisma.category.findMany({
      orderBy: { sortOrder: 'asc' },
      include: {
        _count: {
          select: { businesses: { where: { status: 'ACTIVE' } } },
        },
      },
    });

    return categories.map((c) => ({
      id: c.id,
      slug: c.slug,
      nameUz: c.nameUz,
      nameRu: c.nameRu,
      nameEn: c.nameEn,
      icon: c.icon,
      businessCount: c._count.businesses,
    }));
  }
}
