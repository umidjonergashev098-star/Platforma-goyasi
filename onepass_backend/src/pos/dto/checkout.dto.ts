import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsInt,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { PaymentType } from '@prisma/client';

export class CheckoutItemDto {
  @IsString()
  productId!: string;

  @IsInt()
  @Min(1)
  qty!: number;
}

export class CheckoutDto {
  // Mijozning QR kodi (hash) — chegirma shu orqali qo'llanadi
  @IsString()
  qrHash!: string;

  @IsArray()
  @ArrayMinSize(1, { message: "Savat bo'sh bo'lmasligi kerak" })
  @ValidateNested({ each: true })
  @Type(() => CheckoutItemDto)
  items!: CheckoutItemDto[];

  @IsEnum(PaymentType)
  paymentType!: PaymentType;
}
