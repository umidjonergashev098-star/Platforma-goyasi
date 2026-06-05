import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class ReceivingItemDto {
  @IsString()
  productId!: string;

  @IsNumber()
  @IsPositive({ message: "Miqdor 0 dan katta bo'lishi kerak" })
  qty!: number;

  // Yangi tannarx (so'm) — ixtiyoriy
  @IsOptional()
  @IsInt()
  @Min(0)
  costPrice?: number;
}

export class ReceivingDto {
  @IsOptional()
  @IsString()
  supplierId?: string;

  @IsArray()
  @ArrayMinSize(1, { message: "Kamida 1 ta mahsulot bo'lishi kerak" })
  @ValidateNested({ each: true })
  @Type(() => ReceivingItemDto)
  items!: ReceivingItemDto[];
}
