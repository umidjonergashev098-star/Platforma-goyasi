import { IsEnum, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';
import { PromotionType } from '@prisma/client';

export class CreatePromotionDto {
  @IsString()
  @MaxLength(80)
  title!: string;

  @IsEnum(PromotionType)
  type!: PromotionType;

  @IsInt()
  @Min(1, { message: "Chegirma kamida 1% bo'lishi kerak" })
  @Max(70, { message: 'Maksimal chegirma 70%' })
  discountPct!: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;

  @IsOptional()
  @IsString()
  startsAt?: string;

  @IsOptional()
  @IsString()
  endsAt?: string;
}
