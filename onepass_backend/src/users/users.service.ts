import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getMe(userId: string) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('Foydalanuvchi topilmadi');

    const subscription = await this.prisma.subscription.findFirst({
      where: { userId, isActive: true },
      orderBy: { endsAt: 'desc' },
    });

    return { ...this.sanitize(user), subscription };
  }

  async updateMe(userId: string, dto: UpdateProfileDto) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        name: dto.name,
        surname: dto.surname,
        email: dto.email,
        photoUrl: dto.photoUrl,
        lang: dto.lang,
      },
    });
    return this.sanitize(user);
  }

  private sanitize<T extends { pinHash?: string | null }>(user: T) {
    const { pinHash, ...rest } = user;
    return rest;
  }
}
