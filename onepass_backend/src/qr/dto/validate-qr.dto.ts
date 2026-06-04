import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class ValidateQrDto {
  @IsString()
  hash!: string;

  // Kassir kiritadigan to'lov summasi (so'm)
  @IsOptional()
  @IsInt()
  @Min(0)
  amount?: number;
}
