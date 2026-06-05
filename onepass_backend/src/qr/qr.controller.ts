import { Body, Controller, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { GenerateQrDto } from './dto/generate-qr.dto';
import { ValidateQrDto } from './dto/validate-qr.dto';
import { QrService } from './qr.service';

@Controller('qr')
export class QrController {
  constructor(private readonly qr: QrService) {}

  // Foydalanuvchi QR yaratadi
  @Post('generate')
  generate(@CurrentUser('id') userId: string, @Body() dto: GenerateQrDto) {
    return this.qr.generate(userId, dto);
  }

  // Kassir/biznes QR ni tekshiradi (POS paneli)
  @Roles(
    UserRole.CASHIER,
    UserRole.MANAGER,
    UserRole.BUSINESS_OWNER,
    UserRole.SUPER_ADMIN,
  )
  @Post('validate')
  validate(@Body() dto: ValidateQrDto) {
    return this.qr.validate(dto);
  }
}
