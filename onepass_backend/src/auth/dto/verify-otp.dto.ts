import { IsString, Length, Matches } from 'class-validator';

export class VerifyOtpDto {
  @IsString()
  @Matches(/^\+?998\d{9}$/, {
    message: "Telefon raqam +998XXXXXXXXX formatida bo'lishi kerak",
  })
  phone!: string;

  @IsString()
  @Length(4, 6, { message: "Kod 4-6 raqamdan iborat bo'lishi kerak" })
  code!: string;
}
