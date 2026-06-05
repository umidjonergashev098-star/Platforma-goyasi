import { SetMetadata } from '@nestjs/common';
import { UserRole } from '@prisma/client';

export const ROLES_KEY = 'roles';

/** Endpointga faqat ko'rsatilgan rollarga ruxsat beradi (RolesGuard bilan ishlaydi). */
export const Roles = (...roles: UserRole[]) => SetMetadata(ROLES_KEY, roles);
