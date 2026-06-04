import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { CheckoutDto } from './dto/checkout.dto';
import { PosService } from './pos.service';

@Roles(
  UserRole.CASHIER,
  UserRole.MANAGER,
  UserRole.BUSINESS_OWNER,
  UserRole.SUPER_ADMIN,
)
@Controller('pos')
export class PosController {
  constructor(private readonly pos: PosService) {}

  @Get('session')
  session(@CurrentUser('id') userId: string) {
    return this.pos.session(userId);
  }

  @Get('products')
  products(@CurrentUser('id') userId: string) {
    return this.pos.products(userId);
  }

  @Post('checkout')
  checkout(@CurrentUser('id') userId: string, @Body() dto: CheckoutDto) {
    return this.pos.checkout(userId, dto);
  }
}
