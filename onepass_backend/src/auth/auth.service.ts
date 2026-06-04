import {
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { PlanType, SubscriptionPaymentMethod, User } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { RefreshDto } from './dto/refresh.dto';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { OtpService } from './otp.service';

/** Telefon raqamini +998XXXXXXXXX ko'rinishiga keltiradi. */
function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  const last9 = digits.slice(-9);
  return `+998${last9}`;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
    private readonly otp: OtpService,
  ) {}

  async sendOtp(dto: SendOtpDto) {
    const phone = normalizePhone(dto.phone);
    const { devMode, code } = this.otp.issue(phone);
    return {
      success: true,
      message: 'Tasdiqlash kodi yuborildi',
      // Dev rejimda kodni javobda ham qaytaramiz (qulaylik uchun)
      ...(devMode ? { devCode: code } : {}),
    };
  }

  async verifyOtp(dto: VerifyOtpDto) {
    const phone = normalizePhone(dto.phone);
    if (!this.otp.verify(phone, dto.code)) {
      throw new UnauthorizedException("Tasdiqlash kodi noto'g'ri yoki muddati o'tgan");
    }

    let user = await this.prisma.user.findUnique({ where: { phone } });
    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      user = await this.prisma.user.create({ data: { phone } });
      // TZ: birinchi kirishda 10 daqiqalik bepul Standart sinov
      await this.prisma.subscription.create({
        data: {
          userId: user.id,
          plan: PlanType.STANDARD,
          price: 0,
          paymentMethod: SubscriptionPaymentMethod.TRIAL,
          isTrial: true,
          endsAt: new Date(Date.now() + 10 * 60 * 1000),
        },
      });
    }

    if (user.status === 'BLOCKED') {
      throw new ForbiddenException('Akkaunt bloklangan');
    }

    const tokens = await this.issueTokens(user);
    return { ...tokens, isNewUser, user: this.sanitize(user) };
  }

  async refresh(dto: RefreshDto) {
    const secret = this.config.get<string>('JWT_REFRESH_SECRET');
    let payload: { sub: string };
    try {
      payload = await this.jwt.verifyAsync(dto.refreshToken, { secret });
    } catch {
      throw new UnauthorizedException('Refresh token yaroqsiz');
    }

    const tokens = await this.prisma.refreshToken.findMany({
      where: { userId: payload.sub, revoked: false },
    });

    let matched = null;
    for (const t of tokens) {
      if (await bcrypt.compare(dto.refreshToken, t.tokenHash)) {
        matched = t;
        break;
      }
    }
    if (!matched) {
      throw new UnauthorizedException('Refresh token topilmadi yoki bekor qilingan');
    }

    // Rotatsiya — eskisini bekor qilamiz
    await this.prisma.refreshToken.update({
      where: { id: matched.id },
      data: { revoked: true },
    });

    const user = await this.prisma.user.findUnique({ where: { id: payload.sub } });
    if (!user) {
      throw new UnauthorizedException('Foydalanuvchi topilmadi');
    }
    return this.issueTokens(user);
  }

  async logout(userId: string) {
    await this.prisma.refreshToken.updateMany({
      where: { userId, revoked: false },
      data: { revoked: true },
    });
    return { success: true };
  }

  // ───────────────────────── ichki yordamchilar ─────────────────────────

  private async issueTokens(user: User) {
    const payload = { sub: user.id, phone: user.phone, role: user.role };

    const accessToken = await this.jwt.signAsync(payload, {
      secret: this.config.get<string>('JWT_ACCESS_SECRET'),
      expiresIn: this.config.get<string>('JWT_ACCESS_TTL') ?? '15m',
    });
    const refreshToken = await this.jwt.signAsync(payload, {
      secret: this.config.get<string>('JWT_REFRESH_SECRET'),
      expiresIn: this.config.get<string>('JWT_REFRESH_TTL') ?? '30d',
    });

    const tokenHash = await bcrypt.hash(refreshToken, 10);
    const decoded = this.jwt.decode(refreshToken) as { exp?: number };
    const expiresAt = new Date((decoded?.exp ?? Math.floor(Date.now() / 1000)) * 1000);

    await this.prisma.refreshToken.create({
      data: { userId: user.id, tokenHash, expiresAt },
    });

    return { accessToken, refreshToken };
  }

  private sanitize(user: User) {
    const { pinHash, ...rest } = user;
    return rest;
  }
}
