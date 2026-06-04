import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async findMine(userId: string) {
    const transactions = await this.prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: { business: { select: { id: true, name: true, imageColor: true } } },
    });

    return transactions.map((t) => ({
      id: t.id,
      businessName: t.business.name,
      amount: t.amount,
      discountAmount: t.discountAmount,
      paymentType: t.paymentType,
      createdAt: t.createdAt,
    }));
  }
}
