import { IsEmail, IsEnum, IsOptional, IsString, MaxLength } from 'class-validator';
import { Lang } from '@prisma/client';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MaxLength(60)
  name?: string;

  @IsOptional()
  @IsString()
  @MaxLength(60)
  surname?: string;

  @IsOptional()
  @IsEmail({}, { message: "Email manzil noto'g'ri" })
  email?: string;

  @IsOptional()
  @IsString()
  photoUrl?: string;

  @IsOptional()
  @IsEnum(Lang)
  lang?: Lang;
}
