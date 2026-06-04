import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { distanceMeters } from '../common/utils/geo.util';
import { PrismaService } from '../prisma/prisma.service';

interface ListQuery {
  categoryId?: string;
  search?: string;
  sort?: string; // near | rating | new | discount
  lat?: number;
  lng?: number;
}

@Injectable()
export class BusinessesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string, query: ListQuery) {
    const where: Prisma.BusinessWhereInput = { status: 'ACTIVE' };
    if (query.categoryId) where.categoryId = query.categoryId;
    if (query.search) {
      where.name = { contains: query.search, mode: 'insensitive' };
    }

    const [items, favorites] = await Promise.all([
      this.prisma.business.findMany({ where, include: { category: true } }),
      this.prisma.favorite.findMany({
        where: { userId },
        select: { businessId: true },
      }),
    ]);
    const favSet = new Set(favorites.map((f) => f.businessId));

    let result = items.map((b) => this.toCard(b, favSet, query));

    switch (query.sort) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'new':
        result = result.filter(() => true);
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'discount':
        result.sort((a, b) => b.discountPercent - a.discountPercent);
        break;
      case 'near':
        if (query.lat != null && query.lng != null) {
          result.sort(
            (a, b) => (a.distanceMeters ?? 1e9) - (b.distanceMeters ?? 1e9),
          );
        }
        break;
    }

    return result;
  }

  async findOne(userId: string, id: string) {
    const business = await this.prisma.business.findUnique({
      where: { id },
      include: { category: true },
    });
    if (!business) throw new NotFoundException('Biznes topilmadi');

    const favorite = await this.prisma.favorite.findUnique({
      where: { userId_businessId: { userId, businessId: id } },
    });

    const similarRaw = await this.prisma.business.findMany({
      where: { categoryId: business.categoryId, id: { not: id }, status: 'ACTIVE' },
      take: 4,
      include: { category: true },
    });
    const favSet = new Set<string>();
    const similar = similarRaw.map((b) => this.toCard(b, favSet, {}));

    return {
      ...this.toCard(business, new Set(favorite ? [id] : []), {}),
      description: business.description,
      address: business.address,
      phone: business.phone,
      lat: business.lat,
      lng: business.lng,
      workingHours: business.workingHours,
      reviewCount: business.reviewCount,
      similar,
    };
  }

  async getStories(businessId: string) {
    const stories = await this.prisma.story.findMany({
      where: { businessId, expiresAt: { gt: new Date() } },
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { id: true, name: true, photoUrl: true } } },
    });
    return stories;
  }

  async addFavorite(userId: string, businessId: string) {
    await this.ensureBusiness(businessId);
    await this.prisma.favorite.upsert({
      where: { userId_businessId: { userId, businessId } },
      create: { userId, businessId },
      update: {},
    });
    return { isFavorite: true };
  }

  async removeFavorite(userId: string, businessId: string) {
    await this.prisma.favorite.deleteMany({ where: { userId, businessId } });
    return { isFavorite: false };
  }

  async getFavorites(userId: string) {
    const favorites = await this.prisma.favorite.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { business: { include: { category: true } } },
    });
    const favSet = new Set(favorites.map((f) => f.businessId));
    return favorites.map((f) => this.toCard(f.business, favSet, {}));
  }

  // ───────────────────────── yordamchilar ─────────────────────────

  private async ensureBusiness(id: string) {
    const exists = await this.prisma.business.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Biznes topilmadi');
  }

  private toCard(
    b: Prisma.BusinessGetPayload<{ include: { category: true } }>,
    favSet: Set<string>,
    query: { lat?: number; lng?: number },
  ) {
    let dist: number | null = null;
    if (query.lat != null && query.lng != null) {
      dist = distanceMeters(query.lat, query.lng, b.lat, b.lng);
    }
    return {
      id: b.id,
      name: b.name,
      categoryId: b.categoryId,
      categoryName: b.category?.nameUz ?? '',
      imageColor: b.imageColor,
      imageUrl: b.imageUrl,
      rating: b.rating,
      reviewCount: b.reviewCount,
      discountPercent: b.discountPercent,
      distanceMeters: dist,
      address: b.address,
      isOpen: this.isOpenNow(b.workingHours),
      isNew: b.isNew,
      isFavorite: favSet.has(b.id),
    };
  }

  private isOpenNow(workingHours: Prisma.JsonValue | null): boolean {
    if (!workingHours || typeof workingHours !== 'object') return true;
    const days = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const key = days[new Date().getDay()];
    const value = (workingHours as Record<string, unknown>)[key];
    if (typeof value !== 'string' || !value.includes('-')) return true;
    const [from, to] = value.split('-').map((s) => s.trim());
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    const parse = (t: string): number => {
      const [h, m] = t.split(':').map((x) => parseInt(x, 10));
      return h * 60 + (m || 0);
    };
    return cur >= parse(from) && cur <= parse(to);
  }
}
