import { IsEnum, IsOptional, IsString, Matches, MaxLength } from 'class-validator';
import { BusinessRole } from '@prisma/client';

export class CreateEmployeeDto {
  @IsString()
  @MaxLength(80)
  name!: string;

  @IsString()
  @Matches(/^\+?998\d{9}$/, { message: "Telefon raqam +998XXXXXXXXX formatida bo'lishi kerak" })
  phone!: string;

  @IsEnum(BusinessRole)
  role!: BusinessRole;

  @IsOptional()
  permissions?: Record<string, unknown>;
}
