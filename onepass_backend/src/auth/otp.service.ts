import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

interface OtpEntry {
  code: string;
  expiresAt: number;
  attempts: number;
}

/**
 * OTP boshqaruvi.
 * DEV rejimda haqiqiy SMS yuborilmaydi — sozlamadagi qat'iy kod ishlatiladi.
 * PRODUCTION'da bu yer Eskiz.uz / Unibell SMS API'ga ulanadi (TODO).
 * Eslatma: ko'p instansiyali muhitda bu Map o'rniga Redis ishlatiladi.
 */
@Injectable()
export class OtpService {
  private readonly logger = new Logger('OTP');
  private readonly store = new Map<string, OtpEntry>();

  constructor(private readonly config: ConfigService) {}

  private get devMode(): boolean {
    return (this.config.get<string>('OTP_DEV_MODE') ?? 'true') !== 'false';
  }

  private get ttlSeconds(): number {
    return parseInt(this.config.get<string>('OTP_TTL_SECONDS') ?? '90', 10);
  }

  /** Kod yaratadi va (dev rejimda) qaytaradi. */
  issue(phone: string): { code: string; devMode: boolean } {
    const code = this.devMode
      ? this.config.get<string>('OTP_DEV_CODE') ?? '123456'
      : String(Math.floor(100000 + Math.random() * 900000));

    this.store.set(phone, {
      code,
      expiresAt: Date.now() + this.ttlSeconds * 1000,
      attempts: 0,
    });

    if (this.devMode) {
      this.logger.warn(`[DEV] ${phone} uchun OTP: ${code}`);
    } else {
      // TODO: Eskiz.uz orqali SMS yuborish
      this.logger.log(`OTP ${phone} raqamiga yuborildi`);
    }
    return { code, devMode: this.devMode };
  }

  /** Kodni tekshiradi. To'g'ri bo'lsa o'chiradi. */
  verify(phone: string, code: string): boolean {
    const entry = this.store.get(phone);
    if (!entry) return false;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(phone);
      return false;
    }
    entry.attempts += 1;
    if (entry.attempts > 5) {
      this.store.delete(phone);
      return false;
    }
    if (entry.code !== code) return false;
    this.store.delete(phone);
    return true;
  }
}
