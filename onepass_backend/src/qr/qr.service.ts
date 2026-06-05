import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomBytes } from 'crypto';
import { distanceMeters } from '../common/utils/geo.util';
import { PrismaService } from '../prisma/prisma.service';
import { GenerateQrDto } from './dto/generate-qr.dto';
import { ValidateQrDto } from './dto/validate-qr.dto';

@Injectable()
export class QrService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly config: ConfigService,
  ) {}

  private get ttlSeconds(): number {
    return parseInt(this.config.get<string>('QR_TTL_SECONDS') ?? '60', 10);
  }

  private get geoRadius(): number {
    return parseInt(this.config.get<string>('QR_GEO_RADIUS_METERS') ?? '100', 10);
  }

  async generate(userId: string, dto: GenerateQrDto) {
    // 1) Aktiv obuna tekshiruvi
    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, isActive: true, endsAt: { gt: new Date() } },
    });
    if (!subscription) {
      throw new ForbiddenException({
        code: 'NO_SUBSCRIPTION',
        message: 'QR koddan foydalanish uchun obuna sotib oling',
      });
    }

    // 2) Biznes mavjudligi
    const business = await this.prisma.business.findUnique({
      where: { id: dto.businessId },
    });
    if (!business) throw new NotFoundException('Biznes topilmadi');

    // 3) Geo-lock (koordinata berilgan bo'lsa va biznesda koordinata bo'lsa)
    if (dto.lat != null && dto.lng != null && (business.lat !== 0 || business.lng !== 0)) {
      const dist = distanceMeters(dto.lat, dto.lng, business.lat, business.lng);
      if (dist > this.geoRadius) {
        throw new ForbiddenException({
          code: 'OUT_OF_AREA',
          message: `Siz ${business.name} joylashuvida emassiz`,
        });
      }
    }

    // 4) Bir martalik, vaqtli hash
    const hash = randomBytes(24).toString('hex');
    const expiresAt = new Date(Date.now() + this.ttlSeconds * 1000);

    const session = await this.prisma.qrSession.create({
      data: {
        userId,
        businessId: business.id,
        hash,
        lat: dto.lat ?? 0,
        lng: dto.lng ?? 0,
        paymentType: dto.paymentType,
        expiresAt,
      },
    });

    return {
      id: session.id,
      hash,
      payload: `onepass://qr?h=${hash}`,
      paymentType: session.paymentType,
      businessName: business.name,
      expiresAt,
      ttlSeconds: this.ttlSeconds,
    };
  }

  /** Kassir tomonidan QR tekshiruvi va chegirma qo'llash. */
  async validate(dto: ValidateQrDto) {
    const session = await this.prisma.qrSession.findUnique({
      where: { hash: dto.hash },
      include: { business: true },
    });
    if (!session) throw new NotFoundException('QR kod topilmadi');
    if (session.usedAt) throw new BadRequestException('Bu QR kod allaqachon ishlatilgan');
    if (session.expiresAt < new Date()) {
      throw new BadRequestException('QR kod muddati tugagan');
    }

    const amount = dto.amount ?? 0;
    const discountAmount = Math.round((amount * session.business.discountPercent) / 100);

    const [, transaction] = await this.prisma.$transaction([
      this.prisma.qrSession.update({
        where: { id: session.id },
        data: { usedAt: new Date() },
      }),
      this.prisma.transaction.create({
        data: {
          userId: session.userId,
          businessId: session.businessId,
          amount,
          discountAmount,
          paymentType: session.paymentType,
          qrSessionId: session.id,
        },
      }),
    ]);

    return {
      success: true,
      transactionId: transaction.id,
      discountPercent: session.business.discountPercent,
      discountAmount,
      finalAmount: amount - discountAmount,
    };
  }
}
