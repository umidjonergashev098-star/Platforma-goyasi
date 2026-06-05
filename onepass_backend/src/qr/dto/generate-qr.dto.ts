import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { PaymentType } from '@prisma/client';

export class GenerateQrDto {
  @IsString()
  businessId!: string;

  @IsEnum(PaymentType)
  paymentType!: PaymentType;

  @IsOptional()
  @IsNumber()
  lat?: number;

  @IsOptional()
  @IsNumber()
  lng?: number;
}
