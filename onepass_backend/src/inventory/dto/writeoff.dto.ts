import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsNumber,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

export class WriteoffItemDto {
  @IsString()
  productId!: string;

  @IsNumber()
  @IsPositive({ message: "Miqdor 0 dan katta bo'lishi kerak" })
  qty!: number;
}

export class WriteoffDto {
  @IsString()
  @MaxLength(200)
  reason!: string; // spisaniye sababi (buzilgan, muddati o'tgan, ...)

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => WriteoffItemDto)
  items!: WriteoffItemDto[];
}
