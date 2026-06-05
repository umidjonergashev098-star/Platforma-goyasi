import { Body, Controller, Get, Post } from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';
import { BuySubscriptionDto } from './dto/buy-subscription.dto';
import { SubscriptionsService } from './subscriptions.service';

@Controller('subscriptions')
export class SubscriptionsController {
  constructor(private readonly subscriptions: SubscriptionsService) {}

  @Public()
  @Get('plans')
  getPlans() {
    return this.subscriptions.getPlans();
  }

  @Get('me')
  getMine(@CurrentUser('id') userId: string) {
    return this.subscriptions.getMine(userId);
  }

  @Post('buy')
  buy(@CurrentUser('id') userId: string, @Body() dto: BuySubscriptionDto) {
    return this.subscriptions.buy(userId, dto);
  }
}
