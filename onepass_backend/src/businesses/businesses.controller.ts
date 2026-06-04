import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { BusinessesService } from './businesses.service';

@Controller('businesses')
export class BusinessesController {
  constructor(private readonly businesses: BusinessesService) {}

  @Get()
  findAll(
    @CurrentUser('id') userId: string,
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
    @Query('sort') sort?: string,
    @Query('lat') lat?: string,
    @Query('lng') lng?: string,
  ) {
    return this.businesses.findAll(userId, {
      categoryId,
      search,
      sort,
      lat: lat != null ? parseFloat(lat) : undefined,
      lng: lng != null ? parseFloat(lng) : undefined,
    });
  }

  // ':id' dan oldin e'lon qilinishi shart (marshrut to'qnashuvini oldini olish uchun)
  @Get('favorites')
  getFavorites(@CurrentUser('id') userId: string) {
    return this.businesses.getFavorites(userId);
  }

  @Get(':id')
  findOne(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.businesses.findOne(userId, id);
  }

  @Get(':id/stories')
  getStories(@Param('id') id: string) {
    return this.businesses.getStories(id);
  }

  @Post(':id/favorite')
  addFavorite(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.businesses.addFavorite(userId, id);
  }

  @Delete(':id/favorite')
  removeFavorite(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.businesses.removeFavorite(userId, id);
  }
}
