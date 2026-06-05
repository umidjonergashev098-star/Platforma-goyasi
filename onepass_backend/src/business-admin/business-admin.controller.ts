import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { UserRole } from '@prisma/client';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { BusinessAdminService } from './business-admin.service';
import { CreateEmployeeDto } from './dto/create-employee.dto';
import { CreatePromotionDto } from './dto/create-promotion.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Roles(UserRole.BUSINESS_OWNER, UserRole.MANAGER, UserRole.SUPER_ADMIN)
@Controller('business-admin')
export class BusinessAdminController {
  constructor(private readonly service: BusinessAdminService) {}

  @Get('overview')
  overview(@CurrentUser('id') userId: string) {
    return this.service.overview(userId);
  }

  @Get('customers')
  customers(@CurrentUser('id') userId: string) {
    return this.service.customers(userId);
  }

  @Get('statistics')
  statistics(@CurrentUser('id') userId: string) {
    return this.service.statistics(userId);
  }

  // Products
  @Get('products')
  products(@CurrentUser('id') userId: string) {
    return this.service.products(userId);
  }

  @Post('products')
  createProduct(@CurrentUser('id') userId: string, @Body() dto: CreateProductDto) {
    return this.service.createProduct(userId, dto);
  }

  @Patch('products/:id')
  updateProduct(
    @CurrentUser('id') userId: string,
    @Param('id') id: string,
    @Body() dto: UpdateProductDto,
  ) {
    return this.service.updateProduct(userId, id, dto);
  }

  @Delete('products/:id')
  deleteProduct(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.service.deleteProduct(userId, id);
  }

  // Employees
  @Get('employees')
  employees(@CurrentUser('id') userId: string) {
    return this.service.employees(userId);
  }

  @Post('employees')
  createEmployee(@CurrentUser('id') userId: string, @Body() dto: CreateEmployeeDto) {
    return this.service.createEmployee(userId, dto);
  }

  @Delete('employees/:id')
  deleteEmployee(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.service.deleteEmployee(userId, id);
  }

  // Promotions
  @Get('promotions')
  promotions(@CurrentUser('id') userId: string) {
    return this.service.promotions(userId);
  }

  @Post('promotions')
  createPromotion(@CurrentUser('id') userId: string, @Body() dto: CreatePromotionDto) {
    return this.service.createPromotion(userId, dto);
  }
}
