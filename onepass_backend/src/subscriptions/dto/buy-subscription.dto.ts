import { IsEnum } from 'class-validator';
import { PlanType, SubscriptionPaymentMethod } from '@prisma/client';

export class BuySubscriptionDto {
  @IsEnum(PlanType)
  plan!: PlanType;

  @IsEnum(SubscriptionPaymentMethod)
  paymentMethod!: SubscriptionPaymentMethod;
}
