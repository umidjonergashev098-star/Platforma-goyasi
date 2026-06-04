import { BusinessType, ProductUnit } from '@prisma/client';

export interface BusinessFeatures {
  receiving: boolean; // prixod (kirim)
  writeoff: boolean; // spisaniye
  weight: boolean; // kiloli (tarozi)
  barcode: boolean; // shtrix-kod
  expiry: boolean; // yaroqlilik muddati
  sizeColor: boolean; // o'lcham/rang (kiyim)
  production: boolean; // razdelka / ishlab chiqarish
}

export interface BusinessConfig {
  type: BusinessType;
  label: string;
  units: ProductUnit[];
  features: BusinessFeatures;
}

const F = (over: Partial<BusinessFeatures>): BusinessFeatures => ({
  receiving: false,
  writeoff: false,
  weight: false,
  barcode: false,
  expiry: false,
  sizeColor: false,
  production: false,
  ...over,
});

/** Biznes turiga qarab mavjud birliklar va funksiyalarni qaytaradi. */
export function getBusinessConfig(type: BusinessType): BusinessConfig {
  switch (type) {
    case BusinessType.GROCERY:
      return {
        type,
        label: 'Oziq-ovqat do\'koni',
        units: [ProductUnit.PIECE, ProductUnit.KG, ProductUnit.GRAM, ProductUnit.PACK, ProductUnit.LITER],
        features: F({ receiving: true, writeoff: true, weight: true, barcode: true, expiry: true }),
      };
    case BusinessType.CAFE_RESTAURANT:
      return {
        type,
        label: 'Kafe / Restoran',
        units: [ProductUnit.PORTION, ProductUnit.PIECE, ProductUnit.KG, ProductUnit.LITER],
        features: F({ receiving: true, writeoff: true, weight: true, expiry: true, production: true }),
      };
    case BusinessType.CLOTHING:
      return {
        type,
        label: 'Kiyim-kechak do\'koni',
        units: [ProductUnit.PIECE],
        features: F({ receiving: true, writeoff: true, barcode: true, sizeColor: true }),
      };
    case BusinessType.PHARMACY:
      return {
        type,
        label: 'Dorixona',
        units: [ProductUnit.PIECE, ProductUnit.PACK],
        features: F({ receiving: true, writeoff: true, barcode: true, expiry: true }),
      };
    case BusinessType.SERVICE:
      return {
        type,
        label: 'Xizmat / Salon',
        units: [ProductUnit.PIECE, ProductUnit.PORTION],
        features: F({}),
      };
    default:
      return {
        type: BusinessType.GENERAL,
        label: 'Umumiy',
        units: [ProductUnit.PIECE, ProductUnit.KG, ProductUnit.PACK],
        features: F({ receiving: true, writeoff: true, weight: true, barcode: true }),
      };
  }
}
