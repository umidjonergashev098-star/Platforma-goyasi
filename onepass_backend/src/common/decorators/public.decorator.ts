import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

/** Endpointni autentifikatsiyasiz ochiq qiladi (global JwtAuthGuard'ni chetlab o'tadi). */
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
