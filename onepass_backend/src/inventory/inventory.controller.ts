import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { InventoryService } from './inventory.service';
import { ReceivingDto } from './dto/receiving.dto';
import { WriteoffDto } from './dto/writeoff.dto';

@Roles(
  UserRole.BUSINESS_OWNER,
  UserRole.MANAGER,
  UserRole.ACCOUNTANT,
  UserRole.SUPER_ADMIN,
)
@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventory: InventoryService) {}

  @Get('config')
  config(@CurrentUser('id') userId: string) {
    return this.inventory.config(userId);
  }

  @Get('stock')
  stock(@CurrentUser('id') userId: string) {
    return this.inventory.stock(userId);
  }

  @Get('movements')
  movements(@CurrentUser('id') userId: string) {
    return this.inventory.movements(userId);
  }

  @Post('receiving')
  receiving(@CurrentUser('id') userId: string, @Body() dto: ReceivingDto) {
    return this.inventory.receiving(userId, dto);
  }

  @Post('writeoff')
  writeoff(@CurrentUser('id') userId: string, @Body() dto: WriteoffDto) {
    return this.inventory.writeoff(userId, dto);
  }

  @Get('suppliers')
  suppliers(@CurrentUser('id') userId: string) {
    return this.inventory.suppliers(userId);
  }

  @Post('suppliers')
  createSupplier(@CurrentUser('id') userId: string, @Body() dto: CreateSupplierDto) {
    return this.inventory.createSupplier(userId, dto);
  }
}
