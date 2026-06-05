import {
  BadRequestException,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Business, Prisma, StockMovementType } from '@prisma/client';
import { getBusinessConfig } from '../common/business-config';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { ReceivingDto } from './dto/receiving.dto';
import { WriteoffDto } from './dto/writeoff.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  private async getBusiness(userId: string): Promise<Business> {
    const owned = await this.prisma.business.findFirst({ where: { ownerId: userId } });
    if (owned) return owned;
    const membership = await this.prisma.businessUser.findFirst({
      where: { userId, isActive: true },
      include: { business: true },
    });
    if (membership?.business) return membership.business;
    throw new ForbiddenException('Sizga biznes biriktirilmagan');
  }

  /** Biznes turi konfiguratsiyasi (birliklar + funksiyalar). */
  async config(userId: string) {
    const business = await this.getBusiness(userId);
    return getBusinessConfig(business.type);
  }

  /** Joriy qoldiq (ostatka) + past qoldiq belgisi. */
  async stock(userId: string) {
    const business = await this.getBusiness(userId);
    const products = await this.prisma.product.findMany({
      where: { businessId: business.id },
      orderBy: { nameUz: 'asc' },
    });
    return products.map((p) => ({
      id: p.id,
      name: p.nameUz,
      unit: p.unit,
      category: p.category ?? '-',
      barcode: p.barcode ?? '',
      sku: p.sku ?? '',
      size: p.size ?? '',
      color: p.color ?? '',
      price: p.price,
      costPrice: p.costPrice,
      stock: p.stock,
      minStock: p.minStock,
      lowStock: p.stock <= p.minStock && p.minStock > 0,
      stockValue: Math.round(p.stock * p.costPrice),
    }));
  }

  /** Prixod (kirim) — qoldiqni oshiradi, RECEIVING harakati yoziladi. */
  async receiving(userId: string, dto: ReceivingDto) {
    const business = await this.getBusiness(userId);
    const products = await this.validateProducts(
      business.id,
      dto.items.map((i) => i.productId),
    );

    const ops: Prisma.PrismaPromise<unknown>[] = [];
    for (const item of dto.items) {
      const product = products.get(item.productId)!;
      ops.push(
        this.prisma.product.update({
          where: { id: item.productId },
          data: {
            stock: { increment: item.qty },
            // Tannarx berilgan bo'lsa yangilaymiz
            ...(item.costPrice != null ? { costPrice: item.costPrice } : {}),
          },
        }),
      );
      ops.push(
        this.prisma.stockMovement.create({
          data: {
            businessId: business.id,
            productId: item.productId,
            type: StockMovementType.RECEIVING,
            qty: item.qty,
            costPrice: item.costPrice ?? product.costPrice,
            supplierId: dto.supplierId,
            createdById: userId,
          },
        }),
      );
    }

    await this.prisma.$transaction(ops);
    return { success: true, count: dto.items.length };
  }

  /** Spisaniye (hisobdan chiqarish) — qoldiqni kamaytiradi. */
  async writeoff(userId: string, dto: WriteoffDto) {
    const business = await this.getBusiness(userId);
    await this.validateProducts(
      business.id,
      dto.items.map((i) => i.productId),
    );

    const ops: Prisma.PrismaPromise<unknown>[] = [];
    for (const item of dto.items) {
      ops.push(
        this.prisma.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.qty } },
        }),
      );
      ops.push(
        this.prisma.stockMovement.create({
          data: {
            businessId: business.id,
            productId: item.productId,
            type: StockMovementType.WRITEOFF,
            qty: -item.qty,
            reason: dto.reason,
            createdById: userId,
          },
        }),
      );
    }

    await this.prisma.$transaction(ops);
    return { success: true, count: dto.items.length };
  }

  /** Ombor harakatlari tarixi. */
  async movements(userId: string) {
    const business = await this.getBusiness(userId);
    const items = await this.prisma.stockMovement.findMany({
      where: { businessId: business.id },
      orderBy: { createdAt: 'desc' },
      take: 100,
      include: {
        product: { select: { nameUz: true, unit: true } },
        supplier: { select: { name: true } },
      },
    });
    return items.map((m) => ({
      id: m.id,
      productName: m.product.nameUz,
      unit: m.product.unit,
      type: m.type,
      qty: m.qty,
      costPrice: m.costPrice,
      reason: m.reason ?? '',
      supplier: m.supplier?.name ?? '',
      createdAt: m.createdAt.toISOString(),
    }));
  }

  async suppliers(userId: string) {
    const business = await this.getBusiness(userId);
    return this.prisma.supplier.findMany({
      where: { businessId: business.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createSupplier(userId: string, dto: CreateSupplierDto) {
    const business = await this.getBusiness(userId);
    const s = await this.prisma.supplier.create({
      data: { businessId: business.id, name: dto.name, phone: dto.phone, note: dto.note },
    });
    return { success: true, id: s.id };
  }

  private async validateProducts(businessId: string, ids: string[]) {
    const products = await this.prisma.product.findMany({
      where: { id: { in: ids }, businessId },
    });
    const map = new Map(products.map((p) => [p.id, p]));
    for (const id of ids) {
      if (!map.has(id)) throw new BadRequestException('Mahsulot topilmadi yoki sizga tegishli emas');
    }
    return map;
  }
}
